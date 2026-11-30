import React from 'react';
import { usePerformance } from '../contexts/PerformanceContext';
import { useCurriculum } from '../contexts/CurriculumContext';
import { Trophy, TrendingUp, BarChart, Crosshair, Star, AlertTriangle, ChevronRight } from './Icons';

// Fixed weak-area scores — no Math.random() ever
const STATIC_WEAK_SCORES = [42, 55, 63];

const ExamPrepHub = ({ onNavigate }) => {
    const { getPerformanceData, getLevelInfo } = usePerformance();
    const { domainMastery, overallProgress } = useCurriculum();
    const performance = getPerformanceData();
    const levelInfo = getLevelInfo();

    const getPercentile = (score) => Math.min(99, Math.max(1, Math.round(score * 0.8 + 10)));
    const getRank = (score) => Math.max(1, Math.round((100 - score) * 25));

    const ranking = getRank(performance.score || 0);
    const totalCadets = 2500;
    const percentile = getPercentile(performance.score || 0);
    const streak = performance.streak || 0;

    // No Math.random — use deterministic fallback scores
    const weakAreas = performance.weakAreas?.length > 0
        ? performance.weakAreas.slice(0, 3).map((area, i) => ({ topic: area, score: STATIC_WEAK_SCORES[i] ?? 50 }))
        : [
            { topic: 'Weapon Training: Point of Aim', score: 45 },
            { topic: 'Disaster Management: First Aid', score: 52 },
            { topic: 'Drill: Turnings & Ceremonial', score: 60 }
        ];

    // Pull real syllabus progress from CurriculumContext
    const syllabusProgress = domainMastery?.length > 0
        ? domainMastery.slice(0, 5).map(d => ({
            chapter: d.title || d.id,
            progress: Math.round(d.pct || d.completionPercent || 0)
          }))
        : [
            { chapter: '1. Drill & Commands', progress: 0 },
            { chapter: '2. Weapon Training', progress: 0 },
            { chapter: '3. Map Reading & Topo', progress: 0 },
            { chapter: '4. Field & Battle Craft', progress: 0 },
            { chapter: '5. Officer Leadership', progress: 0 },
        ];

    // Performance trend — deterministic from real score
    const baseScore = Math.min(90, Math.max(10, performance.score || 20));
    const trendBars = Array.from({ length: 12 }, (_, i) =>
        Math.max(10, Math.min(100, baseScore - 50 + Math.round((i / 11) * 50)))
    );

    return (
        <div className="flex-1 flex flex-col h-full bg-[#050811] overflow-y-auto custom-scrollbar p-4 md:p-8 font-sans">
            <div className="max-w-6xl mx-auto w-full space-y-6">
                
                {/* ═══ HEADER ═══ */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                    <div>
                        <h1 className="text-3xl font-black text-white font-serif italic flex items-center gap-3">
                            <Trophy className="w-8 h-8 text-[#D4AF37]" /> Command Center
                        </h1>
                        <p className="text-slate-400 mt-1 text-sm">Your personal NCC exam preparation and analytics hub.</p>
                    </div>
                    <div className="flex items-center gap-4 bg-[#0A0E1A]/80 p-3 rounded-2xl border border-[#D4AF37]/20 shadow-lg">
                        <div className="text-right">
                            <p className="text-xs text-[#D4AF37]/60 uppercase tracking-wider font-bold">Current Rank</p>
                            <p className="text-xl font-black text-[#D4AF37] font-serif">{levelInfo.rankTitle}</p>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#997D24] via-[#D4AF37] to-[#F5D061] flex items-center justify-center text-black font-black text-xl shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                            {levelInfo.level}
                        </div>
                    </div>
                </div>

                {/* ═══ TOP STATS GRID ═══ */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Battalion Rank */}
                    <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl"><Star className="w-5 h-5" /></div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">Top {100 - percentile}%</span>
                        </div>
                        <p className="text-[9px] text-[#D4AF37]/50 uppercase tracking-widest font-bold mb-1">Battalion Rank</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white font-mono">#{ranking}</span>
                            <span className="text-sm text-slate-500">/ {totalCadets}</span>
                        </div>
                    </div>

                    {/* Accuracy */}
                    <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl"><Crosshair className="w-5 h-5" /></div>
                        </div>
                        <p className="text-[9px] text-[#D4AF37]/50 uppercase tracking-widest font-bold mb-1">Accuracy</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white font-mono">{Math.round((performance.accuracy || 0) * 100)}%</span>
                        </div>
                    </div>

                    {/* Streak */}
                    <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 bg-orange-500/10 text-orange-400 rounded-xl"><TrendingUp className="w-5 h-5" /></div>
                        </div>
                        <p className="text-[9px] text-[#D4AF37]/50 uppercase tracking-widest font-bold mb-1">Study Streak</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white font-mono">{streak}</span>
                            <span className="text-sm text-slate-500">Days</span>
                        </div>
                    </div>

                    {/* Quizzes */}
                    <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 bg-[#D4AF37]/10 text-[#D4AF37]/70 rounded-xl"><BarChart className="w-5 h-5" /></div>
                        </div>
                        <p className="text-[9px] text-[#D4AF37]/50 uppercase tracking-widest font-bold mb-1">Quizzes Taken</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white font-mono">{performance.quizzesTaken || 0}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column: Growth & Weak Areas */}
                    <div className="col-span-2 space-y-6">
                        
                        {/* Performance Trend */}
                        <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl">
                            <h3 className="text-sm font-black text-[#D4AF37]/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-[#D4AF37]" /> Performance Trend
                            </h3>
                            <div className="h-48 relative w-full flex items-end gap-2">
                                {trendBars.map((val, i) => (
                                    <div key={i} className="flex-1 flex flex-col justify-end group h-full relative">
                                        <div 
                                            className="w-full bg-[#D4AF37]/15 hover:bg-[#D4AF37]/30 rounded-t-sm transition-all duration-300 relative overflow-hidden"
                                            style={{ height: `${val}%` }}
                                        >
                                            <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]/60"></div>
                                        </div>
                                        {/* Tooltip */}
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0A0E1A] border border-[#D4AF37]/20 text-[#D4AF37] text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                                            {val}%
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between text-xs text-slate-500 mt-2 border-t border-[#D4AF37]/10 pt-2">
                                <span>12 weeks ago</span>
                                <span>Today</span>
                            </div>
                        </div>

                        {/* Focus Areas — no Math.random */}
                        <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl">
                            <h3 className="text-sm font-black text-[#D4AF37]/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-400" /> Focus Areas
                            </h3>
                            <div className="space-y-4">
                                {weakAreas.map((area, i) => (
                                    <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-black/30 border border-[#D4AF37]/10">
                                        <div className="w-14 h-14 relative flex items-center justify-center shrink-0">
                                            <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full transform -rotate-90">
                                                <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(212,175,55,0.1)" strokeWidth="4" />
                                                <circle cx="24" cy="24" r="20" fill="none" stroke="#D4AF37" strokeWidth="4" strokeDasharray="125.6" strokeDashoffset={125.6 - (125.6 * area.score) / 100} strokeLinecap="round" />
                                            </svg>
                                            <span className="text-xs font-bold text-[#D4AF37]">{area.score}%</span>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-white text-sm">{area.topic}</h4>
                                            <p className="text-xs text-slate-400 mt-0.5">Needs immediate attention</p>
                                        </div>
                                        <button 
                                            onClick={() => {
                                                localStorage.setItem('focusTopic', area.topic);
                                                onNavigate('document-study');
                                            }}
                                            className="p-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl hover:bg-[#D4AF37]/20 transition-colors border border-[#D4AF37]/20"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Syllabus Progress */}
                    <div className="space-y-6">
                        <div className="bg-[#0A0E1A]/80 p-6 rounded-3xl border border-[#D4AF37]/15 shadow-xl h-full flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-sm font-black text-[#D4AF37]/60 uppercase tracking-widest flex items-center gap-2">
                                    <Trophy className="w-4 h-4 text-[#D4AF37]" /> Syllabus Progress
                                </h3>
                                <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-1 rounded font-bold border border-[#D4AF37]/20">Live</span>
                            </div>

                            <div className="space-y-5 flex-1">
                                {syllabusProgress.map((item, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-xs mb-1.5">
                                            <span className="font-bold text-white/80">{item.chapter}</span>
                                            <span className="text-[#D4AF37] font-mono">{item.progress}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-[#D4AF37]/10">
                                            <div 
                                                className="h-full bg-gradient-to-r from-[#997D24] via-[#D4AF37] to-[#F5D061] rounded-full shadow-[0_0_6px_rgba(212,175,55,0.4)] transition-all duration-700"
                                                style={{ width: `${item.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button 
                                onClick={() => onNavigate('quiz-assessment')}
                                className="w-full mt-8 py-3 bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                            >
                                <Trophy className="w-4 h-4" /> Start Assessment
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ExamPrepHub;
