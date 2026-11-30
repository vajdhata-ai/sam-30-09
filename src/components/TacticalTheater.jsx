import React, { useState, useEffect, useRef } from 'react';
import { useCurriculum } from '../contexts/CurriculumContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  Video, Play, Pause, RotateCcw, Volume2, VolumeX, 
  Check, CheckCircle2, ChevronRight, BookOpen, Mic, Award, 
  Sparkles, Download, ArrowRight, Shield, Zap, Search, Filter, Clock
} from './Icons';

export const TacticalTheater = ({ onNavigate }) => {
  const { 
    modules, 
    curriculum, 
    activeModule, 
    openModule, 
    updateProgress, 
    progressMap,
    isModuleDownloaded,
    toggleOfflineDownload
  } = useCurriculum();
  const { currentUser } = useAuth();

  // Selected video module (default to activeModule or first module)
  const [selectedModule, setSelectedModule] = useState(() => activeModule || modules[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const videoRef = useRef(null);

  // Synchronize when activeModule changes from external navigation
  useEffect(() => {
    if (activeModule) {
      setSelectedModule(activeModule);
    }
  }, [activeModule]);

  const currentProgress = progressMap[selectedModule?.id] || { progressPercent: 0, isCompleted: false };
  const isDownloaded = isModuleDownloaded(selectedModule?.id);

  // Auto-save video progress periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (videoRef.current && !videoRef.current.paused && selectedModule) {
        const cur = videoRef.current.currentTime;
        const dur = videoRef.current.duration || 1;
        const pct = Math.round((cur / dur) * 100);
        updateProgress(selectedModule.id, 'video', pct, cur, 8);
        if (pct >= 95 && !currentProgress.isCompleted) {
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 3500);
        }
      }
    }, 8000);
    return () => clearInterval(interval);
  }, [selectedModule, currentProgress.isCompleted]);

  // Handle speed cycling
  const cycleSpeed = () => {
    const speeds = [1.0, 1.25, 1.5, 2.0, 0.75];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextIdx];
    setPlaybackSpeed(newSpeed);
    if (videoRef.current) videoRef.current.playbackRate = newSpeed;
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleManualComplete = () => {
    if (selectedModule && !currentProgress.isCompleted) {
      updateProgress(selectedModule.id, 'video', 100, duration, 180);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3500);
    }
  };

  // Filter modules for the playlist
  const playlist = modules.filter(m => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = m.title.toLowerCase().includes(q) || m.tags?.some(t => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (selectedDomain !== 'all' && m.domainId !== selectedDomain) return false;
    return true;
  });

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="h-full overflow-hidden flex flex-col bg-[#070C15] font-sans relative">
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fade-in pointer-events-none">
          <div className="p-8 rounded-3xl bg-theme-surface/90 border border-amber-400/30 text-center shadow-2xl flex flex-col items-center gap-3">
            <div className="p-4 rounded-2xl bg-amber-400/10 text-amber-400 animate-bounce">
              <Award className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-black text-amber-400 tracking-wider uppercase">Field Mastery Awarded!</h3>
            <p className="text-sm text-theme-text font-medium">+{selectedModule.pointsValue} Points added to your Cadet Record.</p>
          </div>
        </div>
      )}

      {/* â•â•â• TOP COMMAND HEADER â•â•â• */}
      <header className="px-6 py-4 border-b border-white/[0.06] bg-black/40 backdrop-blur-xl flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(201,162,39,0.15)]">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                Tactical Cinema
              </span>
              <span className="text-xs text-theme-muted font-bold">21 High-Precision Briefings</span>
            </div>
            <h1 className="text-lg md:text-xl font-black text-white tracking-wide mt-0.5">
              Tactical Video Theater
            </h1>
          </div>
        </div>

      </header>

      {/* â•â•â• MAIN STAGE (Dual Pane: Video Stage + Side Playlist) â•â•â• */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        
        {/* LEFT / CENTER: THEATER SCREEN */}
        <div className="flex-1 flex flex-col p-4 md:p-6 overflow-y-auto custom-scrollbar bg-black/30">
          <div className="max-w-5xl w-full mx-auto space-y-4">

            {/* Video Player Box */}
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black/90 shadow-2xl border border-white/10 group">
              <video
                ref={videoRef}
                src={selectedModule?.videoUrl}
                poster={selectedModule?.thumbnailUrl}
                className="w-full h-full object-contain cursor-pointer"
                onClick={togglePlay}
                onTimeUpdate={() => {
                  if (videoRef.current) {
                    setCurrentTime(videoRef.current.currentTime);
                    setDuration(videoRef.current.duration || 0);
                  }
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => {
                  setIsPlaying(false);
                  handleManualComplete();
                }}
                controls
              />
            </div>

            {/* Video Metadata & Controls */}
            <div className="bg-theme-surface/70 border border-white/10 rounded-3xl p-5 md:p-6 backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md border ${
                    selectedModule?.difficulty === 'basic' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                    selectedModule?.difficulty === 'intermediate' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                    'bg-purple-500/10 text-purple-400 border-purple-500/30'
                  }`}>
                    {selectedModule?.difficulty}
                  </span>
                  <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> +{selectedModule?.pointsValue} PTS
                  </span>
                  <span className="text-xs text-theme-muted">
                    Est. {selectedModule?.estimatedMinutes || 15} Mins
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">
                  {selectedModule?.title}
                </h2>
                <p className="text-xs text-theme-muted mt-1">
                  Tactical demonstration & drill procedures â€¢ Preserving official NCC curriculum standards.
                </p>
              </div>

              {/* Actions & Completion */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={cycleSpeed}
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-white/5 border border-white/10 text-theme-muted hover:text-white transition-all"
                  title="Playback Speed"
                >
                  {playbackSpeed}x
                </button>
                <button
                  onClick={() => toggleOfflineDownload(selectedModule?.id)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isDownloaded 
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                      : 'bg-white/5 text-theme-muted hover:text-white border-white/10'
                  }`}
                  title={isDownloaded ? "Saved Offline" : "Save Offline"}
                >
                  {isDownloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleManualComplete}
                  disabled={currentProgress.isCompleted}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg ${
                    currentProgress.isCompleted
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-amber-500/20'
                  }`}
                >
                  {currentProgress.isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                  <span>{currentProgress.isCompleted ? 'Briefing Mastered' : 'Mark Completed'}</span>
                </button>
              </div>
            </div>

            {/* Tags & Key Briefing Points */}
            <div className="flex flex-wrap gap-2 pt-1">
              {selectedModule?.tags?.map((tag, tIdx) => (
                <span key={tIdx} className="text-xs px-3 py-1 rounded-xl bg-white/[0.04] border border-white/10 text-slate-400 font-medium">
                  #{tag}
                </span>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT SIDE: 7-PILLARS PLAYLIST DRAWER */}
        <div className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#090F1C]/90 flex flex-col shrink-0">
          
          {/* Search & Domain Filter */}
          <div className="p-4 border-b border-white/[0.06] space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-theme-muted" />
              <input
                type="text"
                placeholder="Search briefings..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            {/* Domain filter pill slider */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedDomain('all')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedDomain === 'all' ? 'bg-amber-400 text-black shadow' : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                All ({modules.length})
              </button>
              {curriculum.map(d => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDomain(d.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                    selectedDomain === d.id ? 'bg-amber-400 text-black shadow' : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {d.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Playlist Scroll */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-theme-muted px-2 py-1">
              Curriculum Briefings ({playlist.length})
            </p>

            {playlist.map((mod, idx) => {
              const isSelected = selectedModule?.id === mod.id;
              const isDone = progressMap[mod.id]?.isCompleted;
              const pct = progressMap[mod.id]?.progressPercent || 0;

              return (
                <div
                  key={mod.id}
                  onClick={() => {
                    setSelectedModule(mod);
                    openModule(mod, 'video');
                  }}
                  className={`p-3 rounded-2xl cursor-pointer transition-all border flex items-center gap-3 group ${
                    isSelected
                      ? 'bg-amber-400/10 border-amber-400/40 shadow-[0_0_20px_rgba(201,162,39,0.1)]'
                      : 'bg-white/[0.02] hover:bg-white/[0.06] border-white/5 hover:border-white/10'
                  }`}
                >
                  {/* Thumbnail / Play state */}
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-black/60 border border-white/10 flex items-center justify-center">
                    <img src={mod.thumbnailUrl} alt={mod.title} className="w-full h-full object-cover opacity-60" />
                    <div className={`absolute inset-0 flex items-center justify-center ${isSelected ? 'text-amber-400' : 'text-white/80 group-hover:scale-110'} transition-transform`}>
                      {isSelected && isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-amber-400/90">
                        {mod.domainTitle || 'NCC'}
                      </span>
                      {isDone && (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 ml-auto" />
                      )}
                    </div>
                    <p className={`text-xs font-bold truncate leading-snug ${isSelected ? 'text-amber-300' : 'text-slate-200'}`}>
                      {mod.title}
                    </p>
                    <div className="flex items-center justify-between mt-1 text-[10px] text-theme-muted">
                      <span>{mod.estimatedMinutes || 15}m</span>
                      <span>{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};
export default TacticalTheater;
