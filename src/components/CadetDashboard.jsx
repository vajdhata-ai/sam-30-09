import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePerformance } from '../contexts/PerformanceContext';
import { useCurriculum } from '../contexts/CurriculumContext';
import {
  Shield, Award, Target, Trophy, Clock, ChevronRight, BookOpen,
  ArrowRight, Sparkles, CheckCircle2, Flame, TrendingUp, Zap, FileText,
  Swords, Bot, ShieldAlert, FilePlus
} from './Icons';

export const CadetDashboard = ({ onNavigate }) => {
  const { currentUser, userProfile } = useAuth();
  const { getLevelInfo, getPerformanceData } = usePerformance();
  const levelInfo = getLevelInfo();
  const { accuracy, quizzesTaken } = getPerformanceData();

  const {
    curriculum,
    domainMastery,
    overallProgress,
    nextRecommendedModule,
    openModule,
    userStats
  } = useCurriculum();

  const [greeting, setGreeting] = useState('Jai Hind');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const totalXP = levelInfo.xp;
  const streakDays = userStats?.streakDays || 1;
  const regimentalNo = userProfile?.regimentalNumber || 'NCC/2025/SD/78214';
  // Progress can arrive as a 0–1 fraction or a 0–100 percentage depending on
  // the curriculum source; normalise before display.
  const syllabusPct = overallProgress <= 1
    ? Math.round(overallProgress * 100)
    : Math.round(overallProgress);
  const quizAccuracy = Math.round(accuracy * 100);
  const cadetWing = (userProfile?.wing || 'Army').toUpperCase();
  const cadetBattalion = userProfile?.battalion || '1st Delhi Battalion';

  // Master 7 Pillars of NCC
  const PILLAR_CONFIG = [
    { id: 'drill', code: '01 / DR', title: 'Drill & Bearing', icon: 'DR', desc: 'Foot drill, ceremonial march & turnout standards' },
    { id: 'weapon_training', code: '02 / WT', title: 'Weapon Systems', icon: 'WT', desc: '.22 Deluxe, 7.62 SLR & range marksmanship' },
    { id: 'map_reading', code: '03 / MR', title: 'Map Reading & Topo', icon: 'MR', desc: 'Prismatic compass, 6-figure grid & resection' },
    { id: 'field_craft', code: '04 / FC', title: 'Field & Battle Craft', icon: 'FC', desc: 'Camouflage, cover, fire & movement tactics' },
    { id: 'leadership', code: '05 / LD', title: 'Officer Leadership', icon: 'LD', desc: '15 OLQs, command ethics & team dynamics' },
    { id: 'military_history', code: '06 / MH', title: 'Military History', icon: 'MH', desc: 'Param Vir Chakra heroes & modern battlefields' },
    { id: 'first_aid', code: '07 / FA', title: 'Trauma & Disaster Aid', icon: 'FA', desc: 'Field first aid, CPR & disaster relief operations' },
  ];

  const domains = domainMastery?.length ? domainMastery : curriculum?.map((dom, i) => ({
    id: dom.id || PILLAR_CONFIG[i % PILLAR_CONFIG.length].id,
    title: dom.title || PILLAR_CONFIG[i % PILLAR_CONFIG.length].title,
    pct: 0,
    completionPercent: 0,
  })) || [];

  return (
    <div className="h-full overflow-y-auto custom-scrollbar bg-[#050811] text-[#F3E5AB]/90 font-sans p-6 md:p-10 select-none">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* ═════════════════════════════════════════════════════════════════
            1. REGIMENTAL CADET SERVICE DOSSIER (Swiss Military Luxury)
           ═════════════════════════════════════════════════════════════════ */}
        <div className="relative rounded-[32px] p-8 md:p-10 bg-gradient-to-br from-[#0A0E1A] via-[#090D17] to-[#060912] border border-[#D4AF37]/25 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(212,175,55,0.2)] overflow-hidden">
          {/* Subtle gold watermark & ambient light */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none -z-0" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none -z-0" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            
            {/* Left: Officer Identification & Rank Insignia */}
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.25em] bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 shadow-sm">
                  {cadetWing} WING · {cadetBattalion}
                </span>
                <span className="text-[11px] font-mono text-[#D4AF37]/70 font-semibold tracking-wider">
                  REGIMENTAL ID: {regimentalNo}
                </span>
              </div>

              <div>
                <h1 className="text-3xl md:text-5xl font-black font-serif italic text-white tracking-tight drop-shadow-[0_2px_15px_rgba(212,175,55,0.3)]">
                  {greeting},{' '}
                  <span className="text-[#D4AF37]">
                    {currentUser?.displayName || 'Cadet'}
                  </span>
                </h1>
                <p className="text-xs md:text-sm text-slate-300/80 mt-2 font-normal leading-relaxed">
                  Headquarters Directorate Standing: <strong className="text-white">Active Duty Ready</strong>. All seven training pillars synchronized with the 2025 Ministry of Defence examination standard.
                </p>
              </div>

              {/* Linear Certification XP Gauge */}
              <div className="pt-2 max-w-md space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span className="text-slate-400">Level {levelInfo.level} · {levelInfo.rankTitle}</span>
                  <span className="text-[#D4AF37]">{totalXP.toLocaleString()} / {levelInfo.xpForNextLevel.toLocaleString()} XP</span>
                </div>
                <div className="h-2 w-full bg-black/60 rounded-full border border-white/10 overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-[#997D24] via-[#D4AF37] to-[#F5D061] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.8)] transition-all duration-1000 ease-out"
                    style={{ width: `${levelInfo.progressPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Telemetry Cockpit (4 Regimental Precision Gauges) */}
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="p-4 rounded-2xl bg-black/40 border border-[#D4AF37]/20 backdrop-blur-xl flex flex-col justify-between space-y-2 min-w-[135px]">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/70">Syllabus Progress</span>
                <span className="text-xl md:text-2xl font-black text-white font-mono">{syllabusPct}%</span>
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> {syllabusPct > 0 ? 'In progress' : 'Not started'}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#D4AF37]/20 backdrop-blur-xl flex flex-col justify-between space-y-2 min-w-[135px]">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/70">Quiz Accuracy</span>
                <span className="text-xl md:text-2xl font-black text-white font-mono">{quizAccuracy}%</span>
                <span className="text-[10px] text-[#D4AF37] font-bold flex items-center gap-1">
                  <Award className="w-3 h-3" /> {quizzesTaken > 0 ? `${quizzesTaken} graded` : 'No quizzes yet'}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#D4AF37]/20 backdrop-blur-xl flex flex-col justify-between space-y-2 min-w-[135px]">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/70">Campaign Streak</span>
                <span className="text-xl md:text-2xl font-black text-amber-400 font-mono flex items-center gap-1">
                  {streakDays} <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">Days Unbroken</span>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#D4AF37]/20 backdrop-blur-xl flex flex-col justify-between space-y-2 min-w-[135px]">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/70">Cadet Rank</span>
                <span className="text-lg md:text-xl font-black text-white truncate">{levelInfo.rankTitle}</span>
                <span className="text-[10px] text-[#D4AF37] font-bold">Level {levelInfo.level} · {levelInfo.rankAbbr}</span>
              </div>
            </div>

          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            2. ACTIVE TACTICAL MISSION (The Master Guided Learning Route)
           ═════════════════════════════════════════════════════════════════ */}
        <div className="rounded-[32px] p-8 bg-gradient-to-r from-[#0C1120] via-[#0B0F1C] to-[#070A12] border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-[0.2em] bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                  Active Mission Directive
                </span>
                <span className="text-xs text-slate-400 font-mono font-semibold">
                  Mandatory Certificate Syllabus
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                {nextRecommendedModule?.title || 'Foot Drill & Engine of Discipline'}
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                Complete this chapter sequentially through the linear master route: Handbook Manual → Precis Summary → Chapter Flashcards → Level Certification Test.
              </p>
            </div>

            {/* Supreme Luxury Action CTA */}
            <button
              onClick={() => {
                openModule(nextRecommendedModule, 'note');
                onNavigate('document-study');
              }}
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#997D24] text-black font-black uppercase tracking-widest text-xs shadow-[0_10px_30px_rgba(212,175,55,0.35)] hover:scale-[1.02] hover:shadow-[0_15px_40px_rgba(212,175,55,0.5)] transition-all flex items-center justify-center gap-3 shrink-0 group cursor-pointer"
            >
              <span>Initiate Mission in Samvada Lens</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Linear 4-Stage Operational Continuum */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-white/5">
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] font-black text-xs shrink-0">
                1
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37]">Official Handbook PDF</p>
                <p className="text-[11px] text-slate-300 font-medium">Original Ministry Manual</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-xs shrink-0">
                2
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-emerald-400">Precis Notes</p>
                <p className="text-[11px] text-slate-300 font-medium">Core Doctrinal Breakdown</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-black text-xs shrink-0">
                3
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-purple-400">Tactical Flashcards</p>
                <p className="text-[11px] text-slate-300 font-medium">Exact Specs & Mnemonics</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-black text-xs shrink-0">
                4
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-amber-400">Level Certification Test</p>
                <p className="text-[11px] text-slate-300 font-medium">75% Gatekeeper to Certify</p>
              </div>
            </div>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            3. SEVEN PILLARS OF NCC (Curriculum Command Matrix)
           ═════════════════════════════════════════════════════════════════ */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black font-serif italic text-white tracking-wide">
                7 Pillars of Military Curriculum
              </h3>
              <p className="text-xs text-slate-400">
                Official syllabus progression tracked across all seven training domains.
              </p>
            </div>
            <button
              onClick={() => onNavigate('content-library')}
              className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1 py-2 -my-2"
            >
              <span>Explore Entire Library</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PILLAR_CONFIG.map((pillar, idx) => {
              const matchedDomain = domains.find(d => d.id === pillar.id || d.title?.toLowerCase().includes(pillar.id));
              const pct = matchedDomain?.pct || matchedDomain?.completionPercent || 0;

              return (
                <div
                  key={pillar.id}
                  onClick={() => {
                    onNavigate('content-library');
                  }}
                  className="p-5 rounded-2xl bg-gradient-to-b from-[#0A0E1A] to-[#070A12] border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-lg hover:shadow-[0_10px_25px_rgba(212,175,55,0.15)] hover:-translate-y-1 cursor-pointer flex flex-col justify-between space-y-4 group"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-2">
                      <span className="text-[#D4AF37] tracking-widest">{pillar.code}</span>
                      <span className="text-slate-400">{pct}% Complete</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-xl group-hover:scale-110 transition-transform">{pillar.icon}</span>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                        {pillar.title}
                      </h4>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-1.5">
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#D4AF37] rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(5, pct)}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[#D4AF37] flex items-center justify-end gap-1 group-hover:translate-x-0.5 transition-transform">
                      Study Domain →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            4. QUICK ACCESS MILITARY TOOLKIT
           ═════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <button
            onClick={() => onNavigate('doubt-solver')}
            className="p-4 rounded-2xl bg-gradient-to-br from-[#0A0E1A] to-[#060912] border border-white/10 hover:border-[#D4AF37]/40 text-left transition-all hover:-translate-y-0.5 group"
          >
            <Bot className="w-5 h-5 text-[#D4AF37] mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs font-black text-white">Neural Query</p>
            <p className="text-[10px] text-slate-400">Ask any curriculum doubt</p>
          </button>

          <button
            onClick={() => onNavigate('quiz-assessment')}
            className="p-4 rounded-2xl bg-gradient-to-br from-[#0A0E1A] to-[#060912] border border-white/10 hover:border-[#D4AF37]/40 text-left transition-all hover:-translate-y-0.5 group"
          >
            <Target className="w-5 h-5 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs font-black text-white">Precision Testing</p>
            <p className="text-[10px] text-slate-400">Adaptive exam practice</p>
          </button>

          <button
            onClick={() => onNavigate('leaderboard')}
            className="p-4 rounded-2xl bg-gradient-to-br from-[#0A0E1A] to-[#060912] border border-white/10 hover:border-[#D4AF37]/40 text-left transition-all hover:-translate-y-0.5 group"
          >
            <Trophy className="w-5 h-5 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs font-black text-white">Battalion Honor</p>
            <p className="text-[10px] text-slate-400">XP rankings & honors</p>
          </button>

          <button
            onClick={() => onNavigate('grievance-portal')}
            className="p-4 rounded-2xl bg-gradient-to-br from-[#0A0E1A] to-[#060912] border border-white/10 hover:border-[#D4AF37]/40 text-left transition-all hover:-translate-y-0.5 group"
          >
            <ShieldAlert className="w-5 h-5 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs font-black text-white">Samvada Shield</p>
            <p className="text-[10px] text-slate-400">Secure cadet grievance</p>
          </button>
        </div>

      </div>
    </div>
  );
};

export default CadetDashboard;
