import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { curriculumHierarchy, flatModules, getModuleById } from '../data/curriculumData';
import { useAuth } from './AuthContext';
import { db } from '../firebase';
import { doc, onSnapshot, collection } from 'firebase/firestore';
import { 
  getUserProgressAll, 
  saveContentProgress, 
  getRankTitleForScore,
  emitActivityEvent
} from '../utils/activityTracker';

const CurriculumContext = createContext(null);

export const CurriculumProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const uid = currentUser?.uid || 'guest_cadet';

  // Live user progress map: { [moduleId]: { isCompleted, progressPercent, pointsEarned, lastPosition, timeSpent } }
  const [progressMap, setProgressMap] = useState(() => getUserProgressAll(uid));
  
  // User stats: score, rank, domainCompletion, streak
  const [userStats, setUserStats] = useState(() => {
    const cached = localStorage.getItem(`user_stats_${uid}`);
    if (cached) {
      try { return JSON.parse(cached); } catch {}
    }
    return {
      totalScore: 0,
      rank: 'Cadet',
      domainCompletion: {},
      streakDays: 0,
      rankDelta: null
    };
  });

  // Offline downloaded content manager
  const [downloadedModuleIds, setDownloadedModuleIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('offline_downloaded_modules') || '[]');
    } catch {
      return [];
    }
  });

  // Active selected module and media type ('note' | 'podcast' | 'video')
  const [activeModule, setActiveModule] = useState(null);
  const [activeMediaMode, setActiveMediaMode] = useState('note');

  // Real-time Firestore listener for userProgress and userStats
  useEffect(() => {
    if (!currentUser?.uid || !db) return;

    // Listen to userStats
    const statsUnsub = onSnapshot(doc(db, 'userStats', currentUser.uid), (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setUserStats(prev => ({
          ...prev,
          totalScore: data.totalScore || 0,
          rank: data.rank || getRankTitleForScore(data.totalScore || 0),
          domainCompletion: data.domainCompletion || {},
          streakDays: data.streakDays || 1
        }));
      }
    }, (err) => console.warn('userStats listener notice:', err.message));

    // Listen to userProgress subcollection
    const progUnsub = onSnapshot(collection(db, 'userProgress', currentUser.uid, 'items'), (snap) => {
      const liveItems = {};
      snap.forEach(d => {
        const dt = d.data();
        liveItems[d.id] = {
          moduleId: d.id,
          isCompleted: dt.status === 'completed' || (dt.progressPercent >= 95),
          progressPercent: dt.progressPercent || 0,
          pointsEarned: dt.pointsEarned || 0,
          lastPosition: dt.lastPosition || 0,
          timeSpent: dt.timeSpent || 0
        };
      });
      // Merge with local storage
      const local = getUserProgressAll(currentUser.uid);
      setProgressMap({ ...local, ...liveItems });
    }, (err) => console.warn('userProgress listener notice:', err.message));

    return () => {
      statsUnsub();
      progUnsub();
    };
  }, [currentUser?.uid]);

  // Compute Domain Mastery: % completed for each of the 7 Domains
  const domainMastery = useMemo(() => {
    return curriculumHierarchy.map(domain => {
      const domainMods = domain.chapters.flatMap(c => c.modules);
      const total = domainMods.length;
      const completed = domainMods.filter(m => progressMap[m.id]?.isCompleted).length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        id: domain.id,
        title: domain.title,
        order: domain.order,
        icon: domain.icon,
        totalModules: total,
        completedModules: completed,
        completionPercent: percent
      };
    });
  }, [progressMap]);

  // Overall curriculum completion %
  const overallProgress = useMemo(() => {
    const total = flatModules.length;
    const completed = flatModules.filter(m => progressMap[m.id]?.isCompleted).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  }, [progressMap]);

  // "Next Recommended" algorithm (PRD Section 2.4):
  // incomplete Basic first -> then Intermediate -> then Advanced
  const nextRecommendedModule = useMemo(() => {
    const incomplete = flatModules.filter(m => !progressMap[m.id]?.isCompleted);
    if (incomplete.length === 0) return flatModules[0]; // All done, loop to start

    const basic = incomplete.filter(m => m.difficulty === 'basic');
    if (basic.length > 0) return basic[0];

    const intermediate = incomplete.filter(m => m.difficulty === 'intermediate');
    if (intermediate.length > 0) return intermediate[0];

    return incomplete[0];
  }, [progressMap]);

  // Recently active / continue learning modules
  const continueLearningModules = useMemo(() => {
    const withProgress = flatModules
      .map(m => ({
        ...m,
        progress: progressMap[m.id] || { progressPercent: 0, isCompleted: false }
      }))
      .filter(m => (m.progress.progressPercent > 0 && !m.progress.isCompleted) || m.id === nextRecommendedModule?.id);

    if (withProgress.length === 0) {
      return flatModules.slice(0, 4).map(m => ({
        ...m,
        progress: progressMap[m.id] || { progressPercent: 0, isCompleted: false }
      }));
    }
    return withProgress.slice(0, 5);
  }, [progressMap, nextRecommendedModule]);

  // Mark a module complete or update progress
  const updateProgress = async (moduleId, contentType, percent, position = 0, timeSpent = 0) => {
    const updated = await saveContentProgress(uid, moduleId, contentType, percent, position, timeSpent);
    setProgressMap(prev => ({
      ...prev,
      [moduleId]: updated
    }));
    return updated;
  };

  // Toggle offline download for a module
  const toggleOfflineDownload = (moduleId) => {
    setDownloadedModuleIds(prev => {
      const exists = prev.includes(moduleId);
      const next = exists ? prev.filter(id => id !== moduleId) : [...prev, moduleId];
      localStorage.setItem('offline_downloaded_modules', JSON.stringify(next));
      return next;
    });
  };

  const isModuleDownloaded = (moduleId) => downloadedModuleIds.includes(moduleId);

  // Open module in specific mode
  const openModule = (modOrId, mode = 'note') => {
    const mod = typeof modOrId === 'string' ? getModuleById(modOrId) : modOrId;
    if (mod) {
      setActiveModule(mod);
      setActiveMediaMode(mode);
      emitActivityEvent(uid, 'content_opened', {
        contentId: mod.id,
        type: mode,
        domain: mod.domainId,
        chapter: mod.chapterId
      });
    }
  };

  const closeModule = () => {
    setActiveModule(null);
  };

  const value = {
    curriculum: curriculumHierarchy,
    modules: flatModules,
    progressMap,
    userStats,
    domainMastery,
    overallProgress,
    nextRecommendedModule,
    continueLearningModules,
    activeModule,
    activeMediaMode,
    setActiveMediaMode,
    openModule,
    closeModule,
    updateProgress,
    toggleOfflineDownload,
    isModuleDownloaded,
    downloadedModuleIds
  };

  return (
    <CurriculumContext.Provider value={value}>
      {children}
    </CurriculumContext.Provider>
  );
};

export const useCurriculum = () => {
  const context = useContext(CurriculumContext);
  if (!context) {
    throw new Error('useCurriculum must be used within a CurriculumProvider');
  }
  return context;
};
