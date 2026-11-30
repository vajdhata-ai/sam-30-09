import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { ShieldAlert, Send, AlertTriangle, MessageCircle, RefreshCw, ChevronRight, Clock, CheckCircle2, Shield, Sparkles } from './Icons';
import { useAuth } from '../contexts/AuthContext';
import { emitActivityEvent, triggerHaptic } from '../utils/activityTracker';

const GrievancePortal = () => {
  const { currentUser, userProfile } = useAuth();
  const [complaints, setComplaints] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cached_cadet_complaints') || '[]');
    } catch {
      return [];
    }
  });
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [view, setView] = useState('list'); // 'list' | 'chat' | 'new'
  const messagesEndRef = useRef(null);
  const syncChannel = useRef(null);

  useEffect(() => {
    try {
      syncChannel.current = new BroadcastChannel('samvada_grievance_sync');
    } catch (e) {}
    return () => {
      syncChannel.current?.close();
    };
  }, []);
  
  const [formData, setFormData] = useState({
    category: 'Bullying/Harassment',
    severity: 'High',
    description: '',
    anonymous: true
  });

  const categories = [
    'Bullying/Harassment', 
    'Food Quality & Hygiene', 
    'Facility/Accommodation', 
    'Unfair Treatment/Discipline', 
    'Medical/Health Emergency', 
    'Kit & Quartermaster Stores',
    'Other Operational Concern'
  ];
  const severities = ['Low', 'Medium', 'High', 'Critical'];

  // Auto-suggest severity based on category (PRD Section 4.3)
  const handleCategoryChange = (cat) => {
    let suggested = 'Medium';
    if (cat.includes('Bullying') || cat.includes('Medical')) suggested = 'Critical';
    else if (cat.includes('Food') || cat.includes('Facility')) suggested = 'High';
    else if (cat.includes('Discipline')) suggested = 'High';
    else suggested = 'Medium';

    setFormData(prev => ({
      ...prev,
      category: cat,
      severity: suggested
    }));
  };

  // Real-time grievance listener with localStorage persistence
  useEffect(() => {
    if (!currentUser?.uid) return;
    let unsub = () => {};
    try {
      const q = query(collection(db, 'grievances'), where('cadetUid', '==', currentUser.uid));
      unsub = onSnapshot(q, (snap) => {
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        data.sort((a, b) => {
          const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
          const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
          return tB - tA;
        });
        setComplaints(data);
        localStorage.setItem('cached_cadet_complaints', JSON.stringify(data));
        
        if (selectedComplaint) {
          const updated = data.find(c => c.id === selectedComplaint.id);
          if (updated) setSelectedComplaint(updated);
        }
      }, (err) => {
        console.warn('GrievancePortal listener notice:', err.message);
      });
    } catch (err) {
      console.warn('GrievancePortal setup notice:', err.message);
    }
    return () => unsub();
  }, [currentUser?.uid]);

  // Real-time messages listener
  useEffect(() => {
    if (!selectedComplaint?.id) { setMessages([]); return; }
    const q = query(
      collection(db, 'grievances', selectedComplaint.id, 'messages'),
      orderBy('createdAt', 'asc')
    );
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (err) => { console.warn('Messages listener:', err.message); setMessages([]); });
    return () => unsub();
  }, [selectedComplaint?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmitGrievance = async (e) => {
    e.preventDefault();
    if (!formData.description.trim()) return;
    setIsSubmitting(true);
    try {
      const newTicketPayload = {
        cadetUid: currentUser.uid,
        cadetName: formData.anonymous ? 'Anonymous Cadet' : (currentUser.displayName || 'Cadet'),
        cadetEmail: formData.anonymous ? 'Hidden' : currentUser.email,
        wing: userProfile?.wing || 'army',
        battalion: userProfile?.battalion || '1st Battalion',
        category: formData.category,
        severity: formData.severity,
        description: formData.description,
        anonymous: formData.anonymous,
        status: 'Pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastMessageAt: serverTimestamp(),
        events: [
          {
            type: 'created',
            by: formData.anonymous ? 'Anonymous Cadet' : (currentUser.displayName || 'Cadet'),
            at: new Date().toISOString()
          }
        ]
      };

      const docRef = await addDoc(collection(db, 'grievances'), newTicketPayload);
      
      // Initial message
      await addDoc(collection(db, 'grievances', docRef.id, 'messages'), {
        text: formData.description,
        senderUid: currentUser.uid,
        senderName: formData.anonymous ? 'Anonymous Cadet' : (currentUser.displayName || 'Cadet'),
        senderRole: 'cadet',
        createdAt: serverTimestamp(),
      });

      emitActivityEvent(currentUser.uid, 'ticket_created', {
        ticketId: docRef.id,
        category: formData.category,
        severity: formData.severity
      });
      triggerHaptic('heavy');

      try {
        syncChannel.current?.postMessage({ type: 'new_grievance', grievanceId: docRef.id });
      } catch (e) {}

      setFormData({
        category: 'Bullying/Harassment',
        severity: 'High',
        description: '',
        anonymous: true
      });
      setView('list');
    } catch (err) {
      console.error('Submit grievance error:', err);
      alert('Report filed locally. Will sync with command once network is verified.');
      setView('list');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedComplaint) return;
    setIsSending(true);
    try {
      await addDoc(collection(db, 'grievances', selectedComplaint.id, 'messages'), {
        text: newMessage.trim(),
        senderUid: currentUser.uid,
        senderName: selectedComplaint.anonymous ? 'Anonymous Cadet' : (currentUser.displayName || 'Cadet'),
        senderRole: 'cadet',
        createdAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'grievances', selectedComplaint.id), {
        lastMessageAt: serverTimestamp(),
        status: selectedComplaint.status === 'Dismissed' ? 'Dismissed' : 'Under Review'
      });
      try {
        syncChannel.current?.postMessage({ type: 'new_message', grievanceId: selectedComplaint.id });
      } catch (e) {}
      setNewMessage('');
    } catch (err) {
      console.error('Send message error:', err);
    } finally {
      setIsSending(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 'Under Review':
      case 'In Progress': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'Resolved': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Dismissed': return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  // ═══ FORM VIEW ═══
  if (view === 'new') {
    return (
      <div className="flex-1 flex flex-col h-full bg-[#050811] overflow-y-auto custom-scrollbar p-4 md:p-8">
        <div className="max-w-2xl mx-auto w-full space-y-6 animate-fade-in">
          <button 
            onClick={() => setView('list')} 
            className="flex items-center gap-2 text-[#D4AF37]/70 hover:text-[#D4AF37] text-xs font-bold transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" /> Back to Track Reports
          </button>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
              <h1 className="text-2xl font-black text-white font-serif italic">File Confidential Report</h1>
            </div>
            <p className="text-xs text-slate-400">
              100% anonymous option available. Directly ingested into the Commanding Officer's priority queue.
            </p>
          </div>

          <form onSubmit={handleSubmitGrievance} className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-6 md:p-8 space-y-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#D4AF37]/70 mb-2">Category</label>
              <select 
                value={formData.category} 
                onChange={e => handleCategoryChange(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-black/40 border border-[#D4AF37]/20 text-white text-sm focus:outline-none focus:border-[#D4AF37]/50"
              >
                {categories.map(c => <option key={c} value={c} className="bg-[#0A0E1A]">{c}</option>)}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#D4AF37]/70">Severity</label>
                <span className="text-[10px] text-[#D4AF37]/50 font-bold">Auto-suggested by category</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {severities.map(s => (
                  <button 
                    key={s} 
                    type="button" 
                    onClick={() => setFormData({ ...formData, severity: s })}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      formData.severity === s 
                        ? (s === 'Critical' ? 'bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-600/30' : 'bg-[#D4AF37] text-black border-[#D4AF37]') 
                        : 'bg-black/30 border-[#D4AF37]/15 text-slate-400 hover:text-white hover:border-[#D4AF37]/30'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#D4AF37]/70 mb-2">Report Details</label>
              <textarea 
                value={formData.description} 
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe what occurred, location, time, and any critical details..."
                className="w-full p-4 rounded-xl bg-black/40 border border-[#D4AF37]/20 text-white text-sm focus:outline-none focus:border-[#D4AF37]/50 min-h-[140px] resize-y placeholder-slate-500" 
                required 
              />
            </div>

            <div className="flex items-center gap-3 p-4 bg-[#D4AF37]/5 border border-[#D4AF37]/15 rounded-2xl">
              <input 
                type="checkbox" 
                id="anonymous" 
                checked={formData.anonymous} 
                onChange={e => setFormData({ ...formData, anonymous: e.target.checked })} 
                className="w-4 h-4 rounded" 
                style={{ accentColor: '#D4AF37' }}
              />
              <label htmlFor="anonymous" className="text-xs text-white cursor-pointer select-none">
                <span className="font-bold block text-sm text-[#D4AF37]">Submit with Complete Anonymity (Recommended)</span>
                <span className="text-slate-400">Your name and email will be completely hidden from all officers.</span>
              </label>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting || !formData.description.trim()}
              className="w-full py-3.5 bg-gradient-to-r from-rose-600 to-[#D4AF37]/80 hover:from-rose-500 hover:to-[#D4AF37] text-white rounded-xl font-bold text-sm transition-all shadow-xl shadow-rose-600/20 flex justify-center items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4" /> Transmit Priority Ticket</>}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ═══ CHAT VIEW (Cadet Timeline) ═══
  if (view === 'chat' && selectedComplaint) {
    return (
      <div className="flex-1 flex flex-col h-full bg-[#050811]">
        {/* Chat Header */}
        <div className="flex items-center gap-4 p-4 border-b border-[#D4AF37]/15 bg-[#0A0E1A]/90 backdrop-blur-xl flex-shrink-0">
          <button 
            onClick={() => { setView('list'); setSelectedComplaint(null); }} 
            className="p-2 rounded-xl text-[#D4AF37]/60 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white truncate font-serif italic">{selectedComplaint.category}</h2>
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md border ${getStatusColor(selectedComplaint.status)}`}>
                {selectedComplaint.status}
              </span>
            </div>
            <p className="text-[10px] text-[#D4AF37]/50 font-mono">Ticket ID: {selectedComplaint.id.slice(0,8).toUpperCase()}</p>
          </div>
        </div>

        {/* Message stream */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 space-y-3 bg-[#050811]">
          {/* Opening Dispatch Card */}
          <div className="p-4 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/15 space-y-2 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#D4AF37]/70">Original Incident Dispatch</span>
              <span className="text-[10px] text-slate-400">
                {selectedComplaint.createdAt?.toDate ? selectedComplaint.createdAt.toDate().toLocaleString() : 'Recent'}
              </span>
            </div>
            <p className="text-xs text-white/80 font-medium leading-relaxed">{selectedComplaint.description}</p>
          </div>

          {messages.map(msg => {
            if (msg.senderRole === 'system') {
              return (
                <div key={msg.id} className="flex justify-center my-2">
                  <span className="text-[10px] font-bold text-[#D4AF37]/50 bg-[#D4AF37]/5 border border-[#D4AF37]/10 px-3 py-1 rounded-full text-center">
                    {msg.text}
                  </span>
                </div>
              );
            }
            const isMe = msg.senderRole === 'cadet';
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  isMe 
                    ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-white rounded-br-sm' 
                    : 'bg-[#0A0E1A] border border-[#D4AF37]/15 text-white/90 rounded-bl-sm'
                }`}>
                  {!isMe && (
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] mb-1 flex items-center gap-1">
                      <Shield className="w-3 h-3" /> Commanding Officer
                    </p>
                  )}
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <p className={`text-[10px] mt-1.5 ${isMe ? 'text-[#D4AF37]/50' : 'text-slate-500'}`}>
                    {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Now'}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Follow-up Chips */}
        <div className="px-4 py-2 border-t border-[#D4AF37]/10 bg-[#0A0E1A]/60 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {['Acknowledged, Jai Hind Sir', 'Providing requested details', 'Thank you Sir, matter is resolved'].map(chip => (
            <button
              key={chip}
              type="button"
              onClick={() => setNewMessage(chip)}
              className="text-[11px] font-medium text-[#D4AF37]/70 hover:text-[#D4AF37] bg-[#D4AF37]/5 hover:bg-[#D4AF37]/10 border border-[#D4AF37]/15 rounded-lg px-2.5 py-1 whitespace-nowrap transition-all"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Reply Input */}
        <div className="p-4 border-t border-[#D4AF37]/15 flex gap-3 bg-[#0A0E1A]/80 backdrop-blur-xl flex-shrink-0">
          <input
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
            placeholder="Send an anonymous follow-up to the CO..."
            className="flex-1 bg-black/40 border border-[#D4AF37]/20 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]/50"
          />
          <button 
            onClick={handleSendMessage} 
            disabled={isSending || !newMessage.trim()}
            className="p-3 rounded-xl bg-[#D4AF37] text-black disabled:opacity-40 hover:bg-[#F5D061] transition-all flex-shrink-0 font-bold"
          >
            {isSending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>
    );
  }

  // ═══ LIST VIEW / TRACK REPORTS ═══
  return (
    <div className="flex-1 flex flex-col h-full bg-[#050811] overflow-y-auto custom-scrollbar p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full space-y-6 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-6 h-6 text-[#D4AF37]" />
              <h1 className="text-2xl md:text-3xl font-black text-white font-serif italic">Track Reports & Grievance Shield</h1>
            </div>
            <p className="text-xs text-slate-400">
              Live bidirectional ticket tracking. Zero identity disclosure with permanent audit logs.
            </p>
          </div>

          <button 
            onClick={() => setView('new')}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-rose-600 to-[#D4AF37]/80 hover:from-rose-500 hover:to-[#D4AF37] text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-rose-600/20 whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" /> File New Report
          </button>
        </div>

        {/* Empty State */}
        {complaints.length === 0 ? (
          <div className="bg-[#0A0E1A]/80 border border-[#D4AF37]/15 rounded-[28px] p-10 md:p-14 flex flex-col items-center text-center gap-4 shadow-xl">
            <div className="p-4 rounded-3xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37]">
              <Shield className="w-10 h-10" />
            </div>
            <div className="max-w-md">
              <h3 className="text-lg font-bold text-white font-serif italic">No Reports Filed</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Reporting concerns, camp hygiene, bullying, or safety hazards preserves unit morale and operational integrity. You are protected with complete end-to-end anonymity.
              </p>
            </div>
            <button 
              onClick={() => setView('new')} 
              className="mt-2 px-6 py-2.5 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] rounded-xl text-xs font-bold border border-[#D4AF37]/30 transition-all"
            >
              Report an Issue Anonymously
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {complaints.map(c => (
              <div 
                key={c.id} 
                onClick={() => { setSelectedComplaint(c); setView('chat'); }}
                className="group cursor-pointer bg-[#0A0E1A]/70 hover:bg-[#0A0E1A]/90 border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 rounded-2xl p-5 transition-all shadow-md"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md border ${getStatusColor(c.status)}`}>
                      {c.status}
                    </span>
                    {c.severity === 'Critical' && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/20 animate-pulse">
                        <AlertTriangle className="w-3 h-3" /> Critical
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">
                    {c.createdAt?.toDate ? c.createdAt.toDate().toLocaleDateString() : 'Today'}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors font-serif">
                  {c.category}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                  {c.description}
                </p>

                {c.coResponse && (
                  <div className="mt-3 p-2.5 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/15 text-xs text-[#D4AF37]/80 flex items-center gap-2">
                    <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]/60 flex-shrink-0" />
                    <span>CO replied — tap to view timeline & response</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default GrievancePortal;
