import React, { useState, useMemo } from 'react';
import { useCurriculum } from '../../contexts/CurriculumContext';
import { 
  Search, Filter, BookOpen, Mic, Video, CheckCircle2, Clock, 
  Sparkles, Award, ArrowRight, Download, Check, Shield, Compass, 
  Target, HeartPulse, Users, Zap
} from '../Icons';

export const ContentLibrary = ({ onNavigate }) => {
  const { 
    curriculum, 
    modules, 
    progressMap, 
    openModule, 
    isModuleDownloaded, 
    toggleOfflineDownload,
    domainMastery
  } = useCurriculum();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedMediaType, setSelectedMediaType] = useState('all');

  // Filtered modules
  const filteredModules = useMemo(() => {
    return modules.filter(m => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = m.title.toLowerCase().includes(q);
        const matchesTags = m.tags?.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesTags) return false;
      }
      // Domain filter
      if (selectedDomain !== 'all' && m.domainId !== selectedDomain) return false;
      // Difficulty filter
      if (selectedDifficulty !== 'all' && m.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [modules, searchQuery, selectedDomain, selectedDifficulty]);

  const domainIcons = {
    drill: Shield,
    map_reading: Compass,
    weapon_training: Target,
    first_aid: HeartPulse,
    leadership: Award,
    ncc_org: Users,
    adventure_specialised: Zap
  };

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-4 md:p-8 bg-theme-bg">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ═══ HEADER ═══ */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full">
                Curriculum v2.0
              </span>
              <span className="text-xs text-theme-muted font-bold">21 Ingested Modules</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-theme-text mt-1 tracking-tight">
              NCC Content Library
            </h1>
            <p className="text-sm text-theme-muted">
              Official precis notes, audio podcasts, and demonstration videos across all 7 NCC Pillars.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
            <input
              type="text"
              placeholder="Search syllabus, drill, weapons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-theme-surface/80 border border-white/10 text-theme-text text-sm focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        {/* ═══ DOMAIN FILTER CHIPS ═══ */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedDomain('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${selectedDomain === 'all' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-theme-surface/60 text-theme-muted hover:text-white border border-white/5'}`}
          >
            All Pillars ({modules.length})
          </button>
          {curriculum.map(domain => {
            const Icon = domainIcons[domain.id] || Shield;
            const mastery = domainMastery.find(d => d.id === domain.id);
            const isSelected = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                onClick={() => setSelectedDomain(domain.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${isSelected ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-theme-surface/60 text-theme-muted hover:text-white border border-white/5'}`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{domain.title}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${isSelected ? 'bg-white/20' : 'bg-white/5'}`}>
                  {mastery?.completionPercent || 0}%
                </span>
              </button>
            );
          })}
        </div>

        {/* ═══ SECONDARY FILTERS (Difficulty) ═══ */}
        <div className="flex items-center gap-3 text-xs">
          <span className="font-bold text-theme-muted flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Difficulty:
          </span>
          {['all', 'basic', 'intermediate', 'advanced'].map(diff => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3 py-1 rounded-lg font-bold capitalize transition-all ${selectedDifficulty === diff ? 'bg-white/15 text-white border border-white/20' : 'text-theme-muted hover:text-white'}`}
            >
              {diff}
            </button>
          ))}
        </div>

        {/* ═══ MODULES GRID ═══ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {filteredModules.map(mod => {
            const progress = progressMap[mod.id] || { progressPercent: 0, isCompleted: false };
            const isDownloaded = isModuleDownloaded(mod.id);

            return (
              <div
                key={mod.id}
                className="group relative flex flex-col justify-between bg-theme-surface/70 hover:bg-theme-surface/90 border border-white/10 hover:border-purple-500/40 rounded-3xl p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/10"
              >
                {/* Top badges */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                        mod.difficulty === 'basic' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        mod.difficulty === 'intermediate' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {mod.difficulty}
                      </span>
                      <span className="text-[10px] font-bold text-theme-muted">
                        +{mod.pointsValue} PTS
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isDownloaded && (
                        <span className="p-1 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1">
                          <Check className="w-3 h-3" /> Offline
                        </span>
                      )}
                      {progress.isCompleted && (
                        <span className="p-1 rounded-md bg-purple-500/20 text-purple-300 text-[10px] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Done
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-theme-text group-hover:text-purple-300 transition-colors line-clamp-2 leading-snug">
                    {mod.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {mod.tags?.slice(0, 3).map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-theme-muted">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Section: Progress + Action Launchers */}
                <div className="mt-5 pt-4 border-t border-white/5 space-y-3">
                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-[11px] font-medium text-theme-muted mb-1">
                      <span>Progress</span>
                      <span>{progress.progressPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-300"
                        style={{ width: `${progress.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Media launcher buttons - Direct Redirection to Dedicated Areas */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      onClick={() => {
                        openModule(mod, 'note');
                        if (onNavigate) onNavigate('document-study');
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-purple-600/15 hover:bg-purple-600 text-purple-300 hover:text-white text-xs font-bold transition-all border border-purple-500/30 hover:border-purple-600 shadow-sm"
                      title="Open in Samvada Lens"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Notes</span>
                    </button>
                    <button
                      onClick={() => {
                        openModule(mod, 'podcast');
                        if (onNavigate) onNavigate('podcast-generator');
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-bold transition-all border border-indigo-500/30 hover:border-indigo-600 shadow-sm"
                      title="Listen in Audio Studio"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>Audio</span>
                    </button>
                    <button
                      onClick={() => {
                        openModule(mod, 'video');
                        if (onNavigate) onNavigate('tactical-theater');
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-black text-xs font-bold transition-all border border-amber-500/30 hover:border-amber-500 shadow-sm"
                      title="Watch in Tactical Theater"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Video</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredModules.length === 0 && (
          <div className="text-center py-16 bg-theme-surface/40 rounded-3xl border border-white/5">
            <Search className="w-12 h-12 mx-auto text-theme-muted opacity-50 mb-3" />
            <p className="text-base font-bold text-theme-text">No modules match your filter</p>
            <p className="text-xs text-theme-muted mt-1">Try clearing your search query or selecting All Pillars.</p>
          </div>
        )}

      </div>
    </div>
  );
};
