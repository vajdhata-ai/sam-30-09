import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useCurriculum } from '../contexts/CurriculumContext';
import { 
  ChevronRight, Target, Zap, ChevronLeft, Check, FileText, 
  Eye, Sparkles, BrainCircuit, Bot, Search, BookOpen, Mic, 
  Video, Award, CheckCircle2, Download, ArrowRight, Upload, X,
  ExternalLink, RefreshCw, Home, Shield, RotateCcw
} from './Icons';
import MarkdownDisplay from './MarkdownDisplay';
import AuremIngestion from './AuremIngestion';
import LensChat from './LensChat';
import { getQuestionsForModuleLevel, generateRemedialNotes, generateAdaptiveRetest } from '../data/moduleAssessments';
import { getFlashcardsForModule } from '../data/chapterFlashcards';

export const DocumentStudy = ({ onNavigate, assessmentContext, setAssessmentContext }) => {
  const { userProfile } = useAuth();
  const { isDark } = useTheme();
  const { 
    modules, 
    curriculum, 
    activeModule, 
    openModule, 
    updateProgress, 
    progressMap,
    isModuleDownloaded,
    toggleOfflineDownload,
    nextRecommendedModule
  } = useCurriculum();

  // Active module for study (default to activeModule or first module)
  const [selectedModule, setSelectedModule] = useState(() => activeModule || (modules && modules[0]) || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [activeTab, setActiveTab] = useState('pdf'); // 'pdf' | 'notes' | 'flashcards' | 'assessment' | 'remedial'
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showCustomUpload, setShowCustomUpload] = useState(false);
  const [customMasteryContext, setCustomMasteryContext] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);

  // Active Flashcard Index
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Level Test & Adaptive Remediation State
  const [testLevel, setTestLevel] = useState('level1');
  const [testAnswers, setTestAnswers] = useState({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [testScore, setTestScore] = useState(0);
  const [remedialBriefing, setRemedialBriefing] = useState(null);
  const [isAdaptiveRetest, setIsAdaptiveRetest] = useState(false);
  const [adaptiveQuestions, setAdaptiveQuestions] = useState(null);

  const noteContainerRef = useRef(null);

  // Fallback safety if selectedModule was null
  useEffect(() => {
    if (!selectedModule && modules && modules.length > 0) {
      setSelectedModule(modules[0]);
    }
  }, [selectedModule, modules]);

  // Synchronize when activeModule updates from external navigation
  useEffect(() => {
    if (activeModule) {
      setSelectedModule(activeModule);
      setShowCustomUpload(false);
      setTestAnswers({});
      setTestSubmitted(false);
      setTestScore(0);
      setIsAdaptiveRetest(false);
      setAdaptiveQuestions(null);
      setRemedialBriefing(null);
      setActiveCardIndex(0);
    }
  }, [activeModule]);

  const currentProgress = progressMap[selectedModule?.id] || { progressPercent: 0, isCompleted: false };

  // Fetch authentic, syllabus-derived flashcards directly from PDF repository
  const moduleFlashcards = useMemo(() => {
    return getFlashcardsForModule(selectedModule);
  }, [selectedModule]);

  // Questions for current module and test level (adaptive or standard)
  const currentTestQuestions = useMemo(() => {
    if (isAdaptiveRetest && adaptiveQuestions && adaptiveQuestions.length > 0) {
      return adaptiveQuestions;
    }
    return getQuestionsForModuleLevel(selectedModule, testLevel);
  }, [selectedModule, testLevel, isAdaptiveRetest, adaptiveQuestions]);

  const handleStartAdaptiveRetest = () => {
    let failed = [];
    currentTestQuestions.forEach(q => {
      if (testAnswers[q.id] !== q.answer) {
        failed.push(q);
      }
    });

    if (failed.length === 0 && remedialBriefing?.topics?.length > 0) {
      failed = remedialBriefing.topics.map(t => ({
        id: `topic_${t.topicKey}`,
        topic: t.topicKey,
        topicTitle: t.topicTitle,
        question: t.missedQuestion,
        answer: t.correctAnswer,
        explanation: t.officialExplanation
      }));
    }

    const adaptiveQ = generateAdaptiveRetest(failed, selectedModule, testLevel);
    setAdaptiveQuestions(adaptiveQ);
    setIsAdaptiveRetest(true);
    setTestAnswers({});
    setTestSubmitted(false);
    setTestScore(0);
    setActiveTab('assessment');
  };

  // Scroll tracking: reading notes grants max 50% progress (military assessment required for 100%)
  const handleScroll = () => {
    if (!noteContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = noteContainerRef.current;
    const total = scrollHeight - clientHeight;
    if (total <= 0) return;
    const pct = Math.min(100, Math.round((scrollTop / total) * 100));
    setScrollPercent(pct);

    if (pct >= 85 && !currentProgress.isCompleted && selectedModule) {
      updateProgress(selectedModule.id, 'note', 50, scrollTop, 120);
    }
  };

  // Filter modules for playlist drawer
  const playlist = (modules || []).filter(m => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = m.title.toLowerCase().includes(q) || m.tags?.some(t => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (selectedDomain !== 'all' && m.domainId !== selectedDomain) return false;
    return true;
  });

  // Advance to next chapter handler
  const handleAdvanceNextChapter = () => {
    if (nextRecommendedModule && nextRecommendedModule.id !== selectedModule?.id) {
      openModule(nextRecommendedModule, 'note');
      setSelectedModule(nextRecommendedModule);
      setActiveTab('pdf');
      setTestAnswers({});
      setTestSubmitted(false);
      setTestScore(0);
      setIsAdaptiveRetest(false);
      setAdaptiveQuestions(null);
      setRemedialBriefing(null);
      setActiveCardIndex(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Return to command deck if all chapters mastered
      if (onNavigate) onNavigate('cadet-dashboard');
    }
  };

  // Interactive 3D Flip Flashcard Component
  const FlashcardDeck = ({ cards }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const card = cards[activeCardIndex] || cards[0];

    useEffect(() => {
      setIsFlipped(false);
    }, [activeCardIndex]);

    if (!card) return null;

    return (
      <div className="space-y-6">
        {/* Card Counter & Deck Navigation */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
              Card {activeCardIndex + 1} of {cards.length}
            </span>
            <span className="text-xs text-slate-400 font-semibold hidden sm:inline">
              Derived from Official Ministry Handbook PDF
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsFlipped(false);
                setActiveCardIndex(prev => (prev > 0 ? prev - 1 : cards.length - 1));
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-bold transition-all"
              title="Previous Card"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-300 px-1">
              {activeCardIndex + 1} / {cards.length}
            </span>
            <button
              onClick={() => {
                setIsFlipped(false);
                setActiveCardIndex(prev => (prev < cards.length - 1 ? prev + 1 : 0));
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-bold transition-all"
              title="Next Card"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Flip Container */}
        <div 
          className="relative min-h-[320px] sm:min-h-[300px] w-full cursor-pointer group [perspective:2000px] select-none" 
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div 
            className={`relative w-full h-full min-h-[320px] sm:min-h-[300px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform-gpu ${
              isFlipped ? '[transform:rotateY(180deg)]' : ''
            }`} 
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* FRONT OF CARD (Question & Tactical Prompt) */}
            <div 
              className="absolute inset-0 p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/25 flex flex-col justify-between items-center text-center bg-gradient-to-b from-[#0A0E1A] to-[#050811] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(212,175,55,0.2)] group-hover:border-[#D4AF37]/50 transition-all" 
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="w-full flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D4AF37]">
                  Doctrine Question #{activeCardIndex + 1}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {selectedModule?.domainTitle || 'Curriculum Core'}
                </span>
              </div>

              <div className="py-6 px-2">
                <p className="font-serif italic font-medium text-xl sm:text-2xl text-slate-100 leading-relaxed drop-shadow-md">
                  "{card.question}"
                </p>
              </div>

              <div className="w-full flex items-center justify-between border-t border-white/5 pt-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]/70 flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 animate-spin-slow" /> Tap to Flip Card
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  Syllabus Gate #{activeCardIndex + 1}
                </span>
              </div>
            </div>

            {/* BACK OF CARD (Tactical Answer & Authoritative Specs) */}
            <div 
              className="absolute inset-0 p-8 sm:p-10 rounded-3xl border border-emerald-500/40 flex flex-col justify-between items-start text-left bg-gradient-to-b from-[#061510] via-[#0A0E1A] to-[#050811] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(16,185,129,0.3)] transition-all" 
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className="w-full flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Official Tactical Answer
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Verified Doctrine
                </span>
              </div>

              <div className="py-4 space-y-4 w-full">
                <p className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed">
                  {card.answer}
                </p>

                {card.specs && (
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400 block mb-1">
                      Key Military Specs & Rule
                    </span>
                    <p className="text-xs font-mono text-emerald-200/90 font-medium leading-relaxed">
                      {card.specs}
                    </p>
                  </div>
                )}

                {card.mnemonic && (
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                    <span className="text-[9px] font-black uppercase tracking-widest text-amber-400 block mb-0.5">
                      Cadet Memory Mnemonic
                    </span>
                    <p className="text-xs font-bold text-amber-200">
                      {card.mnemonic}
                    </p>
                  </div>
                )}
              </div>

              <div className="w-full flex items-center justify-between border-t border-white/5 pt-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" /> Tap to Flip Back
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(false);
                    setActiveCardIndex(prev => (prev < cards.length - 1 ? prev + 1 : 0));
                  }}
                  className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
                >
                  Next Card <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Deck Navigation Progress Dots */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {cards.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsFlipped(false);
                setActiveCardIndex(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeCardIndex === idx 
                  ? 'w-8 bg-[#D4AF37]' 
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              title={`Jump to card ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    );
  };

  if (showCustomUpload) {
    return (
      <div className="h-full flex flex-col bg-[#050811] text-slate-100">
        <header className="p-4 border-b border-white/10 flex items-center justify-between bg-[#0A0E1A]">
          <button
            onClick={() => setShowCustomUpload(false)}
            className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] hover:underline"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Official Doctrine
          </button>
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest">
            Custom Syllabus PDF Ingestion
          </span>
        </header>
        <div className="flex-1 overflow-auto">
          <AuremIngestion 
            onIntelligenceGenerated={(ctx) => {
              setCustomMasteryContext(ctx);
              setShowCustomUpload(false);
            }} 
            onExit={() => setShowCustomUpload(false)} 
          />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-hidden flex flex-col bg-[#050811] text-slate-100 font-sans relative">
      
      {/* ═══ OMNIPRESENT SUPREME COMMAND HEADER (NEVER TRAPS CADET) ═══ */}
      <header className="px-4 sm:px-6 py-3.5 border-b border-[#D4AF37]/20 bg-gradient-to-r from-[#050811] via-[#0A0E1A] to-[#050811] backdrop-blur-2xl flex flex-wrap items-center justify-between gap-3 shrink-0 z-30 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
        
        {/* Left: Exit to Cadet Dashboard + Breadcrumbs */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (onNavigate) {
                onNavigate('cadet-dashboard');
              } else {
                window.location.reload();
              }
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#050811] border border-[#D4AF37]/40 text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.15)] group"
            title="Return to Cadet Command Deck"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Command Deck</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-slate-500">/</span>
            <span className="text-slate-400 font-semibold">{selectedModule?.domainTitle || 'Curriculum'}</span>
            <span className="text-slate-500">/</span>
            <span className="text-[#D4AF37] font-bold truncate max-w-[200px]">{selectedModule?.title}</span>
          </div>
        </div>

        {/* Center / Tabs: 4-Stage Linear Master Route */}
        <div className="flex items-center p-1 rounded-2xl bg-black/50 border border-white/10 shrink-0 gap-1 overflow-x-auto scrollbar-none max-w-full">
          {selectedModule?.noteUrl && (
            <button
              onClick={() => setActiveTab('pdf')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                activeTab === 'pdf' 
                  ? 'bg-[#D4AF37] text-[#050811] font-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>1. Official PDF</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('notes')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'notes' 
                ? 'bg-[#D4AF37] text-[#050811] font-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>2. Precis Notes</span>
          </button>

          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'flashcards' 
                ? 'bg-[#D4AF37] text-[#050811] font-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>3. Flashcards</span>
          </button>

          <button
            onClick={() => setActiveTab('assessment')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'assessment' 
                ? 'bg-amber-400 text-[#050811] font-black shadow-[0_0_15px_rgba(251,191,36,0.4)]' 
                : currentProgress.isCompleted
                  ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30'
                  : 'text-amber-400 hover:text-white bg-amber-500/10'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>4. Level Test {currentProgress.isCompleted ? '✓' : ''}</span>
          </button>

          {remedialBriefing && (
            <button
              onClick={() => setActiveTab('remedial')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 animate-pulse ${
                activeTab === 'remedial'
                  ? 'bg-rose-500 text-white font-black shadow-lg shadow-rose-500/30'
                  : 'text-rose-400 bg-rose-500/15 border border-rose-500/40 hover:bg-rose-500/25'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>5. Remedial Notes ({remedialBriefing.topics.length})</span>
            </button>
          )}
        </div>

        {/* Right: Regimental ID + AI Study Mentor */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              isChatOpen 
                ? 'bg-[#D4AF37] text-[#050811] border-[#D4AF37]' 
                : 'bg-white/5 text-slate-300 hover:text-white border-white/10'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">AI Mentor</span>
          </button>

          <button
            onClick={() => setShowCustomUpload(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-all"
            title="Upload custom syllabus PDF"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Ingest</span>
          </button>
        </div>
      </header>

      {/* ═══ CELEBRATION OVERLAY (ON TEST 100% MASTERY) ═══ */}
      {showCelebration && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md animate-fade-in pointer-events-none">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#0A0E1A] to-[#050811] border border-[#D4AF37]/50 text-center shadow-[0_0_80px_rgba(212,175,55,0.3)] flex flex-col items-center gap-3 max-w-md mx-4">
            <div className="p-4 rounded-2xl bg-[#D4AF37]/20 text-[#D4AF37] animate-bounce">
              <Award className="w-14 h-14" />
            </div>
            <h3 className="text-2xl font-serif italic font-medium text-[#D4AF37] tracking-wider uppercase">
              100% Chapter Mastery!
            </h3>
            <p className="text-sm text-slate-200 font-medium">
              Tactical Certification standards fulfilled. +{selectedModule?.pointsValue || 20} Points awarded to your Regimental Record.
            </p>
          </div>
        </div>
      )}

      {/* ═══ DUAL PANE COMMAND WORKSPACE ═══ */}
      <div className="flex-1 flex overflow-hidden min-h-0 relative">

        {/* ─── LEFT PANE: 7-PILLARS CHAPTER DRAWER ─── */}
        <div className="w-72 lg:w-80 border-r border-white/10 bg-[#0A0E1A]/60 backdrop-blur-xl flex flex-col shrink-0">
          
          {/* Search & Domain Filter */}
          <div className="p-4 border-b border-white/10 space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search doctrine..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>

            {/* Pillar Filter Pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedDomain('all')}
                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedDomain === 'all' 
                    ? 'bg-[#D4AF37] text-[#050811] shadow' 
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                All ({(modules || []).length})
              </button>
              {(curriculum || []).map(d => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDomain(d.id)}
                  className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                    selectedDomain === d.id 
                      ? 'bg-[#D4AF37] text-[#050811] shadow' 
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {d.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Module Chapter List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
            <div className="flex items-center justify-between px-2 py-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4AF37]">
                Official Curriculum ({playlist.length})
              </p>
              <span className="text-[10px] text-slate-500 font-mono">
                Linear Standard
              </span>
            </div>

            {playlist.map(mod => {
              const isSelected = selectedModule?.id === mod.id;
              const isDone = progressMap[mod.id]?.isCompleted;
              const pct = progressMap[mod.id]?.progressPercent || 0;

              return (
                <div
                  key={mod.id}
                  onClick={() => {
                    setSelectedModule(mod);
                    openModule(mod, 'note');
                    setActiveTab('pdf');
                    setActiveCardIndex(0);
                    setTestAnswers({});
                    setTestSubmitted(false);
                    setTestScore(0);
                    setIsAdaptiveRetest(false);
                    setAdaptiveQuestions(null);
                    setRemedialBriefing(null);
                  }}
                  className={`p-3 rounded-2xl cursor-pointer transition-all border flex items-center gap-3 group ${
                    isSelected
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                      : 'bg-white/[0.02] hover:bg-white/[0.06] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center border transition-all ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#050811] border-[#D4AF37]'
                      : 'bg-black/50 border-white/10 text-slate-400 group-hover:text-[#D4AF37]'
                  }`}>
                    {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <BookOpen className="w-4 h-4" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[8px] font-black uppercase tracking-wider text-[#D4AF37]">
                        {mod.domainTitle || 'NCC'}
                      </span>
                      {isDone && (
                        <span className="text-[8px] font-black uppercase text-emerald-400 ml-auto bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          Mastered
                        </span>
                      )}
                    </div>
                    <p className={`text-xs font-bold truncate leading-snug ${isSelected ? 'text-[#D4AF37]' : 'text-slate-200'}`}>
                      {mod.title}
                    </p>
                    <div className="flex items-center justify-between mt-1 text-[9px] text-slate-400">
                      <span>{mod.estimatedMinutes || 15}m manual</span>
                      <span className="font-mono">{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* ─── CENTER PANE: GUIDED MASTER ROUTE CONTENT ─── */}
        <div 
          ref={noteContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-4 sm:p-8 lg:p-10 scroll-smooth relative"
        >
          {/* Reading Progress Top Bar */}
          <div className="fixed top-0 left-0 right-0 h-1 bg-white/5 z-40 pointer-events-none">
            <div 
              className="h-full bg-gradient-to-r from-[#D4AF37] to-amber-300 transition-all duration-150"
              style={{ width: `${scrollPercent}%` }}
            />
          </div>

          <div className="max-w-4xl w-full mx-auto space-y-6 pb-28">

            {/* Chapter Header Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-b from-[#0A0E1A] to-[#050811] border border-[#D4AF37]/25 shadow-xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-md bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                    {selectedModule?.domainTitle || 'Curriculum Domain'}
                  </span>
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border ${
                    selectedModule?.difficulty === 'basic' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                    selectedModule?.difficulty === 'intermediate' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                    'bg-purple-500/10 text-purple-400 border-purple-500/30'
                  }`}>
                    {selectedModule?.difficulty || 'Certificate B'}
                  </span>
                  <span className="text-[10px] font-bold text-[#D4AF37] flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> +{selectedModule?.pointsValue || 20} PTS
                  </span>
                </div>

                <div className="text-xs text-slate-400 font-mono">
                  Module ID: <span className="text-slate-300 font-bold">{selectedModule?.id}</span>
                </div>
              </div>

              <div>
                <h1 className="font-serif italic font-medium text-2xl sm:text-3xl text-slate-100 tracking-tight">
                  {selectedModule?.title}
                </h1>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Linear Master Route: Read Official Ministry Handbook PDF → Review Precis Breakdown → Drill PDF Flashcards → Pass Level Certification Test (≥ 75%).
                </p>
              </div>

              {/* 4-Step Linear Progress Pills */}
              <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => setActiveTab('pdf')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTab === 'pdf' 
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-md' 
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-[9px] font-black uppercase tracking-wider text-[#D4AF37]">Stage 1</div>
                  <div className="text-xs font-bold truncate">Handbook PDF</div>
                </button>

                <button
                  onClick={() => setActiveTab('notes')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTab === 'notes' 
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-md' 
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-[9px] font-black uppercase tracking-wider text-[#D4AF37]">Stage 2</div>
                  <div className="text-xs font-bold truncate">Precis Notes</div>
                </button>

                <button
                  onClick={() => setActiveTab('flashcards')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTab === 'flashcards' 
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-md' 
                      : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-[9px] font-black uppercase tracking-wider text-[#D4AF37]">Stage 3</div>
                  <div className="text-xs font-bold truncate">Flashcards ({moduleFlashcards.length})</div>
                </button>

                <button
                  onClick={() => setActiveTab('assessment')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTab === 'assessment' 
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-md' 
                      : currentProgress.isCompleted
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-[9px] font-black uppercase tracking-wider text-amber-400">Stage 4</div>
                  <div className="text-xs font-bold truncate">Level Test {currentProgress.isCompleted ? '✓' : ''}</div>
                </button>
              </div>
            </div>

            {/* ═══ STAGE 1: OFFICIAL PDF MANUAL ═══ */}
            {activeTab === 'pdf' && (
              <div className="space-y-4 animate-fade-in">
                {selectedModule?.noteUrl ? (
                  <>
                    {/* PDF Control Strip */}
                    <div className="p-3.5 rounded-2xl bg-[#0A0E1A] border border-[#D4AF37]/25 flex flex-wrap items-center justify-between gap-3 shadow-md">
                      <div className="flex items-center gap-2">
                        <span className="p-2 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                          <FileText className="w-4 h-4" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-slate-100">{selectedModule.title} — Official Handbook PDF</p>
                          <p className="text-[10px] text-slate-400">DG NCC Authorized Curriculum Document</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={selectedModule.noteUrl}
                          download
                          className="px-3.5 py-1.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#050811] border border-[#D4AF37]/30 text-xs font-bold transition-all flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Manual</span>
                        </a>
                        <a
                          href={selectedModule.noteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-bold transition-all flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open in New Tab</span>
                        </a>
                      </div>
                    </div>

                    {/* Clean Embedded PDF Container (With Exit Freedom) */}
                    <div className="w-full h-[68vh] rounded-3xl overflow-hidden border border-[#D4AF37]/20 shadow-2xl bg-black relative">
                      <iframe
                        src={`${selectedModule.noteUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                        className="w-full h-full border-0"
                        title={`${selectedModule.title} Official PDF`}
                      />
                    </div>

                    {/* Guided Linear Master CTA to Flashcards */}
                    <div className="p-5 rounded-3xl bg-gradient-to-r from-[#0A0E1A] via-[#101827] to-[#0A0E1A] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37]">
                            Stage 1 Completed
                          </span>
                          <span className="text-xs text-slate-300 font-bold">Official Handbook Read</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          Reinforce the doctrine you just read through the official chapter flashcards derived directly from this PDF.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setActiveTab('flashcards');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-400 hover:from-amber-400 hover:to-amber-300 text-[#050811] font-black uppercase tracking-wider text-xs shadow-xl shadow-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 shrink-0 group"
                      >
                        <span>Drill Chapter Flashcards</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="p-8 rounded-3xl bg-[#0A0E1A] border border-white/10 text-center space-y-4">
                    <BookOpen className="w-10 h-10 text-[#D4AF37] mx-auto opacity-70" />
                    <div>
                      <h3 className="text-base font-bold text-slate-100">Precis Notes Available</h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                        Official PDF is summarized in the Precis Notes and interactive Flashcards.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('flashcards')}
                      className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#050811] font-bold text-xs"
                    >
                      Open Chapter Flashcards →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ═══ STAGE 2: PRECIS NOTES ═══ */}
            {activeTab === 'notes' && (
              <div className="space-y-6 animate-fade-in">
                <div className="p-6 rounded-3xl bg-[#0A0E1A]/80 border border-white/10 space-y-4 shadow-xl">
                  <div className="prose prose-invert max-w-none text-slate-200">
                    <MarkdownDisplay text={selectedModule?.markdownContent || `# ${selectedModule?.title}\n\n> [!NOTE]\n> Authoritative NCC Learning Guide\n\nComprehensive syllabus notes.`} />
                  </div>
                </div>

                {/* Doctrinal Guidance Card */}
                <div className="p-5 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/25 flex items-start gap-3">
                  <Zap className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Reading notes records 50% study progress. To earn official <strong>100% Chapter Mastery</strong>, drill the chapter flashcards and pass the Level Certification Test (≥ 75%).
                  </p>
                </div>

                {/* Guided CTA to Flashcards */}
                <div className="p-5 rounded-3xl bg-gradient-to-r from-[#0A0E1A] via-[#101827] to-[#0A0E1A] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37]">
                      Stage 2 Completed
                    </span>
                    <h4 className="text-sm font-bold text-slate-100 mt-1">Ready for Active Recall?</h4>
                    <p className="text-xs text-slate-400">
                      Drill the {moduleFlashcards.length} official flashcards derived directly from this chapter.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('flashcards');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-400 hover:from-amber-400 hover:to-amber-300 text-[#050811] font-black uppercase tracking-wider text-xs shadow-xl shadow-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 shrink-0 group"
                  >
                    <span>Proceed to Flashcards</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* ═══ STAGE 3: CHAPTER FLASHCARDS (PDF-DERIVED REPOSITORY) ═══ */}
            {activeTab === 'flashcards' && (
              <div className="space-y-6 animate-fade-in">
                {/* Flashcard Header Bar */}
                <div className="p-4 rounded-2xl bg-[#0A0E1A] border border-[#D4AF37]/25 flex flex-wrap items-center justify-between gap-3 shadow-md">
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-wider text-[#D4AF37]">
                      Tactical Flashcards: {selectedModule?.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      High-yield active recall questions derived directly from the official PDF manual.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-slate-400">Total Cards:</span>
                    <span className="text-xs font-mono font-bold text-[#D4AF37]">{moduleFlashcards.length}</span>
                  </div>
                </div>

                {/* Interactive 3D Deck */}
                <FlashcardDeck cards={moduleFlashcards} />

                {/* Guided CTA to Level Certification Test */}
                <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0A0E1A] via-[#101827] to-[#0A0E1A] border border-amber-400/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                        Stage 3 Complete
                      </span>
                      <span className="text-xs text-slate-200 font-bold">Flashcard Drills Mastered</span>
                    </div>
                    <h4 className="text-base font-serif italic font-medium text-slate-100 mt-1">
                      Ready for Level Certification Test?
                    </h4>
                    <p className="text-xs text-slate-400 max-w-xl">
                      Take the 5-question tactical test to earn official 100% Chapter Mastery and qualify to advance to the next curriculum chapter.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('assessment');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black uppercase tracking-widest text-xs shadow-xl shadow-amber-400/25 transition-all flex items-center justify-center gap-2 shrink-0 group"
                  >
                    <Target className="w-4 h-4 text-black group-hover:scale-125 transition-transform" />
                    <span>Initiate Level Test</span>
                  </button>
                </div>
              </div>
            )}

            {/* ═══ STAGE 4: LEVEL-WISE CERTIFICATION TEST (GATEKEEPER) ═══ */}
            {activeTab === 'assessment' && (
              <div className="space-y-6 animate-fade-in">
                {/* Adaptive Retest Active Alert Banner */}
                {isAdaptiveRetest && (
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-fade-in">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
                        <Target className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-black uppercase tracking-wider text-amber-200">
                          ⚡ Adaptive Retest Engaged — Weak Topics Prioritized
                        </h5>
                        <p className="text-[11px] text-amber-300/80">
                          Questions targeting your identified weak concepts are prioritized. Score ≥ 4/5 (75%) to qualify for official certification!
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsAdaptiveRetest(false);
                        setAdaptiveQuestions(null);
                        setTestAnswers({});
                        setTestSubmitted(false);
                        setTestScore(0);
                      }}
                      className="text-[10px] font-bold text-amber-400 hover:text-white px-3 py-1.5 rounded-lg border border-amber-500/20 hover:bg-amber-500/10 transition-all shrink-0"
                    >
                      Reset to Standard Test
                    </button>
                  </div>
                )}

                {/* Level Selector Header */}
                <div className="p-5 rounded-3xl bg-[#0A0E1A] border border-[#D4AF37]/25 shadow-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                          Certification Gatekeeper
                        </span>
                        <span className="text-xs text-slate-400 font-bold">Passing Score: 75% (4/5)</span>
                      </div>
                      <h3 className="text-lg font-black text-slate-100">
                        Level-Wise Assessment: {selectedModule?.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Pass this tactical test to earn 100% Chapter Mastery and official syllabus certification points.
                      </p>
                    </div>

                    {/* Level Selector Pills */}
                    <div className="flex items-center p-1 rounded-xl bg-black/60 border border-white/10 shrink-0">
                      {[
                        { id: 'level1', label: 'Level 1: Basic' },
                        { id: 'level2', label: 'Level 2: Cert B' },
                        { id: 'level3', label: 'Level 3: Cert C' }
                      ].map(lvl => (
                        <button
                          key={lvl.id}
                          onClick={() => {
                            setTestLevel(lvl.id);
                            setIsAdaptiveRetest(false);
                            setAdaptiveQuestions(null);
                            setTestAnswers({});
                            setTestSubmitted(false);
                            setTestScore(0);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            testLevel === lvl.id
                              ? 'bg-[#D4AF37] text-[#050811] shadow-md font-black'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Test Result Victory Banner (With "Advance to Next Chapter" CTA) */}
                {testSubmitted && testScore >= 4 && (
                  <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 space-y-4 shadow-2xl animate-fade-in">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400">
                        <Award className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-black uppercase tracking-wider text-emerald-300">
                          Level Test Passed! Score: {testScore}/5 ({(testScore / 5) * 100}%)
                        </h4>
                        <p className="text-xs text-emerald-300/80">
                          Official Chapter Mastery Awarded! +{selectedModule?.pointsValue || 20} Points credited to your Cadet Record.
                        </p>
                      </div>
                    </div>

                    {/* Advance to Next Chapter CTA */}
                    <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                          Next Mission Objective
                        </span>
                        <p className="text-xs font-bold text-slate-100">
                          {nextRecommendedModule?.title || 'Next Curriculum Chapter'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button
                          onClick={handleAdvanceNextChapter}
                          className="flex-1 sm:flex-initial py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-black font-black uppercase tracking-wider text-xs shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <span>Advance to Next Chapter</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onNavigate && onNavigate('cadet-dashboard')}
                          className="py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-bold transition-all"
                        >
                          Command Deck
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Test Result Fail Banner (Triggers Remedial Generation & Adaptive Retest) */}
                {testSubmitted && testScore < 4 && (
                  <div className="p-6 rounded-3xl bg-rose-500/10 border border-rose-500/40 text-rose-300 space-y-4 shadow-2xl animate-fade-in">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
                        <X className="w-8 h-8" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">
                            Remediation Required
                          </span>
                          <span className="text-xs text-rose-300 font-bold">Passing Threshold: 75% (4/5)</span>
                        </div>
                        <h4 className="text-lg font-black uppercase tracking-wider text-rose-200">
                          Assessment Score: {testScore}/5 ({Math.round((testScore / 5) * 100)}%) — Certification Held
                        </h4>
                        <p className="text-xs text-rose-300/80 leading-relaxed">
                          Tactical performance analysis indicates specific deficiencies. In accordance with NCC training standards, a customized <strong>Remedial Precision Briefing</strong> has been automatically compiled from official doctrine to drill your weak areas.
                        </p>

                        {/* Weak Topic Badges */}
                        {remedialBriefing?.topics?.length > 0 && (
                          <div className="pt-2">
                            <p className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-1.5">
                              Identified Tactical Deficiencies ({remedialBriefing.topics.length}):
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {remedialBriefing.topics.map((t, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-500/40 text-[11px] font-bold text-rose-200 flex items-center gap-1.5"
                                >
                                  <Target className="w-3 h-3 text-rose-400" />
                                  {t.topicTitle}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Two High-Impact Actions */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          setActiveTab('remedial');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black uppercase tracking-wider text-xs shadow-xl shadow-amber-400/20 transition-all flex items-center justify-center gap-2 group"
                      >
                        <BookOpen className="w-4 h-4 text-black group-hover:scale-110 transition-transform" />
                        <span>Read Remedial Precision Notes ({remedialBriefing?.topics?.length || 0} Topics)</span>
                      </button>

                      <button
                        onClick={handleStartAdaptiveRetest}
                        className="py-3 px-4 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-black uppercase tracking-wider border border-rose-500/40 transition-all flex items-center justify-center gap-2 group"
                      >
                        <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform" />
                        <span>Launch Adaptive Retest (Weak Areas First)</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 5 Questions Card List */}
                <div className="space-y-4">
                  {currentTestQuestions.map((q, qIdx) => {
                    const selectedOpt = testAnswers[q.id];
                    const isCorrect = testSubmitted && selectedOpt === q.answer;
                    const isWrong = testSubmitted && selectedOpt && selectedOpt !== q.answer;

                    return (
                      <div
                        key={q.id || qIdx}
                        className={`p-5 rounded-3xl border transition-all ${
                          isCorrect
                            ? 'bg-emerald-500/5 border-emerald-500/40'
                            : isWrong
                              ? 'bg-rose-500/5 border-rose-500/40'
                              : 'bg-[#0A0E1A] border-white/10 hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/5 text-slate-400">
                              Question {qIdx + 1}
                            </span>
                            {q.isWeakAreaPriority && (
                              <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                                <Target className="w-3 h-3 text-amber-400" />
                                <span>Weak Area Priority Drill</span>
                              </span>
                            )}
                          </div>
                          {testSubmitted && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                            }`}>
                              {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-slate-100 mb-4 leading-relaxed">
                          {q.question}
                        </p>

                        <div className="space-y-2">
                          {q.options.map((opt, oIdx) => {
                            const isChosen = selectedOpt === opt;
                            let optClass = 'bg-black/40 border-white/10 text-slate-300 hover:border-[#D4AF37]/50 hover:text-white';
                            if (isChosen) {
                              optClass = 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37] font-bold shadow-sm';
                            }
                            if (testSubmitted) {
                              if (opt === q.answer) {
                                optClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                              } else if (isChosen && opt !== q.answer) {
                                optClass = 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold';
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={testSubmitted}
                                onClick={() => {
                                  setTestAnswers(prev => ({ ...prev, [q.id]: opt }));
                                }}
                                className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${optClass}`}
                              >
                                <span>{opt}</span>
                                {isChosen && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shrink-0 ml-2" />}
                              </button>
                            );
                          })}
                        </div>

                        {testSubmitted && q.explanation && (
                          <div className="mt-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] text-slate-300 leading-relaxed">
                            <strong className="text-slate-100">Tactical Explanation:</strong> {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Submit Test Button */}
                {!testSubmitted && (
                  <div className="pt-2">
                    <button
                      type="button"
                      disabled={Object.keys(testAnswers).length < currentTestQuestions.length}
                      onClick={() => {
                        let score = 0;
                        const failed = [];
                        currentTestQuestions.forEach(q => {
                          if (testAnswers[q.id] === q.answer) {
                            score++;
                          } else {
                            failed.push(q);
                          }
                        });
                        setTestScore(score);
                        setTestSubmitted(true);

                        if (score >= 4) {
                          updateProgress(selectedModule?.id, 'test_pass', 100, 100, selectedModule?.pointsValue || 20);
                          setShowCelebration(true);
                          setTimeout(() => setShowCelebration(false), 3500);
                          setRemedialBriefing(null);
                        } else {
                          // Compile precision remedial briefing from failed topics
                          const remedial = generateRemedialNotes(failed, selectedModule);
                          setRemedialBriefing(remedial);
                        }
                      }}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-400 hover:from-amber-400 hover:to-amber-300 text-[#050811] font-black uppercase tracking-widest text-xs shadow-xl shadow-[#D4AF37]/20 hover:scale-[1.01] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {Object.keys(testAnswers).length < currentTestQuestions.length
                        ? `Answer All 5 Questions (${Object.keys(testAnswers).length}/5 Complete)`
                        : isAdaptiveRetest
                          ? 'Submit Adaptive Retest for Qualification'
                          : 'Submit Level Assessment for Verification'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ═══ STAGE 5: REMEDIAL PRECISION DOSSIER (TRIGGERED ON TEST FAILURE) ═══ */}
            {activeTab === 'remedial' && remedialBriefing && (
              <div className="space-y-6 animate-fade-in">
                {/* Executive Remedial Directive Header */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-950/40 via-[#0A0E1A] to-[#050811] border border-rose-500/30 shadow-2xl relative overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40">
                          Tactical Remediation Briefing
                        </span>
                        <span className="text-xs text-slate-400 font-bold">
                          Compiled at {remedialBriefing.generatedTimestamp}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-slate-100 flex items-center gap-2 flex-wrap">
                        <span>Remedial Study Dossier:</span>
                        <span className="text-[#D4AF37]">{remedialBriefing.moduleTitle}</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                        {remedialBriefing.executiveDirective}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={handleStartAdaptiveRetest}
                        className="py-3 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black uppercase tracking-widest text-xs shadow-xl shadow-amber-400/20 transition-all flex items-center gap-2 group"
                      >
                        <Target className="w-4 h-4 text-black group-hover:scale-125 transition-transform" />
                        <span>Launch Adaptive Retest</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Detailed Topic-by-Topic Remediation Cards */}
                <div className="space-y-6">
                  {remedialBriefing.topics.map((topic, tIdx) => (
                    <div
                      key={topic.topicKey || tIdx}
                      className="p-6 rounded-3xl bg-[#0A0E1A] border border-white/10 hover:border-[#D4AF37]/40 transition-all shadow-xl space-y-5"
                    >
                      {/* Topic Header & Missed Question */}
                      <div className="border-b border-white/10 pb-4">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                            Weak Area #{tIdx + 1}: {topic.topicTitle}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400">
                            Missed on Test
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-100 leading-snug">
                          Question: "{topic.missedQuestion}"
                        </h4>
                        <div className="mt-2 text-xs flex items-center gap-2 text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span><strong>Official Authorized Answer:</strong> {topic.correctAnswer}</span>
                        </div>
                      </div>

                      {/* Official Armed Forces Doctrine Breakdown */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#D4AF37]">
                          <BookOpen className="w-4 h-4" />
                          <span>Authoritative NCC Military Doctrine</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-black/40 border border-white/5 text-xs leading-relaxed text-slate-300 font-normal">
                          {topic.doctrine}
                        </div>
                      </div>

                      {/* Key Specifications & Measurements Grid */}
                      {topic.keySpecs?.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-400">
                            <Target className="w-4 h-4" />
                            <span>Critical Military Specifications & Exact Rules</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {topic.keySpecs.map((spec, sIdx) => (
                              <div
                                key={sIdx}
                                className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-[11px] font-semibold text-emerald-300 flex items-start gap-2"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                                <span>{spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Common Pitfalls & Memory Mnemonic Matrix */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {topic.commonPitfalls && (
                          <div className="p-3.5 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-1">
                            <div className="text-[10px] font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                              <X className="w-3 h-3" />
                              <span>Common Pitfall & Why Cadets Fail</span>
                            </div>
                            <p className="text-[11px] text-rose-300/80 leading-relaxed">
                              {topic.commonPitfalls}
                            </p>
                          </div>
                        )}

                        {topic.memoryRule && (
                          <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-1">
                            <div className="text-[10px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                              <Sparkles className="w-3 h-3" />
                              <span>Cadet Memory Matrix / Mnemonic</span>
                            </div>
                            <p className="text-[11px] text-amber-300/90 font-bold leading-relaxed">
                              {topic.memoryRule}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Sticky CTA */}
                <div className="p-6 rounded-3xl bg-[#0A0E1A] border border-amber-400/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
                  <div>
                    <h4 className="text-sm font-black text-slate-100 uppercase tracking-wider">
                      Mastered All {remedialBriefing.topics.length} Weak Concepts?
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      The Adaptive Retest will test these specific topics with prioritized challenge questions. Pass with ≥ 75% to certify!
                    </p>
                  </div>
                  <button
                    onClick={handleStartAdaptiveRetest}
                    className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black uppercase tracking-widest text-xs shadow-xl shadow-amber-400/20 transition-all flex items-center justify-center gap-2 group shrink-0"
                  >
                    <Target className="w-4 h-4 text-black group-hover:scale-125 transition-transform" />
                    <span>Proceed to Adaptive Retest</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* ─── RIGHT DRAWER: AI STUDY MENTOR (LensChat) ─── */}
        {isChatOpen && (
          <div className="w-80 lg:w-96 border-l border-white/10 bg-[#0A0E1A]/95 backdrop-blur-xl flex flex-col shrink-0 z-20">
            <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-200">AI Study Mentor</span>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <LensChat 
                documentContext={selectedModule?.markdownContent || selectedModule?.title} 
                onClose={() => setIsChatOpen(false)} 
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DocumentStudy;
