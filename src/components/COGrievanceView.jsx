import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, serverTimestamp, where, addDoc } from 'firebase/firestore';
import { ShieldAlert, AlertTriangle, MessageCircle, Clock, Send, RefreshCw, ChevronRight } from './Icons';
import { useAuth } from '../contexts/AuthContext';

const COGrievanceView = () => {
    const { userProfile, currentUser } = useAuth();
    const [grievances, setGrievances] = useState([]);
    const [wingFilter, setWingFilter] = useState('All'); // All, Army, Navy, Air
    const [filter, setFilter] = useState('All');
    const [selectedGrievance, setSelectedGrievance] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const messagesEndRef = useRef(null);

    // Cross-tab real-time sync channel for instant local testing
    const syncChannel = useRef(null);

    useEffect(() => {
        try {
            syncChannel.current = new BroadcastChannel('samvada_grievance_sync');
            syncChannel.current.onmessage = (e) => {
                if (e.data?.type === 'new_grievance' || e.data?.type === 'new_message') {
                    // Trigger refresh if needed
                }
            };
        } catch (e) {
            // BroadcastChannel fallback
        }
        return () => {
            syncChannel.current?.close();
        };
    }, []);

    // Listen to ALL grievances (with optional wing filtering)
    useEffect(() => {
        let unsub = () => {};
        try {
            const q = query(collection(db, 'grievances'));
            unsub = onSnapshot(q, (snap) => {
                const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                data.sort((a, b) => {
                    const tA = a.lastMessageAt?.toMillis ? a.lastMessageAt.toMillis() : (a.createdAt?.toMillis ? a.createdAt.toMillis() : 0);
                    const tB = b.lastMessageAt?.toMillis ? b.lastMessageAt.toMillis() : (b.createdAt?.toMillis ? b.createdAt.toMillis() : 0);
                    return tB - tA;
                });
                setGrievances(data);
                if (selectedGrievance) {
                    const updated = data.find(g => g.id === selectedGrievance.id);
                    if (updated) setSelectedGrievance(updated);
                }
            }, (err) => { 
                console.warn('COGrievanceView listener notice:', err.message); 
            });
        } catch (err) {
            console.warn('COGrievanceView setup error:', err);
        }
        return () => unsub();
    }, [selectedGrievance?.id]);

    // Real-time messages
    useEffect(() => {
        if (!selectedGrievance) { setMessages([]); return; }
        const q = query(collection(db, 'grievances', selectedGrievance.id, 'messages'), orderBy('createdAt', 'asc'));
        const unsub = onSnapshot(q, (snap) => {
            setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        }, (err) => { console.warn('Messages listener:', err.message); setMessages([]); });
        return () => unsub();
    }, [selectedGrievance?.id]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const filteredGrievances = grievances.filter(g => {
        if (wingFilter !== 'All' && g.wing?.toLowerCase() !== wingFilter.toLowerCase()) return false;
        if (filter === 'Pending' && g.status !== 'Pending' && g.status !== 'Under Review') return false;
        if (filter === 'Critical' && g.severity !== 'Critical') return false;
        if (filter === 'Resolved' && g.status !== 'Resolved' && g.status !== 'Dismissed') return false;
        if (searchTerm) {
            const t = searchTerm.toLowerCase();
            return g.category?.toLowerCase().includes(t) || g.cadetName?.toLowerCase().includes(t) || g.description?.toLowerCase().includes(t);
        }
        return true;
    });

    const handleSendMessage = async (statusUpdate = null) => {
        if (!selectedGrievance) return;
        if (!newMessage.trim() && !statusUpdate) return;
        setIsSending(true);
        try {
            const coName = currentUser?.displayName || 'Commanding Officer';
            if (newMessage.trim()) {
                await addDoc(collection(db, 'grievances', selectedGrievance.id, 'messages'), {
                    text: newMessage.trim(),
                    senderUid: currentUser.uid,
                    senderName: coName,
                    senderRole: 'co',
                    createdAt: serverTimestamp(),
                });
            } else if (statusUpdate) {
                // Post an official status update notice into the conversation thread
                await addDoc(collection(db, 'grievances', selectedGrievance.id, 'messages'), {
                    text: `Official Command Order: Ticket status updated to "${statusUpdate}".`,
                    senderUid: currentUser.uid,
                    senderName: coName,
                    senderRole: 'system',
                    createdAt: serverTimestamp(),
                });
            }
            const updatePayload = {
                updatedAt: serverTimestamp(),
                lastMessageAt: serverTimestamp(),
                coResponse: newMessage.trim() || selectedGrievance.coResponse || `Status updated to ${statusUpdate}`,
            };
            if (statusUpdate) updatePayload.status = statusUpdate;
            await updateDoc(doc(db, 'grievances', selectedGrievance.id), updatePayload);

            try {
                syncChannel.current?.postMessage({ type: 'new_message', grievanceId: selectedGrievance.id });
            } catch (e) {}

            setNewMessage('');
        } catch (err) {
            console.error('CO send message error:', err);
            alert('Failed to send response.');
        } finally { setIsSending(false); }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'text-orange-400 border-orange-400/20 bg-orange-400/10';
            case 'Under Review': return 'text-blue-400 border-blue-400/20 bg-blue-400/10';
            case 'Resolved': return 'text-emerald-400 border-emerald-400/20 bg-emerald-400/10';
            case 'Dismissed': return 'text-gray-400 border-gray-400/20 bg-gray-400/10';
            default: return 'text-gray-400 border-gray-400/20 bg-gray-400/10';
        }
    };

    return (
        <div className="h-full flex flex-col p-4 md:p-8 overflow-hidden">
            <div className="max-w-[1600px] mx-auto w-full h-full flex flex-col space-y-6 min-h-0">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 flex-shrink-0">
                    <div>
                        <h1 className="text-2xl font-black text-theme-text flex items-center gap-2">
                            <ShieldAlert className="w-6 h-6 text-theme-primary" /> Grievance Queue
                        </h1>
                        <p className="text-sm text-theme-muted mt-1">Manage and respond to cadet reports in real-time across battalion wings</p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        {/* Wing Filter */}
                        <div className="flex items-center gap-1 p-1 bg-theme-surface border border-theme-border rounded-xl">
                            {['All', 'Army', 'Navy', 'Air'].map(w => (
                                <button key={w} onClick={() => setWingFilter(w)}
                                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${wingFilter === w ? 'bg-theme-primary text-theme-bg shadow-sm' : 'text-theme-muted hover:text-theme-text'}`}>
                                    {w === 'All' ? 'All Wings' : `${w} Wing`}
                                </button>
                            ))}
                        </div>
                        {/* Status Filter */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {['All', 'Pending', 'Critical', 'Resolved'].map(f => (
                                <button key={f} onClick={() => setFilter(f)}
                                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors border ${filter === f ? 'bg-theme-primary/20 text-theme-primary border-theme-primary/30' : 'bg-theme-surface text-theme-muted border-theme-border hover:bg-white/5 hover:text-theme-text'}`}>
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
                    {/* Left: List */}
                    <div className="flex-1 flex flex-col min-h-0 bg-theme-surface border border-theme-border rounded-3xl overflow-hidden">
                        <div className="p-4 border-b border-theme-border bg-theme-bg/50">
                            <input type="text" placeholder="Search reports..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                                className="w-full bg-theme-bg border border-theme-border rounded-xl px-4 py-2 text-sm text-theme-text focus:outline-none focus:border-theme-primary/50" />
                        </div>
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
                            {filteredGrievances.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                                    <ShieldAlert className="w-12 h-12 text-gray-700 mb-3" />
                                    <p className="text-gray-400 font-medium">No grievances found</p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {filteredGrievances.map(g => (
                                        <div key={g.id} onClick={() => { setSelectedGrievance(g); setNewMessage(''); }}
                                            className={`p-4 rounded-2xl border cursor-pointer transition-all ${selectedGrievance?.id === g.id ? 'bg-theme-bg border-theme-primary/40 shadow-md shadow-theme-primary/10' : 'bg-theme-bg border-transparent hover:border-theme-border'} ${g.severity === 'Critical' && g.status === 'Pending' ? 'border-l-4 border-l-red-500' : ''}`}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded border ${getStatusColor(g.status)}`}>{g.status}</span>
                                                    {g.severity === 'Critical' && <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded border bg-red-500/10 text-red-500 border-red-500/20">Critical</span>}
                                                </div>
                                                <span className="text-xs text-gray-500">{g.createdAt?.toDate().toLocaleDateString()}</span>
                                            </div>
                                            <h3 className="font-bold text-theme-text text-sm mb-1">{g.category}</h3>
                                            <p className="text-xs text-theme-muted line-clamp-1 mb-2">{g.description}</p>
                                            <div className="text-[10px] font-bold text-theme-muted uppercase tracking-widest flex items-center justify-between">
                                                <span>{g.cadetName}</span>
                                                {g.coResponse && <span className="text-theme-primary flex items-center gap-1"><MessageCircle className="w-3 h-3" /> Replied</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Chat Panel */}
                    <div className="w-full lg:w-[420px] xl:w-[480px] flex-shrink-0 flex flex-col min-h-0 bg-theme-surface border border-theme-border rounded-3xl overflow-hidden">
                        {selectedGrievance ? (
                            <div className="flex-1 flex flex-col min-h-0">
                                {/* Panel Header */}
                                <div className="p-5 border-b border-theme-border bg-theme-bg/50 flex-shrink-0">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-base font-bold text-theme-text">Conversation</h3>
                                        <span className="text-[10px] text-theme-muted font-mono">ID: {selectedGrievance.id.slice(0, 8)}</span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded border ${getStatusColor(selectedGrievance.status)}`}>{selectedGrievance.status}</span>
                                        <span className="text-[10px] font-bold text-gray-400 bg-gray-800 px-2 py-1 rounded border border-gray-700 uppercase tracking-widest">{selectedGrievance.severity} Priority</span>
                                    </div>
                                    <div className="mt-3 grid grid-cols-3 gap-2">
                                        {['Under Review', 'Resolved', 'Dismissed'].map(s => (
                                            <button key={s} onClick={() => handleSendMessage(s)}
                                                className={`py-2 text-[9px] font-black uppercase tracking-widest rounded-xl border transition-colors ${s === 'Resolved' ? 'text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10' : s === 'Dismissed' ? 'text-gray-400 border-gray-500/20 hover:bg-gray-500/10' : 'text-blue-400 border-blue-500/20 hover:bg-blue-500/10'} bg-theme-bg`}>
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
                                    {messages.length === 0 && (
                                        <div className="h-full flex flex-col items-center justify-center text-center gap-3 opacity-50">
                                            <MessageCircle className="w-10 h-10 text-theme-muted" />
                                            <p className="text-sm text-theme-muted">No messages yet</p>
                                        </div>
                                    )}
                                    {messages.map(msg => {
                                        if (msg.senderRole === 'system') {
                                            return (
                                                <div key={msg.id} className="flex justify-center my-2">
                                                    <span className="text-[10px] font-bold text-theme-muted bg-theme-bg border border-theme-border/60 px-3 py-1 rounded-full text-center">
                                                        {msg.text}
                                                    </span>
                                                </div>
                                            );
                                        }
                                        const isCO = msg.senderRole === 'co';
                                        return (
                                            <div key={msg.id} className={`flex ${isCO ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${isCO ? 'bg-theme-primary text-theme-bg rounded-br-sm' : 'bg-theme-bg border border-theme-border text-theme-text rounded-bl-sm'}`}>
                                                    {!isCO && <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted mb-1">{msg.senderName}</p>}
                                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                                    <p className={`text-[10px] mt-1.5 ${isCO ? 'text-theme-bg/60' : 'text-theme-muted'}`}>
                                                        {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Sending...'}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Reply Input */}
                                {selectedGrievance.status !== 'Dismissed' && selectedGrievance.status !== 'Resolved' ? (
                                    <div className="p-4 border-t border-theme-border flex gap-3 bg-theme-bg/50 flex-shrink-0">
                                        <input value={newMessage} onChange={e => setNewMessage(e.target.value)}
                                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                                            placeholder="Reply to cadet..."
                                            className="flex-1 bg-theme-bg border border-theme-border rounded-xl px-4 py-3 text-sm text-theme-text focus:outline-none focus:border-theme-primary transition-colors" />
                                        <button onClick={() => handleSendMessage()} disabled={isSending || !newMessage.trim()}
                                            className="p-3 rounded-xl bg-theme-primary text-theme-bg disabled:opacity-50 hover:opacity-90 transition-all flex-shrink-0">
                                            {isSending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="p-4 border-t border-theme-border text-center text-xs text-theme-muted bg-theme-bg/50 flex-shrink-0">
                                        This grievance is {selectedGrievance.status.toLowerCase()}.
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-theme-bg/50">
                                <div className="w-16 h-16 bg-theme-bg rounded-2xl flex items-center justify-center mb-4 border border-theme-border">
                                    <MessageCircle className="w-8 h-8 text-theme-muted" />
                                </div>
                                <h3 className="text-lg font-bold text-theme-text mb-1">Select a Report</h3>
                                <p className="text-sm text-theme-muted">Select a grievance to view the conversation thread and respond.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default COGrievanceView;
