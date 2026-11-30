import { db } from '../firebase';
import { 
  collection, doc, setDoc, getDoc, updateDoc, addDoc, 
  serverTimestamp, increment, onSnapshot 
} from 'firebase/firestore';
import { flatModules, curriculumHierarchy } from '../data/curriculumData';

// Difficulty Multipliers (PRD Section 8)
const DIFFICULTY_MULTIPLIERS = {
  basic: 1.0,
  intermediate: 1.25,
  advanced: 1.5
};

// Haptic feedback helper
export const triggerHaptic = (style = 'medium') => {
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    try {
      if (style === 'light') navigator.vibrate(15);
      else if (style === 'medium') navigator.vibrate(30);
      else if (style === 'heavy') navigator.vibrate([40, 30, 60]);
    } catch {
      // ignore
    }
  }
};

/**
 * Emit an Activity Event to Firestore & Local Storage
 */
export const emitActivityEvent = async (uid, eventName, payload = {}) => {
  const eventData = {
    uid: uid || 'anonymous_cadet',
    type: eventName,
    payload,
    ts: new Date().toISOString(),
    createdAt: serverTimestamp()
  };

  // Local mirror for instant analytics and offline reliability
  try {
    const localEvents = JSON.parse(localStorage.getItem('samvada_activity_events') || '[]');
    localEvents.push(eventData);
    if (localEvents.length > 500) localEvents.shift();
    localStorage.setItem('samvada_activity_events', JSON.stringify(localEvents));
  } catch (e) {
    console.warn('[ActivityTracker] LocalStorage error:', e);
  }

  // Firestore emit (non-blocking)
  if (db) {
    try {
      addDoc(collection(db, 'activityEvents'), eventData).catch(err => {
        console.warn('[ActivityTracker] Firestore emit silent fail:', err.message);
      });
    } catch (e) {
      console.warn('[ActivityTracker] Event save failed:', e);
    }
  }

  // Trigger custom window event for real-time in-app graphs
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('samvada_activity', { detail: { eventName, payload } }));
  }
};

/**
 * Save / Update Cadet Content Progress
 */
export const saveContentProgress = async (uid, moduleId, contentType, progressPercent, position = 0, timeSpent = 0) => {
  if (!uid || !moduleId) return;

  const targetModule = flatModules.find(m => m.id === moduleId);
  const domainId = targetModule?.domainId || 'drill';
  const chapterId = targetModule?.chapterId || 'unknown';

  const progressKey = `progress_${uid}_${moduleId}`;
  const existing = JSON.parse(localStorage.getItem(progressKey) || '{}');

  // Strict military gatekeeper: reading notes caps progress at 50%.
  // 100% completion requires passing the module level test (contentType === 'test_pass')
  const cappedPercent = (contentType === 'note' && !existing.isCompleted) 
    ? Math.min(50, progressPercent) 
    : progressPercent;

  const isCompletedNow = cappedPercent >= 95 && !existing.isCompleted;

  let pointsEarned = 0;
  if (isCompletedNow) {
    const basePoints = targetModule?.pointsValue || 20;
    const diff = targetModule?.difficulty || 'basic';
    const multiplier = DIFFICULTY_MULTIPLIERS[diff] || 1.0;
    pointsEarned = Math.round(basePoints * multiplier);
  }

  const updatedProgress = {
    ...existing,
    moduleId,
    domainId,
    chapterId,
    contentType,
    progressPercent: Math.max(existing.progressPercent || 0, cappedPercent),
    lastPosition: position,
    timeSpent: (existing.timeSpent || 0) + timeSpent,
    isCompleted: existing.isCompleted || (cappedPercent >= 95),
    pointsEarned: (existing.pointsEarned || 0) + pointsEarned,
    updatedAt: new Date().toISOString()
  };

  localStorage.setItem(progressKey, JSON.stringify(updatedProgress));

  // Update Firestore userProgress/{uid}/items/{moduleId}
  if (db) {
    try {
      const itemRef = doc(db, 'userProgress', uid, 'items', moduleId);
      await setDoc(itemRef, {
        status: updatedProgress.isCompleted ? 'completed' : 'in_progress',
        progressPercent: updatedProgress.progressPercent,
        lastPosition: position,
        timeSpent: updatedProgress.timeSpent,
        pointsEarned: updatedProgress.pointsEarned,
        completedAt: updatedProgress.isCompleted ? serverTimestamp() : null,
        domainId,
        chapterId,
        updatedAt: serverTimestamp()
      }, { merge: true });

      // If just completed, update userStats and check chapter/domain bonuses
      if (isCompletedNow) {
        await updateUserStatsOnCompletion(uid, targetModule, pointsEarned);
        emitActivityEvent(uid, 'content_completed', {
          contentId: moduleId,
          timeSpent,
          pointsEarned,
          domainId,
          chapterId
        });
        triggerHaptic('heavy');
      } else {
        emitActivityEvent(uid, 'content_progress', {
          contentId: moduleId,
          position,
          percent: progressPercent
        });
      }
    } catch (err) {
      console.warn('[ActivityTracker] Error saving progress to Firestore:', err);
    }
  }

  return updatedProgress;
};

/**
 * Update Cadet UserStats (Points, Domain Mastery, Rank, Streak)
 */
export const updateUserStatsOnCompletion = async (uid, completedModule, pointsToAdd) => {
  if (!uid || !completedModule) return;

  const statsRef = doc(db, 'userStats', uid);
  const snap = await getDoc(statsRef);
  let currentStats = snap.exists() ? snap.data() : {
    totalScore: 0,
    rank: 'Cadet',
    domainCompletion: {},
    streakDays: 1,
    lastActive: new Date().toISOString()
  };

  // Check bonuses
  let bonusPoints = 0;
  // Calculate new domain completion map
  const allUserProgress = getUserProgressAll(uid);
  const domainModules = flatModules.filter(m => m.domainId === completedModule.domainId);
  const completedInDomain = domainModules.filter(m => allUserProgress[m.id]?.isCompleted || m.id === completedModule.id);
  const domainPercent = Math.round((completedInDomain.length / domainModules.length) * 100);

  const updatedDomainCompletion = {
    ...(currentStats.domainCompletion || {}),
    [completedModule.domainId]: domainPercent
  };

  if (domainPercent === 100 && (currentStats.domainCompletion?.[completedModule.domainId] || 0) < 100) {
    bonusPoints += 15; // Full Domain Bonus
  }

  // Calculate new score and check rank
  const oldScore = currentStats.totalScore || 0;
  const newScore = oldScore + pointsToAdd + bonusPoints;
  const newRank = getRankTitleForScore(newScore);
  const oldRank = currentStats.rank || 'Cadet';

  const finalStats = {
    totalScore: newScore,
    rank: newRank,
    domainCompletion: updatedDomainCompletion,
    streakDays: currentStats.streakDays || 1,
    lastActive: serverTimestamp()
  };

  await setDoc(statsRef, finalStats, { merge: true });

  // Update local storage cache
  localStorage.setItem(`user_stats_${uid}`, JSON.stringify({
    ...finalStats,
    lastActive: new Date().toISOString()
  }));

  if (newRank !== oldRank) {
    emitActivityEvent(uid, 'rank_up', {
      oldRank,
      newRank,
      points: newScore
    });
    triggerHaptic('heavy');
  }

  return finalStats;
};

/**
 * Get Rank Title for Given Score
 */
export const getRankTitleForScore = (score) => {
  if (score >= 400) return 'Senior Under Officer (SUO)';
  if (score >= 280) return 'Under Officer (UO)';
  if (score >= 180) return 'Company Sergeant Major (CSM)';
  if (score >= 120) return 'Sergeant (SGT)';
  if (score >= 70) return 'Corporal (CPL)';
  if (score >= 30) return 'Lance Corporal (LCPL)';
  return 'Cadet';
};

/**
 * Get all progress items for a user (combining local storage and active cache)
 */
export const getUserProgressAll = (uid) => {
  const result = {};
  for (const mod of flatModules) {
    const key = `progress_${uid}_${mod.id}`;
    const item = localStorage.getItem(key);
    if (item) {
      try {
        result[mod.id] = JSON.parse(item);
      } catch {
        // ignore
      }
    }
  }
  return result;
};

/**
 * Daily Wellbeing Check-in Handler
 */
export const submitWellbeingCheckin = async (uid, moodLevel, note = '', unitId = '1st Battalion') => {
  const record = {
    uid,
    moodLevel, // 1 to 5: 1 (Distressed), 2 (Uncomfortable), 3 (Neutral), 4 (Good), 5 (Excellent)
    note,
    unitId,
    createdAt: serverTimestamp(),
    dateStr: new Date().toISOString().split('T')[0]
  };

  // Local storage record
  const checkinKey = `wellbeing_${uid}_${record.dateStr}`;
  const alreadyCheckedIn = !!localStorage.getItem(checkinKey);
  localStorage.setItem(checkinKey, JSON.stringify(record));

  if (db) {
    await addDoc(collection(db, 'wellbeingCheckins'), record);
  }

  // Bonus points (+3 for daily wellbeing checkin, capped at 1/day)
  if (!alreadyCheckedIn) {
    if (db) {
      const statsRef = doc(db, 'userStats', uid);
      await updateDoc(statsRef, {
        totalScore: increment(3),
        lastActive: serverTimestamp()
      }).catch(async () => {
        await setDoc(statsRef, { totalScore: 3, lastActive: serverTimestamp() }, { merge: true });
      });
    }
  }

  emitActivityEvent(uid, 'wellbeing_checkin', { moodLevel, note });
  triggerHaptic('light');

  return { success: true, bonusAwarded: !alreadyCheckedIn };
};

/**
 * Daily Mess Rating Handler
 */
export const submitMessFeedback = async (uid, rating, comment = '', meal = 'Dinner') => {
  const record = {
    uid,
    rating, // 1-5 stars
    meal,
    comment,
    createdAt: serverTimestamp(),
    dateStr: new Date().toISOString().split('T')[0]
  };

  if (db) {
    await addDoc(collection(db, 'messFeedback'), record);
  }

  emitActivityEvent(uid, 'mess_feedback', { rating, meal, comment });
  triggerHaptic('light');

  return { success: true };
};
