import React, { useState, useEffect, useRef } from 'react';
import { useCurriculum } from '../../contexts/CurriculumContext';
import { useAuth } from '../../contexts/AuthContext';
import { 
  X, Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Download, 
  Check, CheckCircle2, ChevronRight, BookOpen, Mic, Video, Award, 
  Sparkles, ExternalLink, ArrowRight, Shield, Zap
} from '../Icons';

export const UnifiedContentModal = () => {
  const { 
    activeModule, 
    activeMediaMode, 
    setActiveMediaMode, 
    closeModule, 
    updateProgress, 
    progressMap,
    isModuleDownloaded,
    toggleOfflineDownload,
    openModule,
    modules
  } = useCurriculum();
  const { currentUser } = useAuth();

  if (!activeModule) return null;

  const currentProgress = progressMap[activeModule.id] || { progressPercent: 0, isCompleted: false };
  const isDownloaded = isModuleDownloaded(activeModule.id);

  // Note scroll progress
  const [scrollPercent, setScrollPercent] = useState(0);
  const noteContainerRef = useRef(null);

  // Audio / Video states
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [showCelebration, setShowCelebration] = useState(false);

  // Find next module
  const currentIndex = modules.findIndex(m => m.id === activeModule.id);
  const nextModule = currentIndex >= 0 && currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;

  // Handle Note Scrolling Progress
  const handleNoteScroll = () => {
    if (!noteContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = noteContainerRef.current;
    const total = scrollHeight - clientHeight;
    if (total <= 0) return;
    const pct = Math.min(100, Math.round((scrollTop / total) * 100));
    setScrollPercent(pct);

    // Auto-complete note if scrolled past 90%
    if (pct >= 90 && !currentProgress.isCompleted) {
      updateProgress(activeModule.id, 'note', 100, scrollTop, 120);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3500);
    }
  };

  // Auto-save interval for audio/video (every 8-10s)
  useEffect(() => {
    const interval = setInterval(() => {
      if (activeMediaMode === 'podcast' && audioRef.current && !audioRef.current.paused) {
        const cur = audioRef.current.currentTime;
        const dur = audioRef.current.duration || 1;
        const pct = Math.round((cur / dur) * 100);
        updateProgress(activeModule.id, 'podcast', pct, cur, 8);
        if (pct >= 95 && !currentProgress.isCompleted) {
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 3500);
        }
      } else if (activeMediaMode === 'video' && videoRef.current && !videoRef.current.paused) {
        const cur = videoRef.current.currentTime;
        const dur = videoRef.current.duration || 1;
        const pct = Math.round((cur / dur) * 100);
        updateProgress(activeModule.id, 'video', pct, cur, 8);
        if (pct >= 95 && !currentProgress.isCompleted) {
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 3500);
        }
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [activeMediaMode, activeModule.id, currentProgress.isCompleted]);

  // Handle Audio Speed
  const cycleSpeed = () => {
    const speeds = [1.0, 1.25, 1.5, 2.0, 0.75];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextIdx];
    setPlaybackSpeed(newSpeed);
    if (audioRef.current) audioRef.current.playbackRate = newSpeed;
    if (videoRef.current) videoRef.current.playbackRate = newSpeed;
  };

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Manual Complete Click
  const handleManualComplete = () => {
    updateProgress(activeModule.id, activeMediaMode, 100, currentTime || 100, 150);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 3500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl animate-fade-in p-2 md:p-6">
      
      {/* ═══ CELEBRATION OVERLAY ═══ */}
      {showCelebration && (
        <div className="absolute inset-0 pointer-events-none z-[120] flex items-center justify-center">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-5 rounded-3xl shadow-2xl flex items-center gap-4 animate-bounce border border-white/20">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-spin" />
            <div>
              <p className="text-xl font-black uppercase tracking-wider">Module Completed!</p>
              <p className="text-sm text-purple-200">+{activeModule.pointsValue} Points Awarded • Rank Progress Updated</p>
            </div>
          </div>
        </div>
      )}

      {/* ═══ MODAL CONTAINER ═══ */}
      <div className="relative w-full max-w-5xl h-[92vh] flex flex-col bg-theme-bg border border-white/10 rounded-[28px] shadow-2xl overflow-hidden">
        
        {/* Top Header */}
        <div className="p-4 md:px-6 md:py-4 border-b border-white/10 flex items-center justify-between bg-theme-surface/80 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex-shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {activeModule.difficulty}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-theme-muted">
                  +{activeModule.pointsValue} PTS
                </span>
              </div>
              <h2 className="text-base md:text-lg font-bold text-theme-text truncate mt-0.5">
                {activeModule.title}
              </h2>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1.5 bg-black/30 p-1 rounded-2xl border border-white/5">
            <button
              onClick={() => setActiveMediaMode('note')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeMediaMode === 'note' ? 'bg-purple-600 text-white shadow-lg' : 'text-theme-muted hover:text-white'}`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Notes</span>
            </button>
            <button
              onClick={() => setActiveMediaMode('podcast')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeMediaMode === 'podcast' ? 'bg-purple-600 text-white shadow-lg' : 'text-theme-muted hover:text-white'}`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Podcast</span>
            </button>
            <button
              onClick={() => setActiveMediaMode('video')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeMediaMode === 'video' ? 'bg-purple-600 text-white shadow-lg' : 'text-theme-muted hover:text-white'}`}
            >
              <Video className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Video</span>
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleOfflineDownload(activeModule.id)}
              title={isDownloaded ? "Downloaded for offline use" : "Download for offline access"}
              className={`p-2 rounded-xl transition-all ${isDownloaded ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-theme-muted hover:text-white hover:bg-white/5'}`}
            >
              {isDownloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            </button>
            <button
              onClick={closeModule}
              className="p-2 rounded-xl text-theme-muted hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ═══ TAB 1: NOTE VIEWER (PRD Section 3.4) ═══ */}
        {activeMediaMode === 'note' && (
          <div className="flex-1 flex flex-col min-h-0 relative">
            {/* Reading Progress Bar */}
            <div className="w-full h-1 bg-white/5">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-150"
                style={{ width: `${currentProgress.isCompleted ? 100 : scrollPercent}%` }}
              />
            </div>

            {/* Note Content Container */}
            <div 
              ref={noteContainerRef}
              onScroll={handleNoteScroll}
              className="flex-1 overflow-y-auto px-6 py-8 md:px-16 md:py-10 max-w-4xl mx-auto w-full custom-scrollbar leading-relaxed"
            >
              <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-theme-muted">
                  <span>Reading Time: ~{activeModule.estimatedMinutes} mins</span>
                  <span>•</span>
                  <span>Format: Restyled NCC Précis</span>
                </div>
                <a
                  href={activeModule.noteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Original PDF
                </a>
              </div>

              {/* Formatted Markdown Content */}
              <div className="prose prose-invert max-w-none text-theme-text font-sans">
                {activeModule.markdownContent.split('\n\n').map((block, idx) => {
                  if (block.startsWith('# ')) {
                    return (
                      <h1 key={idx} className="text-2xl md:text-3xl font-extrabold text-theme-text mb-6 tracking-tight">
                        {block.replace(/^# /, '')}
                      </h1>
                    );
                  }
                  if (block.startsWith('## ')) {
                    return (
                      <h2 key={idx} className="text-xl md:text-2xl font-bold text-purple-300 mt-8 mb-4 border-l-4 border-purple-500 pl-3">
                        {block.replace(/^## /, '')}
                      </h2>
                    );
                  }
                  if (block.startsWith('### ')) {
                    return (
                      <h3 key={idx} className="text-lg font-semibold text-theme-text mt-6 mb-3">
                        {block.replace(/^### /, '')}
                      </h3>
                    );
                  }
                  if (block.startsWith('> [!NOTE]')) {
                    return (
                      <div key={idx} className="p-4 my-5 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-200 text-sm leading-relaxed">
                        {block.replace(/> \[!NOTE\]\s*/, '')}
                      </div>
                    );
                  }
                  if (block.startsWith('> [!IMPORTANT]')) {
                    return (
                      <div key={idx} className="p-4 my-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm leading-relaxed">
                        {block.replace(/> \[!IMPORTANT\]\s*/, '')}
                      </div>
                    );
                  }
                  if (block.startsWith('> [!TIP]')) {
                    return (
                      <div key={idx} className="p-4 my-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-200 text-sm leading-relaxed">
                        {block.replace(/> \[!TIP\]\s*/, '')}
                      </div>
                    );
                  }
                  if (block.startsWith('- ')) {
                    return (
                      <ul key={idx} className="list-disc list-inside space-y-1.5 my-3 text-sm md:text-base text-theme-text/90">
                        {block.split('\n').map((li, lIdx) => (
                          <li key={lIdx} className="leading-relaxed">{li.replace(/^- /, '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={idx} className="text-sm md:text-base text-theme-text/90 mb-4 leading-relaxed tracking-normal">
                      {block}
                    </p>
                  );
                })}
              </div>

              {/* End of Note / Next Module Recommendation */}
              <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-theme-muted">Continuous Training</p>
                  {nextModule ? (
                    <p className="text-sm font-semibold text-theme-text">Next: {nextModule.title}</p>
                  ) : (
                    <p className="text-sm font-semibold text-theme-text">You reached the end of this syllabus sequence!</p>
                  )}
                </div>
                {nextModule && (
                  <button
                    onClick={() => openModule(nextModule, 'note')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-lg shadow-purple-600/30"
                  >
                    Next Module <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Floating Complete CTA */}
            <div className="p-4 border-t border-white/10 bg-theme-surface/90 backdrop-blur-xl flex items-center justify-between">
              <div className="text-xs text-theme-muted">
                {currentProgress.isCompleted ? (
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Completed (+{activeModule.pointsValue} Points)
                  </span>
                ) : (
                  <span>Scroll or review to claim {activeModule.pointsValue} points</span>
                )}
              </div>
              <button
                onClick={handleManualComplete}
                disabled={currentProgress.isCompleted}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg ${currentProgress.isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default' : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-600/30'}`}
              >
                {currentProgress.isCompleted ? <Check className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                {currentProgress.isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>
        )}

        {/* ═══ TAB 2: PODCAST / AUDIO PLAYER (PRD Section 7.2) ═══ */}
        {activeMediaMode === 'podcast' && (
          <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
            {/* Background ambient blur */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-theme-bg to-indigo-900/30 pointer-events-none" />

            <div className="relative z-10 w-full max-w-lg flex flex-col items-center text-center">
              {/* Artwork */}
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden shadow-2xl border border-white/10 mb-8 group">
                <img 
                  src={activeModule.thumbnailUrl} 
                  alt={activeModule.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white/90 text-xs font-bold">
                  <span>NCC Audio Studio</span>
                  <span className="p-1 rounded bg-black/40 backdrop-blur">{playbackSpeed}x</span>
                </div>
              </div>

              {/* Title & Domain */}
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-1">
                Cadet Podcast Experience
              </span>
              <h3 className="text-xl md:text-2xl font-black text-theme-text line-clamp-2 mb-6">
                {activeModule.title}
              </h3>

              {/* Hidden HTML Audio element */}
              <audio
                ref={audioRef}
                src={activeModule.podcastUrl}
                onTimeUpdate={() => {
                  if (audioRef.current) {
                    setCurrentTime(audioRef.current.currentTime);
                    setDuration(audioRef.current.duration || 1);
                  }
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  updateProgress(activeModule.id, 'podcast', 100, duration, duration);
                  setShowCelebration(true);
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Scrubber */}
              <div className="w-full mb-6">
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  onChange={(e) => {
                    const target = Number(e.target.value);
                    setCurrentTime(target);
                    if (audioRef.current) audioRef.current.currentTime = target;
                  }}
                  className="w-full accent-purple-500 cursor-pointer h-1.5 rounded-lg bg-white/10"
                />
                <div className="flex justify-between text-xs text-theme-muted mt-2">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex items-center justify-center gap-6 mb-8">
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
                  }}
                  className="p-3 rounded-full text-theme-muted hover:text-white hover:bg-white/5 transition-colors"
                  title="Rewind 10s"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>

                <button
                  onClick={() => {
                    if (audioRef.current) {
                      if (isPlaying) audioRef.current.pause();
                      else audioRef.current.play();
                    }
                  }}
                  className="p-5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl shadow-purple-600/40 hover:scale-105 active:scale-95 transition-all"
                >
                  {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-0.5" />}
                </button>

                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 10);
                  }}
                  className="p-3 rounded-full text-theme-muted hover:text-white hover:bg-white/5 transition-colors"
                  title="Forward 10s"
                >
                  <RotateCw className="w-5 h-5" />
                </button>

                <button
                  onClick={cycleSpeed}
                  className="px-3 py-1.5 rounded-xl bg-white/5 text-xs font-bold text-theme-muted hover:text-white transition-colors border border-white/10"
                >
                  {playbackSpeed}x
                </button>
              </div>

              {/* Complete Action */}
              <button
                onClick={handleManualComplete}
                disabled={currentProgress.isCompleted}
                className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-xs transition-all shadow-xl ${currentProgress.isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/10 hover:bg-white/15 text-white border border-white/20'}`}
              >
                {currentProgress.isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Award className="w-4 h-4 text-purple-400" />}
                {currentProgress.isCompleted ? 'Completed (+Points Awarded)' : 'Mark Podcast Complete'}
              </button>
            </div>
          </div>
        )}

        {/* ═══ TAB 3: VIDEO DEMONSTRATION PLAYER (PRD Section 7.2) ═══ */}
        {activeMediaMode === 'video' && (
          <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 bg-black">
            <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black flex flex-col">
              <video
                ref={videoRef}
                src={activeModule.videoUrl}
                controls
                controlsList="nodownload"
                className="w-full max-h-[60vh] object-contain bg-black"
                onEnded={() => {
                  updateProgress(activeModule.id, 'video', 100, 100, 150);
                  setShowCelebration(true);
                }}
              />
              <div className="p-4 bg-theme-surface/90 flex items-center justify-between border-t border-white/10">
                <div>
                  <h4 className="text-sm font-bold text-theme-text">{activeModule.title}</h4>
                  <p className="text-xs text-theme-muted">Field Demonstration & Operational Briefing</p>
                </div>
                <button
                  onClick={handleManualComplete}
                  disabled={currentProgress.isCompleted}
                  className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-xs transition-all ${currentProgress.isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-purple-600 hover:bg-purple-500 text-white'}`}
                >
                  {currentProgress.isCompleted ? <Check className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                  {currentProgress.isCompleted ? 'Completed' : 'Complete Video'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
