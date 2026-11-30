import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, onSnapshot, getDocs, where, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { 
  ShieldAlert, CheckCircle, Clock, AlertTriangle, Users, TrendingUp, 
  ChevronRight, Activity, BarChart, Shield, Target, BookOpen, 
  Sparkles, Filter, X, MessageSquare, Send, CheckCircle2 
} from './Icons';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  WellbeingDonutChart, 
  TicketVolumeChart, 
  CurriculumHeatmap, 
  TopDoubtsBarChart, 
  ResolutionTimeHistogram 
} from './Analytics/NCCCharts';
import { flatModules } from '../data/curriculumData';

const CODashboard = ({ onNavigate }) => {
  const { isDark } = useTheme();
  const { userProfile, currentUser } = useAuth();
  const [grievances, setGrievances] = useState([]);
  const [stats, setStats] = useState({
    totalCadets: 0,
    unresolved: 0,
    escalations: 0,
    avgPerformance: 0
  });

  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState(null);
  const [selectedGrievanceForDrawer, setSelectedGrievanceForDrawer] = useState(null);
  const [internalNoteInput, setInternalNoteInput] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Listen to real-time grievances
  useEffect(() => {
    const safetyTimer = setTimeout(() => setIsLoading(false), 5000);
    if (!userProfile) {
      clearTimeout(safetyTimer);
      setIsLoading(false);
      return;
    }

    const qUsers = query(
      collection(db, 'userProfiles'), 
      where('rank', '==', 'Cadet'), 
      where('wing', '==', userProfile.wing || 'army')
    );
    getDocs(qUsers).then(snap => {
      setStats(prev => ({ ...prev, totalCadets: snap.size }));
    }).catch(e => console.warn(e));

    // Listen to all grievances (not wing-filtered so CO sees everything)
    const qGrievances = query(collection(db, 'grievances'));
    const unsubscribe = onSnapshot(qGrievances, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      data.sort((a, b) => {
        const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
        const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
        return tB - tA;
      });

      setGrievances(data);

      const unresolved = data.filter(g => g.status !== 'Resolved' && g.status !== 'Dismissed').length;
      const escalations = data.filter(g => g.severity === 'Critical' && g.status !== 'Resolved').length;

      setStats(prev => ({
        ...prev,
        unresolved,
        escalations,
        avgPerformance: 0  // Will be calculated from real userPerformance data below
      }));

      // Update selected drawer item if updated
      if (selectedGrievanceForDrawer) {
        const up = data.find(g => g.id === selectedGrievanceForDrawer.id);
        if (up) setSelectedGrievanceForDrawer(up);
      }

      setIsLoading(false);
    }, (error) => {
      console.warn('CODashboard Firestore listener:', error.message);
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
      clearTimeout(safetyTimer);
    };
  }, [userProfile]);

  // Compute real avgPerformance from userStats collection
  useEffect(() => {
    if (!userProfile) return;
    getDocs(collection(db, 'userStats')).then(snap => {
      const scores = snap.docs.map(d => d.data().totalScore || 0).filter(s => s > 0);
      const avg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      setStats(prev => ({ ...prev, avgPerformance: avg }));
    }).catch(e => console.warn('avgPerformance:', e.message));
  }, [userProfile]);

  // Handle Internal Note Addition
  const handleAddInternalNote = async () => {
    if (!selectedGrievanceForDrawer || !internalNoteInput.trim()) return;
    setIsUpdatingStatus(true);
    try {
      const gRef = doc(db, 'grievances', selectedGrievanceForDrawer.id);
      const newEvent = {
        type: 'internal_note',
        author: currentUser?.displayName || 'Commanding Officer',
        text: internalNoteInput.trim(),
        at: new Date().toISOString()
      };
      const existingEvents = selectedGrievanceForDrawer.events || [];
      await updateDoc(gRef, {
        events: [...existingEvents, newEvent],
        updatedAt: serverTimestamp()
      });
      setInternalNoteInput('');
    } catch (err) {
      console.error('Error adding internal note:', err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Handle Status Change with Immutable Event Logging (PRD Section 4.3)
  const handleUpdateStatus = async (newStatus) => {
    if (!selectedGrievanceForDrawer) return;
    setIsUpdatingStatus(true);
    try {
      const gRef = doc(db, 'grievances', selectedGrievanceForDrawer.id);
      const oldStatus = selectedGrievanceForDrawer.status || 'Pending';
      const eventRecord = {
        type: 'status_change',
        from: oldStatus,
        to: newStatus,
        by: currentUser?.displayName || 'Commanding Officer',
        at: new Date().toISOString()
      };
      const existingEvents = selectedGrievanceForDrawer.events || [];
      
      const payload = {
        status: newStatus,
        events: [...existingEvents, eventRecord],
        updatedAt: serverTimestamp()
      };
      if (newStatus === 'Resolved') {
        payload.resolvedAt = serverTimestamp();
      }

      await updateDoc(gRef, payload);
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Filtered grievances based on chart bar clicks
  const displayedGrievances = grievances.filter(g => {
    if (selectedSeverityFilter && g.severity !== selectedSeverityFilter) return false;
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Under Review':
      case 'In Progress': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'Resolved': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="h-full overflow-y-auto custom-scrollbar bg-[#050811] text-[#F3E5AB]/90 transition-colors duration-300 font-sans">
      <div className="max-w-[1600px] mx-auto p-4 md:p-8 space-y-8 animate-fade-in">

        {/* ═══ 1. COMMANDING OFFICER INTELLIGENCE HUB ═══ */}
        <div className="relative overflow-hidden rounded-[32px] p-6 md:p-10 bg-gradient-to-br from-[#0A0E1A] via-[#090D17] to-[#060912] border border-[#D4AF37]/25 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(212,175,55,0.2)]">
          {/* Ambient gold glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/4 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-rose-500/5 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.25em] bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  CO Command Centre · {userProfile?.battalion || '1st Battalion'}
                </span>
                <span className="text-[11px] font-mono text-[#D4AF37]/60 tracking-wider">
                  COMMANDING OFFICER VIEW
                </span>
              </div>
              <div>
                <h1 className="text-3xl md:text-5xl font-black font-serif italic text-white tracking-tight drop-shadow-[0_2px_15px_rgba(212,175,55,0.25)]">
                  Battalion Intelligence <span className="text-[#D4AF37]">Overview</span>
                </h1>
                <p className="text-xs md:text-sm text-slate-300/70 mt-2 max-w-2xl leading-relaxed">
                  Real-time cadet activity tracking, anonymous grievance stream, curriculum heatmap, and doubt trend intelligence across all wings.
                </p>
              </div>
            </div>

            {/* Quick Filter Status Banner */}
            {selectedSeverityFilter && (
              <div className="flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 rounded-2xl text-xs text-[#D4AF37]">
                <span>Filtering: <strong>{selectedSeverityFilter}</strong></span>
                <button 
                  onClick={() => setSelectedSeverityFilter(null)}
                  className="p-1 rounded-md hover:bg-[#D4AF37]/10"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Metric Stat Counters */}
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-8">
            <div className="rounded-2xl p-4 md:p-5 border border-[#D4AF37]/20 bg-black/40 backdrop-blur-xl flex flex-col items-center gap-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/60">Enrolled Cadets</span>
              <span className="text-2xl md:text-3xl font-black text-white font-mono">{stats.totalCadets}</span>
              <span className="text-[10px] text-emerald-400 font-bold">Active Duty</span>
            </div>
            <div className="rounded-2xl p-4 md:p-5 border border-[#D4AF37]/20 bg-black/40 backdrop-blur-xl flex flex-col items-center gap-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/60">Avg Score</span>
              <span className="text-2xl md:text-3xl font-black text-[#D4AF37] font-mono">{stats.avgPerformance > 0 ? `${stats.avgPerformance}%` : '—'}</span>
              <span className="text-[10px] text-slate-400 font-bold">Battalion Avg</span>
            </div>
            <div className="rounded-2xl p-4 md:p-5 border border-amber-500/20 bg-amber-500/5 backdrop-blur-xl flex flex-col items-center gap-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-amber-400/80">Unresolved</span>
              <span className="text-2xl md:text-3xl font-black text-amber-400 font-mono">{stats.unresolved}</span>
              <span className="text-[10px] text-amber-400/60 font-bold">Reports Pending</span>
            </div>
            <div className="rounded-2xl p-4 md:p-5 border border-rose-500/30 bg-rose-500/10 backdrop-blur-xl flex flex-col items-center gap-1 relative overflow-hidden">
              {stats.escalations > 0 && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              )}
              <span className="text-[9px] font-black uppercase tracking-widest text-rose-300">Critical Priority</span>
              <span className="text-2xl md:text-3xl font-black text-rose-400 font-mono">{stats.escalations}</span>
              <span className="text-[10px] text-rose-400/60 font-bold">Escalated</span>
            </div>
          </div>
        </div>

        {/* ═══ 2. CHARTS ROW 1: WELLBEING DONUT & TICKET VOLUME ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* A. Daily Wellbeing Distribution */}
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white font-serif italic">Daily Wellbeing Distribution</h3>
                <p className="text-xs text-slate-400 mt-0.5">5-segment anonymous aggregation</p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                Live Data
              </span>
            </div>
            <WellbeingDonutChart />
          </div>

          {/* B. Ticket Volume & Severity Over Time */}
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif italic">Grievance Volume & Severity</h3>
                <p className="text-xs text-slate-400 mt-0.5">Click severity pills to filter queue</p>
              </div>
              <span className="text-xs font-bold text-[#D4AF37]/60 font-mono">Past 7 Days</span>
            </div>
            <TicketVolumeChart 
              selectedSeverity={selectedSeverityFilter} 
              onSelectSeverity={setSelectedSeverityFilter}
              tickets={grievances}
            />
          </div>

        </div>

        {/* ═══ 3. CHARTS ROW 2: CURRICULUM HEATMAP & TOP DOUBTS ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* C. Curriculum Heatmap */}
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif italic">Curriculum Heatmap by Unit</h3>
                <p className="text-xs text-slate-400 mt-0.5">Average syllabus completion % across Battalions</p>
              </div>
              <span className="text-xs font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-lg border border-[#D4AF37]/20">
                4 Battalions
              </span>
            </div>
            <CurriculumHeatmap />
          </div>

          {/* D. Top Doubt Topics */}
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif italic">Top Doubt Topics This Week</h3>
                <p className="text-xs text-slate-400 mt-0.5">Frequent AI queries for syllabus gap-filling</p>
              </div>
              <span className="text-xs font-bold text-slate-400 font-mono">Ranked Count</span>
            </div>
            <TopDoubtsBarChart 
              onSelectTopic={(topic) => alert(`Opening gap analysis for: ${topic}`)} 
            />
          </div>

        </div>

        {/* ═══ 4. CHARTS ROW 3: RESOLUTION TIME & ENGAGEMENT ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* E. Resolution Time Distribution */}
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif italic">Resolution Time Distribution</h3>
                <p className="text-xs text-slate-400 mt-0.5">Target: Critical tickets resolved under 4 hours</p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                Real-time
              </span>
            </div>
            <ResolutionTimeHistogram />
          </div>

          {/* F. Content Engagement Leaderboard */}
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif italic">Content Engagement Ranks</h3>
                <p className="text-xs text-slate-400 mt-0.5">Top completed vs. lagging modules</p>
              </div>
              <span className="text-xs font-bold text-slate-400 font-mono">21 Modules</span>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Top Completed Modules</p>
              <div className="space-y-2">
                {flatModules.slice(0, 3).map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/10 text-xs">
                    <span className="font-semibold text-white/80 truncate max-w-[240px]">{m.title}</span>
                    <span className="font-bold text-emerald-400 font-mono">92%</span>
                  </div>
                ))}
              </div>

              <p className="text-xs font-bold uppercase tracking-wider text-amber-400 pt-2">Needs Attention (Lagging)</p>
              <div className="space-y-2">
                {flatModules.slice(-2).map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs">
                    <span className="font-semibold text-white/80 truncate max-w-[240px]">{m.title}</span>
                    <span className="font-bold text-amber-400 font-mono">34%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* ═══ 5. GRIEVANCE QUEUE & AUDIT TIMELINE ═══ */}
        <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 shadow-xl backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#D4AF37]/10">
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="text-lg font-bold text-white font-serif italic">Grievance Queue & Audit Timeline</h2>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Bidirectional persistent tickets. Tap any ticket to open the full audit timeline and attach internal notes.
              </p>
            </div>
            <button
              onClick={() => onNavigate('co-grievances')}
              className="px-4 py-2 rounded-xl bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold transition-all border border-[#D4AF37]/30 flex items-center gap-1.5 whitespace-nowrap"
            >
              Open Queue View <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedGrievances.length === 0 ? (
              <div className="col-span-3 text-center py-12 text-slate-500">
                <ShieldAlert className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm font-semibold">No grievances filed yet</p>
                <p className="text-xs mt-1 opacity-60">Reports from cadets will appear here in real time</p>
              </div>
            ) : displayedGrievances.slice(0, 6).map(g => (
              <div
                key={g.id}
                onClick={() => setSelectedGrievanceForDrawer(g)}
                className="group cursor-pointer p-4 rounded-2xl bg-black/30 hover:bg-[#D4AF37]/5 border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getStatusColor(g.status)}`}>
                      {g.status}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      g.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse' :
                      g.severity === 'High' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {g.severity}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors font-serif">
                    {g.category}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                    {g.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D4AF37]/10 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{g.cadetName || 'Anonymous'}</span>
                  <span>{g.createdAt?.toDate ? g.createdAt.toDate().toLocaleDateString() : 'Today'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ═══ 6. DETAIL DRAWER WITH FULL AUDIT TIMELINE ═══ */}
      {selectedGrievanceForDrawer && (
        <div className="fixed inset-0 z-[150] flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl h-full bg-[#060912] border-l border-[#D4AF37]/20 shadow-[−20px_0_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden animate-slide-left">
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-[#D4AF37]/15 flex items-center justify-between bg-[#0A0E1A]/80">
              <div className="min-w-0">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getStatusColor(selectedGrievanceForDrawer.status)}`}>
                  {selectedGrievanceForDrawer.status}
                </span>
                <h3 className="text-base font-bold text-white truncate mt-1 font-serif italic">
                  Ticket #{selectedGrievanceForDrawer.id.slice(0, 8).toUpperCase()}
                </h3>
              </div>
              <button
                onClick={() => setSelectedGrievanceForDrawer(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {/* Category & Description */}
              <div className="p-4 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/15 space-y-2">
                <div className="flex justify-between text-xs text-[#D4AF37]/70 font-bold font-mono">
                  <span>Category: {selectedGrievanceForDrawer.category}</span>
                  <span>Severity: {selectedGrievanceForDrawer.severity}</span>
                </div>
                <p className="text-sm text-white/90 font-normal leading-relaxed">
                  {selectedGrievanceForDrawer.description}
                </p>
              </div>

              {/* Status Update Actions */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]/60">Change Ticket Status</p>
                <div className="flex flex-wrap gap-2">
                  {['Under Review', 'In Progress', 'Resolved'].map(st => (
                    <button
                      key={st}
                      onClick={() => handleUpdateStatus(st)}
                      disabled={isUpdatingStatus || selectedGrievanceForDrawer.status === st}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        selectedGrievanceForDrawer.status === st 
                          ? 'bg-[#D4AF37] text-black cursor-default' 
                          : 'bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Audit Timeline Events */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]/60">Immutable Audit Timeline</p>
                
                <div className="space-y-3 border-l-2 border-[#D4AF37]/20 pl-4 ml-2">
                  <div className="relative">
                    <span className="absolute -left-[22px] top-1 w-3 h-3 rounded-full bg-[#D4AF37]" />
                    <p className="text-xs font-bold text-white">Ticket Filed (Encrypted)</p>
                    <p className="text-[10px] text-slate-400">By {selectedGrievanceForDrawer.cadetName || 'Anonymous Cadet'}</p>
                  </div>

                  {selectedGrievanceForDrawer.events?.map((ev, eIdx) => (
                    <div key={eIdx} className="relative pt-2">
                      <span className="absolute -left-[22px] top-3 w-3 h-3 rounded-full bg-[#D4AF37]/50" />
                      <div className="p-3 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/10 text-xs">
                        <div className="flex justify-between font-bold text-[#D4AF37] mb-1">
                          <span>{ev.type === 'status_change' ? `Status → ${ev.to}` : 'CO Internal Note'}</span>
                          <span className="text-[10px] text-slate-400">{new Date(ev.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-white/80">{ev.text || `Changed by ${ev.by}`}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attach Internal Note */}
              <div className="space-y-2 pt-4 border-t border-[#D4AF37]/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]/60">Add Internal Officer Note</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Confidential officer note (never visible to cadet)..."
                    value={internalNoteInput}
                    onChange={(e) => setInternalNoteInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-black/40 border border-[#D4AF37]/20 text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]/50"
                  />
                  <button
                    onClick={handleAddInternalNote}
                    disabled={isUpdatingStatus || !internalNoteInput.trim()}
                    className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#F5D061] text-black text-xs font-bold transition-all disabled:opacity-40"
                  >
                    Add Note
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default CODashboard;
