import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SubscriptionProvider, useSubscription } from './contexts/SubscriptionContext';
import { LearnLoopProvider, useLearnLoop } from './contexts/LearnLoopContext';
import { PerformanceProvider } from './contexts/PerformanceContext';
import { PodcastProvider, usePodcast } from './contexts/PodcastContext';
import { ChatHistoryProvider, useChatHistory } from './contexts/ChatHistoryContext';
import SplashScreen from './components/SplashScreen';
import Sidebar from './components/Sidebar';
import ChatHistorySidebar from './components/ChatHistorySidebar';
import DoubtSolver from './components/DoubtSolver';
import DocumentStudy from './components/DocumentStudy';
import PodcastGenerator from './components/PodcastGenerator';
import QuizAssessment from './components/QuizAssessment';

import Login from './components/Login';
import Signup from './components/Signup';
import Settings from './components/Settings';
import { ChevronLeft, Bot, GraduationCap, FileText, Menu, LogIn, FilePlus, Mic, Sparkles, ClipboardList, Settings as SettingsIcon, RefreshCw, Video, Eye, Trophy, Swords, Youtube, Play, Pause, X, Radio, Search, Home, BookOpen, ArrowRight, Shield, Compass, Target, Users, Award, Download } from './components/Icons';

import { useRetryableFetch } from './utils/api';
import SamplePaperGenerator from './components/SamplePaperGenerator';
import LoopManager from './components/LearnLoop/LoopManager';
import LandingPageV2 from './components/LandingPageV2';
import NeuralArena from './components/NeuralArena';
import ErrorBoundary from './components/ErrorBoundary';
import OnboardingGuide from './components/OnboardingGuide';
import UniversalSearch from './components/UniversalSearch';
import ThemeEffects from './components/ThemeEffects';
import { AssistantProvider } from './contexts/AssistantContext';
import { UserPreferencesProvider } from './contexts/UserPreferencesContext';
import CadetHandbook from './components/CadetHandbook';
import ExamPrepHub from './components/ExamPrepHub';
import GrievancePortal from './components/GrievancePortal';
import COLayout from './components/COLayout';
import CadetDashboard from './components/CadetDashboard';
import Quartermaster from './components/Quartermaster';
import Leaderboard from './components/Leaderboard';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';
import CookiePolicy from './components/CookiePolicy';
import ComingSoon from './components/ComingSoon';
import { isRouteEnabled, featureLabelFor } from './config/features';
import { CurriculumProvider } from './contexts/CurriculumContext';
import { ContentLibrary } from './components/ContentLibrary/ContentLibrary';
import TacticalTheater from './components/TacticalTheater';

const CustomCursor = () => {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const dotRef = React.useRef(null);
    const circleRef = React.useRef(null);

    useEffect(() => {
        let mouseX = 0;
        let mouseY = 0;
        let circleX = 0;
        let circleY = 0;
        let requestRef;
        let hasMoved = false;

        const animate = () => {
            const lerpFactor = 0.15;
            circleX += (mouseX - circleX) * lerpFactor;
            circleY += (mouseY - circleY) * lerpFactor;

            if (dotRef.current) {
                dotRef.current.style.left = `${mouseX}px`;
                dotRef.current.style.top = `${mouseY}px`;
            }
            if (circleRef.current) {
                circleRef.current.style.left = `${circleX}px`;
                circleRef.current.style.top = `${circleY}px`;
            }
            requestRef = requestAnimationFrame(animate);
        };

        requestRef = requestAnimationFrame(animate);

        const moveCursor = (e) => {
            if (!hasMoved) {
                hasMoved = true;
                setIsVisible(true);
                // Snap immediately on first move to prevent flying from top-left
                circleX = e.clientX;
                circleY = e.clientY;
            }
            mouseX = e.clientX;
            mouseY = e.clientY;
        };
        const handleMouseOver = (e) => {
            if (e.target.closest('button, a, input, select, textarea, [role="button"], .interactive')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
            cancelAnimationFrame(requestRef);
        };
    }, []);

    return (
        <div style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.3s ease' }}>
            <div ref={dotRef} className="cursor-dot" style={{ opacity: isHovering ? 0 : 1 }} />
            <div ref={circleRef} className="cursor-circle" style={{ transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`, borderColor: isHovering ? 'var(--theme-secondary)' : 'var(--theme-primary)' }} />
        </div>
    );
};

const AppContent = () => {
    const { isDark } = useTheme();
    const { currentUser, logout, userRole, isRoleSet } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(true);
    const { retryableFetch } = useRetryableFetch();
    const { activeLoop } = useLearnLoop();
    const { setActiveChatId } = useChatHistory();
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const podcast = usePodcast();

    // â•â•â• FLOW STATE â•â•â•
    // Use role-specific localStorage keys so CO and cadet sessions don't overwrite each other
    const getViewKey = (role) => role === 'co' ? 'co_currentView' : 'cadet_currentView';
    // Show splash on first visit, skip if already visited this session
    const [phase, setPhase] = useState(() => {
        // If we have a user already (browser refresh mid-session) skip splash
        // Otherwise show splash every fresh load
        return 'splash';
    });
    const [currentView, setCurrentView] = useState(() => {
        try {
            const saved = localStorage.getItem('cadet_currentView');
            const validViews = [
                'cadet-dashboard', 'document-study', 'podcast-generator',
                'tactical-theater', 'quiz-assessment', 'doubt-solver',
                'content-library', 'cadet-handbook', 'exam-prep',
                'grievance-portal', 'quartermaster', 'leaderboard', 'settings'
            ];
            return (saved && validViews.includes(saved)) ? saved : 'cadet-dashboard';
        } catch {
            return 'cadet-dashboard';
        }
    });
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [landingLegal, setLandingLegal] = useState(null);
    const [hasVisited, setHasVisited] = useState(() => localStorage.getItem('hasVisited') === 'true');
    const [assessmentContext, setAssessmentContext] = useState(null);

    // Persist cadet's view under its own key
    React.useEffect(() => {
        if (userRole !== 'co') {
            localStorage.setItem('cadet_currentView', currentView);
        }
    }, [currentView, userRole]);

    // Emergency watchdog: If splash hangs beyond 6.5s, proceed normally
    useEffect(() => {
        if (phase === 'splash') {
            const watchdog = setTimeout(() => {
                if (currentUser) {
                    setPhase('app');
                } else {
                    setPhase('landing');
                }
            }, 6500);
            return () => clearTimeout(watchdog);
        }
    }, [phase, currentUser]);

    const handleSplashComplete = () => {
        // After splash: if logged in go to app, otherwise show Landing Page
        if (currentUser) {
            setPhase('app');
        } else {
            setPhase('landing');
        }
        if (localStorage.getItem('showOnboarding') === 'true') {
            setShowOnboarding(true);
        }
    };

    // Landing page "Get Started" clicked -> go straight to main dashboard
    const handleGetStarted = () => {
        localStorage.setItem('hasVisited', 'true');
        setHasVisited(true);
        setPhase('app');
        setCurrentView('cadet-dashboard');
    };

    // Second splash completes (after landing)
    const handleSecondSplashComplete = () => {
        setPhase('login');
    };

    // After successful auth, currentUser changes
    useEffect(() => {
        if (currentUser && isRoleSet === true) {
            if (phase === 'login' || phase === 'signup' || phase === 'splash') {
                setPhase('app');
                // On explicit login/signup, restore the correct saved view per role
                if (phase === 'login' || phase === 'signup') {
                    const role = userRole;
                    if (role === 'co') {
                        // CO layout manages its own view internally
                    } else {
                        // Restore cadet's last view, or default to dashboard
                        const savedView = localStorage.getItem('cadet_currentView') || 'cadet-dashboard';
                        setCurrentView(savedView);
                    }
                }
                if (localStorage.getItem('showOnboarding') === 'true') {
                    setShowOnboarding(true);
                }
            }
        }
    }, [currentUser, phase, isRoleSet, userRole]);

    // Explicit sign out returns user to landing page, not login
    const handleLogout = async () => {
        await logout();
        // Clear all session keys so landing page shows fresh
        localStorage.removeItem('hasVisited');
        localStorage.removeItem('userRole');
        localStorage.removeItem('cadet_currentView');
        localStorage.removeItem('co_currentView');
        setCurrentView('cadet-dashboard');
        setPhase('landing');
    };

    const handleOnboardingComplete = () => {
        setShowOnboarding(false);
        localStorage.removeItem('showOnboarding');
    };

    const renderContent = () => {
        // Unfinished modules render an honest holding page, never a broken screen
        if (!isRouteEnabled(currentView)) {
            return (
                <ComingSoon
                    feature={featureLabelFor(currentView)}
                    onBack={() => setCurrentView('cadet-dashboard')}
                />
            );
        }

        switch (currentView) {
            case 'settings': return <Settings onNavigate={setCurrentView} />;
            case 'learn-loop': return <LoopManager />;
            case 'doubt-solver': return <DoubtSolver onNavigate={setCurrentView} retryableFetch={retryableFetch} />;
            case 'document-study': return <DocumentStudy retryableFetch={retryableFetch} onNavigate={setCurrentView} assessmentContext={assessmentContext} setAssessmentContext={setAssessmentContext} />;
            case 'podcast-generator': return <PodcastGenerator onNavigate={setCurrentView} retryableFetch={retryableFetch} />;
            case 'tactical-theater': return <TacticalTheater onNavigate={setCurrentView} />;
            case 'quiz-assessment': return <QuizAssessment retryableFetch={retryableFetch} onNavigate={setCurrentView} assessmentContext={assessmentContext} setAssessmentContext={setAssessmentContext} />;
            case 'sample-paper': return <SamplePaperGenerator retryableFetch={retryableFetch} />;
            case 'neural-arena': return <NeuralArena onNavigate={setCurrentView} setIsCollapsed={setIsCollapsed} />;
            case 'content-library': return <ContentLibrary onNavigate={setCurrentView} />;
            case 'cadet-handbook': return <CadetHandbook />;
            case 'cadet-dashboard': return <CadetDashboard onNavigate={setCurrentView} />;
            case 'exam-prep': return <ExamPrepHub onNavigate={setCurrentView} />;
            case 'grievance-portal': return <GrievancePortal />;
            case 'quartermaster': return <Quartermaster />;
            case 'leaderboard': return <Leaderboard />;
            case 'privacy-policy': return <PrivacyPolicy />;
            case 'terms-conditions': return <TermsAndConditions />;
            case 'cookie-policy': return <CookiePolicy />;
            default: return <CadetDashboard onNavigate={setCurrentView} />;
        }
    };

    const getHeaderTitle = () => {
        const titles = {
            'settings': 'Settings',
            'learn-loop': 'Mastery Lifecycle',
            'doubt-solver': 'Neural Query',
            'document-study': 'Samvada Lens',
            'podcast-generator': 'Audio Studio',
            'tactical-theater': 'Tactical Video Theater',
            'quiz-assessment': 'Precision Testing',
            'sample-paper': 'Dynamic Paper Gen',
            'neural-arena': 'Cognitive Colosseum',
            'content-library': 'NCC Content Library',
            'cadet-handbook': 'Cadet Handbook',
            'cadet-dashboard': 'Dashboard',
            'exam-prep': 'Command Center',
            'grievance-portal': 'Samvada Shield',
            'quartermaster': 'Quartermaster Store',
            'leaderboard': 'Battalion Leaderboard',
            'privacy-policy': 'Privacy Policy',
            'terms-conditions': 'Terms & Conditions',
            'cookie-policy': 'Cookie & Storage Policy',
        };
        return titles[currentView] || 'Samvada';
    };

    const getHeaderIcon = () => {
        const iconMap = {
            'settings': <SettingsIcon className="w-5 h-5 text-theme-muted" />,
            'learn-loop': <RefreshCw className="w-5 h-5 text-gold" />,
            'doubt-solver': <Bot className="w-5 h-5 text-gold" />,
            'document-study': <Eye className="w-5 h-5 text-gold" />,
            'podcast-generator': <Mic className="w-5 h-5 text-gold" />,
            'tactical-theater': <Video className="w-5 h-5 text-gold" />,
            'quiz-assessment': <ClipboardList className="w-5 h-5 text-gold" />,
            'sample-paper': <FileText className="w-5 h-5 text-gold-light" />,
            'neural-arena': <Swords className="w-5 h-5 text-gold" />,
            'content-library': <BookOpen className="w-5 h-5 text-gold" />,
            'cadet-handbook': <FileText className="w-5 h-5 text-gold" />,
            'cadet-dashboard': <Home className="w-5 h-5 text-gold" />,
            'exam-prep': <Trophy className="w-5 h-5 text-gold" />,
            'grievance-portal': <Sparkles className="w-5 h-5 text-gold" />,
            'quartermaster': <FilePlus className="w-5 h-5 text-gold" />,
        };
        return iconMap[currentView] || <Sparkles className="w-5 h-5 text-gold" />;
    };

    // ═══ RENDER PHASES ═══
    const renderPhase = () => {
        // Initial splash
        if (phase === 'splash') {
            return <SplashScreen onComplete={handleSplashComplete} />;
        }

        // Landing page (new users) — legal documents open without an account
        if (phase === 'landing') {
            if (landingLegal) {
                const LegalDoc = landingLegal === 'terms-conditions'
                    ? TermsAndConditions
                    : landingLegal === 'cookie-policy'
                        ? CookiePolicy
                        : PrivacyPolicy;

                return (
                    <div className="h-[100dvh] flex flex-col bg-theme-bg">
                        <div className="px-4 md:px-8 pt-4 pb-2">
                            <button
                                onClick={() => setLandingLegal(null)}
                                className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-theme-border text-[10px] font-semibold uppercase tracking-[0.2em] text-theme-muted hover:text-theme-primary hover:border-theme-primary/40 transition-colors"
                            >
                                <ChevronLeft className="w-3.5 h-3.5" /> Back to Samvada
                            </button>
                        </div>
                        <LegalDoc />
                    </div>
                );
            }
            return <LandingPageV2 onGetStarted={handleGetStarted} onNavigate={setLandingLegal} />;
        }

        // Second splash (after landing → before login)
        if (phase === 'splash-to-login') {
            return <SplashScreen onComplete={handleSecondSplashComplete} />;
        }

        // Login
        if (phase === 'login') {
            return (
                <Login
                    onSwitchToSignup={() => setPhase('signup')}
                    onEnterAsGuest={() => {
                        setPhase('app');
                        setCurrentView('cadet-dashboard');
                    }}
                />
            );
        }

        // Signup
        if (phase === 'signup') {
            return <Signup onSwitchToLogin={() => setPhase('login')} />;
        }

        // ═══ MAIN APP ═══
        // Guard: CO layout ONLY for authenticated users whose Firestore role is 'co'
        // Never trust localStorage alone — always require a live currentUser session
        if (userRole === 'co' && currentUser) {
            return <COLayout />;
        }

        const isImmersiveView = ['document-study', 'quiz-assessment', 'neural-arena'].includes(currentView);

        return (
            <div className="flex w-full h-[100dvh] font-sans overflow-hidden bg-theme-bg text-theme-text transition-colors duration-500 relative">
                <ThemeEffects />

                {showOnboarding && <OnboardingGuide onComplete={handleOnboardingComplete} />}
                <UniversalSearch onNavigate={setCurrentView} />

                {!isImmersiveView && (
                    <Sidebar
                        currentView={currentView}
                        setCurrentView={setCurrentView}
                        isSidebarOpen={isSidebarOpen}
                        setIsSidebarOpen={setIsSidebarOpen}
                        isCollapsed={isCollapsed}
                        setIsCollapsed={setIsCollapsed}
                        user={currentUser}
                        onLogin={() => setPhase('login')}
                        onLogout={handleLogout}
                    />
                )}

                <div className={`
                    flex-1 flex flex-col min-h-0 relative z-10 transition-all duration-500
                    ${!isImmersiveView ? 'md:my-[2vh] md:mr-[2vh] md:h-[96vh] md:rounded-[32px] border border-theme-border/45 ring-1 ring-theme-text/5' : ''} 
                    overflow-hidden bg-gradient-to-b from-theme-surface/95 via-theme-surface/80 to-theme-bg/70 backdrop-blur-xl shadow-depth-xl
                `}>
                    <ChatHistorySidebar
                        isOpen={isHistoryOpen}
                        onClose={() => setIsHistoryOpen(false)}
                        onSelectChat={(feature, id) => {
                            setCurrentView(feature);
                            setActiveChatId(id);
                            setIsHistoryOpen(false);
                        }}
                    />
                    {/* Desktop page header — separates the chrome from the page body */}
                    {!isImmersiveView && (
                        <header className="hidden md:flex items-stretch justify-between gap-4 h-[76px] shrink-0 bg-theme-surface relative z-20 border-b border-theme-border">
                            {/* Brass underline — the header's signature edge */}
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-theme-primary/70 via-theme-primary/20 to-transparent" />

                            <div className="flex items-center gap-4 px-6 lg:px-9 min-w-0">
                                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-theme-primary/10 border border-theme-primary/25 flex-shrink-0">
                                    {getHeaderIcon()}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[9px] font-mono uppercase tracking-[0.24em] text-theme-muted/70 leading-none mb-1.5">
                                        Samvada · Command Centre
                                    </p>
                                    <h2 className="font-serif text-[22px] leading-none text-theme-text truncate">
                                        {getHeaderTitle()}
                                    </h2>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 pr-6 lg:pr-9">
                                <button
                                    type="button"
                                    onClick={() => window.dispatchEvent(new CustomEvent('open-universal-search'))}
                                    className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-theme-border text-theme-muted hover:text-theme-text hover:border-theme-primary/40 hover:bg-theme-text/5 transition-colors"
                                    aria-label="Search"
                                >
                                    <Search className="w-4 h-4" />
                                    <span className="hidden lg:inline text-[10px] font-mono uppercase tracking-[0.16em]">Search</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsHistoryOpen(true)}
                                    className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-theme-border text-theme-muted hover:text-theme-text hover:border-theme-primary/40 hover:bg-theme-text/5 transition-colors"
                                    aria-label="Chat history"
                                >
                                    <ClipboardList className="w-4 h-4" />
                                    <span className="hidden lg:inline text-[10px] font-mono uppercase tracking-[0.16em]">History</span>
                                </button>
                            </div>
                        </header>
                    )}

                    {/* Mobile Header */}
                    {!isImmersiveView && (
                        <header className="md:hidden px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] flex items-center gap-1 z-30 sticky top-0 bg-theme-bg/95 backdrop-blur-xl border-b border-theme-border shadow-sm">
                            <button
                                type="button"
                                onClick={() => setIsSidebarOpen(true)}
                                aria-label="Open menu"
                                className="w-10 h-10 flex items-center justify-center rounded-lg text-theme-muted active:bg-theme-text/10 transition-colors flex-shrink-0"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                            <h1 className="font-serif italic font-light flex items-center text-theme-text flex-1 min-w-0 overflow-hidden px-1">
                                <div className="flex-shrink-0 mr-2">{getHeaderIcon()}</div>
                                <span className="truncate">{getHeaderTitle()}</span>
                            </h1>
                            <button
                                type="button"
                                onClick={() => window.dispatchEvent(new CustomEvent('open-universal-search'))}
                                aria-label="Search"
                                className="w-10 h-10 flex items-center justify-center rounded-lg text-theme-primary opacity-85 active:bg-theme-text/10 transition-colors flex-shrink-0"
                            >
                                <Search className="w-5 h-5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsHistoryOpen(true)}
                                aria-label="Chat history"
                                className="w-10 h-10 flex items-center justify-center rounded-lg text-theme-primary opacity-85 active:bg-theme-text/10 transition-colors flex-shrink-0"
                            >
                                <ClipboardList className="w-5 h-5" />
                            </button>
                        </header>
                    )}

                    <main className="flex-1 flex flex-col relative min-h-0 overflow-hidden">
                        <div key={currentView} className="flex-1 flex flex-col animate-page-enter relative min-h-0">
                            {renderContent()}
                        </div>
                    </main>

                    {/* Desktop page footer — closes the page the header opened */}
                    {!isImmersiveView && (
                        <footer className="flex items-center justify-between gap-3 min-h-[44px] md:h-[52px] px-4 md:px-6 lg:px-9 pb-[env(safe-area-inset-bottom)] md:pb-0 shrink-0 border-t border-theme-border bg-theme-bg/80 relative z-20">
                            <div className="flex items-center gap-2 md:gap-3 min-w-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-theme-primary shadow-[0_0_10px_rgba(var(--theme-primary),0.8)] flex-shrink-0" />
                                <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.14em] md:tracking-[0.2em] text-theme-muted truncate">
                                    Samvada<span className="hidden sm:inline"> · Unity and Discipline</span>
                                </span>
                                <span className="hidden lg:inline text-[10px] font-mono uppercase tracking-[0.16em] text-theme-muted/45 pl-3 border-l border-theme-border">
                                    v1.0 · NCC
                                </span>
                            </div>
                            <div className="flex items-center gap-3 md:gap-6 flex-shrink-0">
                                <button type="button" onClick={() => setCurrentView('privacy-policy')} className="py-3 -my-3 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.12em] md:tracking-[0.16em] text-theme-muted hover:text-theme-primary hover:underline underline-offset-4 transition-colors">Privacy</button>
                                <button type="button" onClick={() => setCurrentView('terms-conditions')} className="py-3 -my-3 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.12em] md:tracking-[0.16em] text-theme-muted hover:text-theme-primary hover:underline underline-offset-4 transition-colors">Terms</button>
                                <button type="button" onClick={() => setCurrentView('cookie-policy')} className="py-3 -my-3 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.12em] md:tracking-[0.16em] text-theme-muted hover:text-theme-primary hover:underline underline-offset-4 transition-colors">Cookies</button>
                            </div>
                        </footer>
                    )}
                </div>

                {/* ═══ Floating Podcast Mini-Player ═══ */}
                {podcast.hasPodcast && currentView !== 'podcast-generator' && (
                    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-lg animate-slide-up">
                        <div className="bg-theme-surface/95 backdrop-blur-2xl border border-theme-border rounded-2xl shadow-2xl shadow-black/30 px-4 py-3 flex items-center gap-3">
                            <div className={`p-2 rounded-xl ${podcast.isPlaying ? 'bg-theme-primary/20' : 'bg-theme-bg'}`}>
                                <Radio className={`w-4 h-4 ${podcast.isPlaying ? 'text-theme-primary animate-pulse' : 'text-theme-muted'}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-theme-text truncate">{podcast.topicName || 'Podcast'}</p>
                                <p className="text-[10px] text-theme-muted truncate">
                                    {podcast.isLoadingAudio ? (podcast.ttsProgress || 'Loading voice...') :
                                        podcast.isPlaying ? `Playing ${podcast.currentLineIndex + 1}/${podcast.podcastScript.length}` :
                                            podcast.isFinished ? 'Finished' : 'Paused'}
                                </p>
                            </div>
                            <button
                                onClick={() => podcast.togglePlay()}
                                className={`p-2.5 rounded-xl transition-all duration-200 ${podcast.isPlaying ? 'bg-theme-primary text-theme-bg' : 'bg-theme-primary/10 text-theme-primary hover:bg-theme-primary/20'}`}
                            >
                                {podcast.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            </button>
                            <button
                                onClick={() => setCurrentView('podcast-generator')}
                                className="p-2 rounded-xl text-theme-muted hover:text-theme-primary hover:bg-theme-bg transition-colors text-[10px] font-bold uppercase"
                            >
                                Open
                            </button>
                            <button
                                onClick={() => podcast.closePodcast()}
                                className="p-2 rounded-xl text-theme-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                )}

            </div>
        );
    };

    return (
        <>
            <CustomCursor />
            {renderPhase()}
        </>
    );
};

const AuthGate = () => {
    return (
        <ErrorBoundary>
            <AppContent />
        </ErrorBoundary>
    );
};

const App = () => {
    return (
        <ThemeProvider>
            <AuthProvider>
                <SubscriptionProvider>
                    <PerformanceProvider>
                        <LearnLoopProvider>
                            <PodcastProvider>
                                <CurriculumProvider>
                                    <ChatHistoryProvider>
                                        <AssistantProvider>
                                            <UserPreferencesProvider>
                                                <AuthGate />
                                            </UserPreferencesProvider>
                                        </AssistantProvider>
                                    </ChatHistoryProvider>
                                </CurriculumProvider>
                            </PodcastProvider>
                        </LearnLoopProvider>
                    </PerformanceProvider>
                </SubscriptionProvider>
            </AuthProvider>
        </ThemeProvider>
    );
};

export default App;
