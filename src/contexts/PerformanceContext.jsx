import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const PerformanceContext = createContext();

export const usePerformance = () => useContext(PerformanceContext);

// ── XP model ────────────────────────────────────────────────────────────────
// Level 1 starts at 0 XP. Level N begins at (N-1)^2 * 100:
// L2 = 100, L3 = 400, L4 = 900, L5 = 1,600, L10 = 8,100.
const XP_STEP = 100;

const xpForLevel = (level) => Math.pow(Math.max(1, level) - 1, 2) * XP_STEP;

const levelForXp = (totalXp) => Math.floor(Math.sqrt(Math.max(0, totalXp) / XP_STEP)) + 1;

const RANKS = [
    { minLevel: 50, rankTitle: 'Senior Under Officer', rankAbbr: 'SUO' },
    { minLevel: 35, rankTitle: 'Under Officer', rankAbbr: 'UO' },
    { minLevel: 20, rankTitle: 'Sergeant', rankAbbr: 'SGT' },
    { minLevel: 10, rankTitle: 'Corporal', rankAbbr: 'CPL' },
    { minLevel: 5, rankTitle: 'Lance Corporal', rankAbbr: 'L/CPL' },
    { minLevel: 1, rankTitle: 'Cadet', rankAbbr: 'CDT' }
];

const rankForLevel = (level) => RANKS.find(r => level >= r.minLevel) || RANKS[RANKS.length - 1];

const toInt = (value, fallback = 0) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.round(n) : fallback;
};

const clampScore = (value) => Math.min(100, Math.max(0, toInt(value, 0)));

// XP for one graded activity, scaled by accuracy: 25 (0%) → 100 (100%).
const xpForScore = (score) => 25 + Math.round(clampScore(score) * 0.75);

export const PerformanceProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const identity = currentUser?.uid || 'guest';

    const [performanceData, setPerformanceData] = useState([]);
    const [xp, setXp] = useState(0);
    const [battles, setBattles] = useState(0);
    const [wins, setWins] = useState(0);
    const [topicTimes, setTopicTimes] = useState({});
    const [isLoaded, setIsLoaded] = useState(false);
    const [lastXpGain, setLastXpGain] = useState(null);

    useEffect(() => {
        let cancelled = false;
        setIsLoaded(false);

        const loadPerformance = async () => {
            // Reset first so a new identity never inherits the previous numbers.
            setPerformanceData([]);
            setXp(0);
            setBattles(0);
            setWins(0);
            setTopicTimes({});

            try {
                const readLocal = (suffix, fallback) => {
                    const raw = localStorage.getItem(`aurem_${suffix}_${identity}`);
                    if (!raw) return fallback;
                    try {
                        return JSON.parse(raw);
                    } catch {
                        return fallback;
                    }
                };

                const localPerf = readLocal('perf', []);
                const localXp = readLocal('xp', 0);
                const localTimes = readLocal('times', {});
                const localArena = readLocal('arena', { battles: 0, wins: 0 });

                if (cancelled) return;

                if (Array.isArray(localPerf)) setPerformanceData(localPerf);
                setXp(toInt(localXp, 0));
                if (localTimes && typeof localTimes === 'object') setTopicTimes(localTimes);
                setBattles(toInt(localArena?.battles, 0));
                setWins(toInt(localArena?.wins, 0));

                if (!currentUser?.uid) return;

                const docRef = doc(db, 'userPerformance', currentUser.uid);
                const docSnap = await getDoc(docRef);
                if (cancelled || !docSnap.exists()) return;

                const data = docSnap.data();

                if (Array.isArray(data.performanceData)) {
                    setPerformanceData(data.performanceData);
                    localStorage.setItem(`aurem_perf_${identity}`, JSON.stringify(data.performanceData));
                }
                if (data.xp !== undefined) {
                    const cloudXp = Math.max(toInt(data.xp, 0), toInt(localXp, 0));
                    setXp(cloudXp);
                    localStorage.setItem(`aurem_xp_${identity}`, JSON.stringify(cloudXp));
                }
                if (data.topicTimes && typeof data.topicTimes === 'object') {
                    setTopicTimes(data.topicTimes);
                    localStorage.setItem(`aurem_times_${identity}`, JSON.stringify(data.topicTimes));
                }
                if (data.battles !== undefined || data.wins !== undefined) {
                    const arena = { battles: toInt(data.battles, 0), wins: toInt(data.wins, 0) };
                    setBattles(arena.battles);
                    setWins(arena.wins);
                    localStorage.setItem(`aurem_arena_${identity}`, JSON.stringify(arena));
                }
            } catch (e) {
                console.error('Failed to load performance data', e);
            } finally {
                if (!cancelled) setIsLoaded(true);
            }
        };

        loadPerformance();
        return () => { cancelled = true; };
    }, [currentUser, identity]);

    useEffect(() => {
        if (!isLoaded) return;

        const savePerformance = async () => {
            try {
                localStorage.setItem(`aurem_perf_${identity}`, JSON.stringify(performanceData));
                localStorage.setItem(`aurem_xp_${identity}`, JSON.stringify(xp));
                localStorage.setItem(`aurem_times_${identity}`, JSON.stringify(topicTimes));
                localStorage.setItem(`aurem_arena_${identity}`, JSON.stringify({ battles, wins }));

                if (!currentUser?.uid) return;

                const docRef = doc(db, 'userPerformance', currentUser.uid);
                await setDoc(docRef, { performanceData, xp, topicTimes, battles, wins }, { merge: true });
            } catch (e) {
                console.error('Failed to save performance data to cloud', e);
            }
        };

        const timeoutId = setTimeout(savePerformance, 1500);
        return () => clearTimeout(timeoutId);
    }, [performanceData, xp, topicTimes, battles, wins, currentUser, identity, isLoaded]);

    /**
     * Adds XP. Non-positive or malformed amounts are ignored so a bad caller
     * can never corrupt the level curve.
     */
    const addXp = (amount, reason = null) => {
        const gain = toInt(amount, 0);
        if (gain <= 0) return 0;

        setXp(prev => prev + gain);
        setLastXpGain({ amount: gain, reason, at: Date.now() });
        return gain;
    };

    const clearLastXpGain = () => setLastXpGain(null);

    /**
     * Records a graded activity and awards its XP. Single place where a quiz
     * result becomes progression.
     */
    const addRecord = (featureId, score) => {
        const safeScore = clampScore(score);
        const newRecord = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            featureId,
            score: safeScore,
            timestamp: new Date().toISOString()
        };

        setPerformanceData(prev => [newRecord, ...prev].slice(0, 50));

        const gain = xpForScore(safeScore);
        addXp(gain, featureId);
        return gain;
    };

    const getRecords = (featureId = null) => {
        if (featureId) {
            return performanceData.filter(r => r.featureId === featureId);
        }
        return performanceData;
    };

    const getDifficultyLevel = (scoreOverride = null) => {
        let scoreToUse = scoreOverride;

        if (scoreToUse === null) {
            if (performanceData.length === 0) return 'intermediate';
            const recent = performanceData.slice(0, 3);
            const sum = recent.reduce((acc, curr) => acc + toInt(curr.score, 0), 0);
            scoreToUse = sum / recent.length;
        }

        if (scoreToUse <= 60) return 'easy';
        if (scoreToUse <= 80) return 'intermediate';
        return 'hard';
    };

    const addTopicTime = (topic, minutes) => {
        const safeMinutes = toInt(minutes, 0);
        if (!topic || safeMinutes <= 0) return;
        setTopicTimes(prev => ({
            ...prev,
            [topic]: (prev[topic] || 0) + safeMinutes
        }));
    };

    const recordBattle = ({ won = false, xp: battleXp = 0 } = {}) => {
        setBattles(prev => prev + 1);
        if (won) setWins(prev => prev + 1);
        return addXp(battleXp, won ? 'arena-win' : 'arena-battle');
    };

    const getLevelInfo = () => {
        const totalXp = Math.max(0, toInt(xp, 0));
        const level = levelForXp(totalXp);
        const xpForCurrentLevel = xpForLevel(level);
        const xpForNextLevel = xpForLevel(level + 1);
        const xpIntoLevel = totalXp - xpForCurrentLevel;
        const xpNeededForNext = xpForNextLevel - xpForCurrentLevel;
        const progressPercentage = xpNeededForNext > 0
            ? (xpIntoLevel / xpNeededForNext) * 100
            : 0;
        const { rankTitle, rankAbbr } = rankForLevel(level);

        return {
            level,
            rankTitle,
            rankAbbr,
            xp: totalXp,
            xpIntoLevel,
            xpNeededForNext,
            xpForCurrentLevel,
            xpForNextLevel,
            nextLevelXp: xpForNextLevel,
            xpToNextLevel: Math.max(0, xpNeededForNext - xpIntoLevel),
            progressPercentage: Math.min(100, Math.max(0, progressPercentage))
        };
    };

    const getPerformanceData = () => {
        const quizzesTaken = performanceData.length;
        const accuracy = quizzesTaken === 0
            ? 0
            : performanceData.reduce((acc, curr) => acc + toInt(curr.score, 0), 0) / (quizzesTaken * 100);
        return { accuracy, quizzesTaken };
    };

    const value = {
        performanceData,
        addRecord,
        getRecords,
        getDifficultyLevel,
        xp,
        addXp,
        lastXpGain,
        clearLastXpGain,
        battles,
        wins,
        recordBattle,
        topicTimes,
        addTopicTime,
        getLevelInfo,
        getPerformanceData,
        isLoaded
    };

    return (
        <PerformanceContext.Provider value={value}>
            {children}
        </PerformanceContext.Provider>
    );
};
