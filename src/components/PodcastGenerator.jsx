import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, Play, Pause, RotateCcw, Volume2, VolumeX, 
  Check, CheckCircle2, ChevronRight, BookOpen, Video, Award, 
  Sparkles, Download, ArrowRight, Shield, Zap, Search, Filter, Radio
} from './Icons';
import { useCurriculum } from '../contexts/CurriculumContext';
import { usePodcast } from '../contexts/PodcastContext';
import { useAuth } from '../contexts/AuthContext';

export const PodcastGenerator = ({ onNavigate }) => {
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
  const podcast = usePodcast();

  const [selectedModule, setSelectedModule] = useState(() => activeModule || modules[0]);
  const [podcastType, setPodcastType] = useState('long'); // 'short' | 'long'
  const [filterType, setFilterType] = useState('all'); // 'all' | 'dual'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const audioRef = useRef(null);

  // Synchronize when activeModule is set via external navigation
  useEffect(() => {
    if (activeModule) {
      setSelectedModule(activeModule);
    }
  }, [activeModule]);

  // When selectedModule changes, default podcastType appropriately
  useEffect(() => {
    if (selectedModule) {
      if (selectedModule.longPodcastUrl && !selectedModule.shortPodcastUrl) {
        setPodcastType('long');
      } else if (selectedModule.shortPodcastUrl && !selectedModule.longPodcastUrl) {
        setPodcastType('short');
      }
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [selectedModule?.id]);

  // Compute active audio URL
  const activeAudioUrl = (podcastType === 'short' && selectedModule?.shortPodcastUrl)
    ? selectedModule.shortPodcastUrl
    : (selectedModule?.longPodcastUrl || selectedModule?.shortPodcastUrl || selectedModule?.podcastUrl);

  // Reload audio element on source change
  useEffect(() => {
    if (audioRef.current && activeAudioUrl) {
      audioRef.current.src = activeAudioUrl;
      audioRef.current.load();
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [activeAudioUrl]);

  const currentProgress = progressMap[selectedModule?.id] || { progressPercent: 0, isCompleted: false };
  const isDownloaded = isModuleDownloaded(selectedModule?.id);

  // Auto-save audio progress every 8s
  useEffect(() => {
    const interval = setInterval(() => {
      if (audioRef.current && !audioRef.current.paused && selectedModule) {
        const cur = audioRef.current.currentTime;
        const dur = audioRef.current.duration || 1;
        const pct = Math.round((cur / dur) * 100);
        updateProgress(selectedModule.id, 'podcast', pct, cur, 8);
        if (pct >= 95 && !currentProgress.isCompleted) {
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 3500);
        }
      }
    }, 8000);
    return () => clearInterval(interval);
  }, [selectedModule, currentProgress.isCompleted]);

  // Speed controls
  const cycleSpeed = () => {
    const speeds = [1.0, 1.25, 1.5, 2.0, 0.75];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextIdx];
    setPlaybackSpeed(newSpeed);
    if (audioRef.current) audioRef.current.playbackRate = newSpeed;
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleManualComplete = () => {
    if (selectedModule && !currentProgress.isCompleted) {
      updateProgress(selectedModule.id, 'podcast', 100, duration, 150);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3500);
    }
  };

  const seekBy = (seconds) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, Math.min(duration, audioRef.current.currentTime + seconds));
  };

  const playlist = modules.filter(m => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = m.title.toLowerCase().includes(q) || m.tags?.some(t => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (selectedDomain !== 'all' && m.domainId !== selectedDomain) return false;
    if (filterType === 'dual' && !m.hasDualPodcast) return false;
    return true;
  });

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="h-full overflow-hidden flex flex-col bg-[#0A0D18] font-sans relative">
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fade-in pointer-events-none">
          <div className="p-8 rounded-3xl bg-theme-surface/90 border border-purple-400/30 text-center shadow-2xl flex flex-col items-center gap-3">
            <div className="p-4 rounded-2xl bg-purple-500/20 text-purple-300 animate-bounce">
              <Award className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-black text-purple-300 tracking-wider uppercase">Audio Mastered!</h3>
            <p className="text-sm text-theme-text font-medium">+{selectedModule.pointsValue} Points claimed for this podcast briefing.</p>
          </div>
        </div>
      )}

      {/* Audio Element with Dynamic Source */}
      <audio
        ref={audioRef}
        src={activeAudioUrl}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
            setDuration(audioRef.current.duration || 0);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          handleManualComplete();
        }}
      />

      {/* â•â•â• TOP COMMAND HEADER â•â•â• */}
      <header className="px-6 py-4 border-b border-white/[0.06] bg-black/40 backdrop-blur-xl flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                Audio Studio
              </span>
              <span className="text-xs text-theme-muted font-bold">21 High-Fidelity Podcasts</span>
            </div>
            <h1 className="text-lg md:text-xl font-black text-white tracking-wide mt-0.5">
              Cadet Tactical Podcast Studio
            </h1>
          </div>
        </div>

      </header>

      {/* â•â•â• MAIN STUDIO DECK (Dual Pane: Turntable Deck + Playlist) â•â•â• */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        
        {/* LEFT / CENTER: AUDIO PLAYER DECK */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 overflow-y-auto custom-scrollbar relative">
          {/* Ambient Lighting */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="max-w-xl w-full flex flex-col items-center text-center relative z-10 space-y-6">

            {/* Artwork Card with Halo Glow */}
            <div className="relative w-48 h-48 md:w-60 md:h-60 rounded-[32px] p-2 bg-gradient-to-tr from-purple-500/20 via-white/5 to-cyan-500/20 border border-white/10 shadow-2xl group">
              <div className="w-full h-full rounded-[24px] overflow-hidden relative bg-black/60">
                <img 
                  src={selectedModule?.thumbnailUrl} 
                  alt={selectedModule?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Visualizer bars in artwork */}
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-center gap-1.5 h-8 pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-1.5 rounded-full bg-gradient-to-t from-purple-500 to-cyan-400 transition-all duration-300 ${
                        isPlaying ? 'animate-pulse' : 'h-2'
                      }`}
                      style={{
                        height: isPlaying ? `${Math.max(15, (Math.sin(i * 1.5 + (currentTime || 1)) * 50) + 50)}%` : '6px',
                        animationDelay: `${i * 70}ms`
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Offline indicator badge */}
              {isDownloaded && (
                <div className="absolute top-4 right-4 p-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 backdrop-blur-md border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                  <Check className="w-3 h-3" /> Offline
                </div>
              )}
            </div>

            {/* Title & Domain */}
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                  {selectedModule?.domainTitle || 'NCC Syllabus'}
                </span>
                <span className="text-xs text-theme-muted font-bold">
                  +{selectedModule?.pointsValue} PTS
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                {selectedModule?.title}
              </h2>
              <p className="text-xs text-theme-muted mt-1 max-w-md mx-auto line-clamp-2">
                Tactical audio briefing narrated with military clarity and theoretical depth.
              </p>
            </div>

            {/* Dual Podcast Format Selector (Short Tactical Briefing vs Long Masterclass) */}
            {selectedModule?.hasDualPodcast ? (
              <div className="flex items-center p-1 rounded-2xl bg-white/[0.04] border border-white/10 w-full max-w-md mx-auto shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setPodcastType('short');
                    setIsPlaying(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    podcastType === 'short'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  <span>Quick Briefing</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-black/40 text-amber-300 font-black">SHORT</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPodcastType('long');
                    setIsPlaying(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    podcastType === 'long'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Deep Dive</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-black/40 text-cyan-300 font-black">FULL</span>
                </button>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-purple-300">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>{selectedModule?.shortPodcastUrl ? '⚡ Tactical Short Briefing' : '🎙️ Comprehensive Masterclass Edition'}</span>
              </div>
            )}

            {/* Scrubber Bar */}
            <div className="w-full space-y-1.5">
              <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer group"
                onClick={(e) => {
                  if (!duration || !audioRef.current) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickPct = (e.clientX - rect.left) / rect.width;
                  audioRef.current.currentTime = clickPct * duration;
                }}
              >
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full transition-all duration-150"
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-semibold text-theme-muted px-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Main Playback Controls */}
            <div className="flex items-center justify-center gap-5">
              {/* -10s */}
              <button
                onClick={() => seekBy(-10)}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5 transition-all text-xs font-bold"
                title="Rewind 10s"
              >
                -10s
              </button>

              {/* Play / Pause Giant Button */}
              <button
                onClick={togglePlay}
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(147,51,234,0.4)] hover:scale-105 active:scale-95 transition-all"
              >
                {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
              </button>

              {/* +10s */}
              <button
                onClick={() => seekBy(10)}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5 transition-all text-xs font-bold"
                title="Forward 10s"
              >
                +10s
              </button>

              {/* Speed cycling */}
              <button
                onClick={cycleSpeed}
                className="px-3.5 py-2 rounded-xl text-xs font-black bg-white/5 hover:bg-white/10 border border-white/10 text-purple-300 transition-all"
              >
                {playbackSpeed}x
              </button>

              {/* Download toggle */}
              <button
                onClick={() => toggleOfflineDownload(selectedModule?.id)}
                className={`p-3 rounded-2xl border transition-all ${
                  isDownloaded ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-white/5 text-slate-300 border-white/5 hover:bg-white/10'
                }`}
                title={isDownloaded ? "Saved Offline" : "Save Offline"}
              >
                {isDownloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              </button>
            </div>

            {/* Completion CTA */}
            <button
              onClick={handleManualComplete}
              disabled={currentProgress.isCompleted}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-xs transition-all shadow-lg ${
                currentProgress.isCompleted
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/15 shadow-purple-900/20'
              }`}
            >
              {currentProgress.isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Award className="w-4 h-4" />}
              <span>{currentProgress.isCompleted ? 'Briefing Completed (+XP Claimed)' : 'Mark Briefing Complete'}</span>
            </button>

          </div>
        </div>

        {/* RIGHT SIDE: 7-PILLARS PLAYLIST DRAWER */}
        <div className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#080B15]/90 flex flex-col shrink-0">
          
          {/* Search & Domain Filter */}
          <div className="p-4 border-b border-white/[0.06] space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-theme-muted" />
              <input
                type="text"
                placeholder="Search podcasts..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
              />
            </div>

            {/* Domain & Dual filter pill slider */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => { setSelectedDomain('all'); setFilterType('all'); }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedDomain === 'all' && filterType === 'all' ? 'bg-purple-600 text-white shadow-md' : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                All ({modules.length})
              </button>
              <button
                onClick={() => setFilterType(filterType === 'dual' ? 'all' : 'dual')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1 ${
                  filterType === 'dual' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md' : 'bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20'
                }`}
              >
                <Zap className="w-2.5 h-2.5 text-amber-300" />
                <span>Dual Podcasts ({modules.filter(m => m.hasDualPodcast).length})</span>
              </button>
              {curriculum.map(d => (
                <button
                  key={d.id}
                  onClick={() => { setSelectedDomain(d.id); setFilterType('all'); }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                    selectedDomain === d.id && filterType === 'all' ? 'bg-purple-600 text-white shadow-md' : 'bg-white/5 text-slate-400 hover:text-white'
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
              Audio Briefings ({playlist.length})
            </p>

            {playlist.map((mod) => {
              const isSelected = selectedModule?.id === mod.id;
              const isDone = progressMap[mod.id]?.isCompleted;
              const pct = progressMap[mod.id]?.progressPercent || 0;

              return (
                <div
                  key={mod.id}
                  onClick={() => {
                    setSelectedModule(mod);
                    openModule(mod, 'podcast');
                  }}
                  className={`p-3 rounded-2xl cursor-pointer transition-all border flex items-center gap-3 group ${
                    isSelected
                      ? 'bg-purple-600/15 border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.1)]'
                      : 'bg-white/[0.02] hover:bg-white/[0.06] border-white/5 hover:border-white/10'
                  }`}
                >
                  {/* Icon / Play indicator */}
                  <div className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center border transition-all ${
                    isSelected
                      ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                      : 'bg-white/5 border-white/10 text-purple-300 group-hover:scale-105'
                  }`}>
                    {isSelected && isPlaying ? (
                      <div className="flex items-end gap-0.5 h-4">
                        <span className="w-1 bg-white animate-bounce h-3" />
                        <span className="w-1 bg-white animate-bounce h-4" />
                        <span className="w-1 bg-white animate-bounce h-2" />
                      </div>
                    ) : (
                      <Mic className="w-5 h-5" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-purple-400/90">
                        {mod.domainTitle || 'NCC'}
                      </span>
                      {mod.hasDualPodcast ? (
                        <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-200 border border-purple-500/30">
                          ⚡ Short + 🎙️ Long
                        </span>
                      ) : mod.shortPodcastUrl ? (
                        <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          ⚡ Short Briefing
                        </span>
                      ) : (
                        <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          🎙️ Deep Dive
                        </span>
                      )}
                      {isDone && (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 ml-auto" />
                      )}
                    </div>
                    <p className={`text-xs font-bold truncate leading-snug ${isSelected ? 'text-purple-200' : 'text-slate-200'}`}>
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
export default PodcastGenerator;
