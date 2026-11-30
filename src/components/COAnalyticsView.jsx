import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, getDocs, where } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { Trophy, Clock, BarChart, Users, TrendingUp, Zap, Target, BookOpen } from './Icons';

const COAnalyticsView = () => {
    const { userProfile } = useAuth();
    const [leaderboard, setLeaderboard] = useState([]);
    const [topicStats, setTopicStats] = useState([]);
    const [totalTimeData, setTotalTimeData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('leaderboard');

    useEffect(() => {
        const fetchData = async () => {
            if (!userProfile) { setIsLoading(false); return; }
            try {
                const usersSnap = await getDocs(
                    query(collection(db, 'userProfiles'), where('rank', '==', 'Cadet'), where('wing', '==', userProfile.wing || 'army'))
                );
                const perfSnap = await getDocs(collection(db, 'userPerformance'));
                const perfMap = {};
                perfSnap.forEach(d => { perfMap[d.id] = d.data(); });

                const entries = usersSnap.docs.map(docSnap => {
                    const profile = docSnap.data();
                    const perf = perfMap[docSnap.id] || {};
                    const xpVal = perf.xp || 0;
                    const level = Math.floor(Math.sqrt(xpVal / 100)) + 1;
                    const quizzes = perf.performanceData?.length || 0;
                    const avgScore = quizzes > 0 ? Math.round(perf.performanceData.reduce((a, r) => a + r.score, 0) / quizzes) : 0;
                    const topicTimes = perf.topicTimes || {};
                    const totalTime = Math.round(Object.values(topicTimes).reduce((a, b) => a + b, 0) / 60);
                    return {
                        uid: docSnap.id,
                        name: profile.displayName || profile.regimentalNumber || 'Cadet',
                        regimentalNumber: profile.regimentalNumber || '',
                        xp: xpVal, level, quizzes, avgScore, totalTime, topicTimes,
                    };
                });

                entries.sort((a, b) => b.xp - a.xp);
                setLeaderboard(entries);
                setTotalTimeData([...entries].sort((a, b) => b.totalTime - a.totalTime));

                // Aggregate topic times across all cadets
                const topicAgg = {};
                entries.forEach(e => {
                    Object.entries(e.topicTimes || {}).forEach(([topic, mins]) => {
                        topicAgg[topic] = (topicAgg[topic] || 0) + mins;
                    });
                });
                const topicArr = Object.entries(topicAgg)
                    .map(([topic, totalSecs]) => ({ topic, totalMins: Math.round(totalSecs / 60) }))
                    .sort((a, b) => b.totalMins - a.totalMins)
                    .slice(0, 10);
                setTopicStats(topicArr);
            } catch (err) { console.error('COAnalytics fetch error:', err); }
            finally { setIsLoading(false); }
        };
        fetchData();
    }, [userProfile]);

    const maxXp = leaderboard[0]?.xp || 1;
    const maxTime = totalTimeData[0]?.totalTime || 1;
    const maxTopicTime = topicStats[0]?.totalMins || 1;

    const TABS = [
        { id: 'leaderboard', label: 'XP Leaderboard', icon: Trophy },
        { id: 'timespent', label: 'Time Spent', icon: Clock },
        { id: 'topics', label: 'Topic Analytics', icon: BarChart },
    ];

    if (isLoading) return (
        <div className="h-full flex items-center justify-center bg-theme-bg">
            <div className="flex flex-col items-center gap-4">
                <BarChart className="w-12 h-12 text-theme-primary animate-pulse" />
                <p className="text-sm font-black uppercase tracking-widest text-theme-muted">Loading Analytics...</p>
            </div>
        </div>
    );

    return (
        <div className="h-full overflow-y-auto custom-scrollbar bg-theme-bg p-4 md:p-8">
            <div className="max-w-[1200px] mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-black text-theme-text flex items-center gap-2">
                        <BarChart className="w-6 h-6 text-theme-primary" /> Cadet Analytics
                    </h1>
                    <p className="text-sm text-theme-muted mt-1">Battalion-wide performance intelligence</p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Total Cadets', value: leaderboard.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                        { label: 'Avg XP', value: leaderboard.length ? Math.round(leaderboard.reduce((a, c) => a + c.xp, 0) / leaderboard.length).toLocaleString() : '0', icon: Zap, color: 'text-theme-primary', bg: 'bg-theme-primary/10' },
                        { label: 'Avg Score', value: leaderboard.length ? Math.round(leaderboard.reduce((a, c) => a + c.avgScore, 0) / leaderboard.length) + '%' : 'N/A', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                        { label: 'Total Study Hours', value: totalTimeData.reduce((a, c) => a + c.totalTime, 0), icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
                    ].map(card => {
                        const Icon = card.icon;
                        return (
                            <div key={card.label} className="bg-theme-surface border border-theme-border rounded-2xl p-5 flex flex-col gap-2">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.bg}`}>
                                    <Icon className={`w-5 h-5 ${card.color}`} />
                                </div>
                                <p className="text-[10px] font-black text-theme-muted uppercase tracking-widest">{card.label}</p>
                                <p className="text-2xl font-light text-theme-text">{card.value}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Tabs */}
                <div className="flex gap-2 flex-wrap">
                    {TABS.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${activeTab === tab.id ? 'bg-theme-primary/10 text-theme-primary border-theme-primary/30' : 'bg-transparent text-theme-muted border-theme-border hover:bg-theme-bg'}`}>
                                <Icon className="w-4 h-4" />{tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Leaderboard Tab */}
                {activeTab === 'leaderboard' && (
                    <div className="bg-theme-surface border border-theme-border rounded-[32px] overflow-hidden">
                        <div className="p-5 border-b border-theme-border flex items-center gap-3">
                            <Trophy className="w-5 h-5 text-theme-primary" />
                            <h2 className="text-sm font-black text-theme-text uppercase tracking-widest">XP Rankings — {userProfile?.wing ? userProfile.wing.charAt(0).toUpperCase() + userProfile.wing.slice(1) + ' Wing' : 'Army Wing'}</h2>
                        </div>
                        <div className="divide-y divide-theme-border/40">
                            {leaderboard.map((entry, idx) => (
                                <div key={entry.uid} className="p-4 flex items-center gap-4 hover:bg-theme-bg/40 transition-colors">
                                    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-black ${idx === 0 ? 'bg-yellow-500/20 text-yellow-500' : idx === 1 ? 'bg-slate-400/20 text-slate-300' : idx === 2 ? 'bg-orange-700/20 text-orange-500' : 'bg-theme-bg border border-theme-border text-theme-muted'}`}>
                                        {idx < 3 ? ['🥇','🥈','🥉'][idx] : `#${idx + 1}`}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-sm font-bold text-theme-text truncate">{entry.name}</p>
                                            <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                                                <Zap className="w-3 h-3 text-theme-primary" />
                                                <span className="text-sm font-black text-theme-text">{entry.xp.toLocaleString()}</span>
                                                <span className="text-[10px] text-theme-muted">XP</span>
                                            </div>
                                        </div>
                                        <div className="w-full h-1.5 bg-theme-bg rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-theme-primary to-theme-secondary rounded-full" style={{ width: Math.max((entry.xp / maxXp) * 100, 2) + '%' }} />
                                        </div>
                                        <div className="flex gap-4 mt-1.5">
                                            <span className="text-[10px] text-theme-muted">Lvl {entry.level}</span>
                                            <span className="text-[10px] text-theme-muted">{entry.quizzes} tests</span>
                                            {entry.avgScore > 0 && <span className="text-[10px] text-theme-muted">{entry.avgScore}% avg</span>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {leaderboard.length === 0 && (
                                <div className="p-12 text-center"><p className="text-theme-muted">No cadet data available yet.</p></div>
                            )}
                        </div>
                    </div>
                )}

                {/* Time Spent Tab */}
                {activeTab === 'timespent' && (
                    <div className="bg-theme-surface border border-theme-border rounded-[32px] overflow-hidden">
                        <div className="p-5 border-b border-theme-border flex items-center gap-3">
                            <Clock className="w-5 h-5 text-theme-primary" />
                            <h2 className="text-sm font-black text-theme-text uppercase tracking-widest">Time Spent per Cadet (Minutes)</h2>
                        </div>
                        <div className="divide-y divide-theme-border/40">
                            {totalTimeData.map((entry, idx) => (
                                <div key={entry.uid} className="p-4 flex items-center gap-4 hover:bg-theme-bg/40 transition-colors">
                                    <div className="w-8 h-8 rounded-full bg-theme-bg border border-theme-border flex items-center justify-center text-xs font-black text-theme-muted flex-shrink-0">
                                        {idx + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-sm font-bold text-theme-text truncate">{entry.name}</p>
                                            <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                                                <Clock className="w-3 h-3 text-amber-400" />
                                                <span className="text-sm font-black text-theme-text">{entry.totalTime}</span>
                                                <span className="text-[10px] text-theme-muted">min</span>
                                            </div>
                                        </div>
                                        <div className="w-full h-1.5 bg-theme-bg rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" style={{ width: Math.max((entry.totalTime / maxTime) * 100, 2) + '%' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {totalTimeData.length === 0 && (
                                <div className="p-12 text-center"><p className="text-theme-muted">No time tracking data yet.</p></div>
                            )}
                        </div>
                    </div>
                )}

                {/* Topics Tab */}
                {activeTab === 'topics' && (
                    <div className="bg-theme-surface border border-theme-border rounded-[32px] overflow-hidden">
                        <div className="p-5 border-b border-theme-border flex items-center gap-3">
                            <BookOpen className="w-5 h-5 text-theme-primary" />
                            <h2 className="text-sm font-black text-theme-text uppercase tracking-widest">Topic-wise Study Distribution</h2>
                        </div>
                        {topicStats.length === 0 ? (
                            <div className="p-12 text-center">
                                <BookOpen className="w-12 h-12 text-theme-muted mx-auto mb-3 opacity-40" />
                                <p className="text-theme-muted">No topic data collected yet. Topic time is tracked as cadets study documents and take quizzes.</p>
                            </div>
                        ) : (
                            <div className="p-6 space-y-4">
                                {topicStats.map((item, idx) => (
                                    <div key={item.topic}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <p className="text-sm font-bold text-theme-text truncate max-w-[60%]">{item.topic}</p>
                                            <span className="text-sm font-black text-theme-primary">{item.totalMins} min total</span>
                                        </div>
                                        <div className="w-full h-3 bg-theme-bg rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full transition-all duration-700"
                                                style={{
                                                    width: Math.max((item.totalMins / maxTopicTime) * 100, 2) + '%',
                                                    background: `hsl(${idx * 45}, 65%, 55%)`
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default COAnalyticsView;
