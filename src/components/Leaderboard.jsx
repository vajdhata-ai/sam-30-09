import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, query, getDocs, where } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { usePerformance } from '../contexts/PerformanceContext';
import { Trophy, Star, Zap, Medal, TrendingUp, Users, Award, ChevronRight, Target, Sparkles } from './Icons';

/* ─── Confetti Burst (for rank-up) ───────────────────────────── */
const ConfettiBurst = ({ active }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const pieces = Array.from({ length: 60 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 8,
      vy: -Math.random() * 10 - 4,
      g: 0.3,
      color: ['#C9A227', '#2DD4A8', '#a78bfa', '#f87171', '#60a5fa'][Math.floor(Math.random() * 5)],
      size: Math.random() * 6 + 3,
      rotation: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 10,
      life: 1,
    }));
    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += p.g;
        p.rotation += p.rotV; p.life -= 0.015;
        if (p.life <= 0) return;
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
        ctx.restore();
      });
      if (pieces.some(p => p.life > 0)) animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [active]);
  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 999 }}
    />
  );
};

/* ─── Rank Podium Badge ─────────────────────────────────────── */
const PodiumBadge = ({ rank, size = 44 }) => {
  const configs = {
    1: { grad: 'linear-gradient(135deg,#C9A227,#FFD700)', shadow: 'rgba(201,162,39,0.5)', icon: '🥇' },
    2: { grad: 'linear-gradient(135deg,#9CA3AF,#D1D5DB)', shadow: 'rgba(156,163,175,0.4)', icon: '🥈' },
    3: { grad: 'linear-gradient(135deg,#B45309,#D97706)', shadow: 'rgba(180,83,9,0.4)', icon: '🥉' },
  };
  const cfg = configs[rank];
  if (!cfg) return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'rgba(26,36,56,0.8)',
      border: '1px solid rgba(30,41,59,0.8)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 11, fontWeight: 900, color: '#94A3B8',
      flexShrink: 0,
    }}>
      #{rank}
    </div>
  );
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: cfg.grad,
      boxShadow: `0 0 16px ${cfg.shadow}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.45, flexShrink: 0,
      animation: rank === 1 ? 'rank-celebrate 0.6s cubic-bezier(0.16,1,0.3,1)' : 'none',
    }}>
      {cfg.icon}
    </div>
  );
};

/* ─── Mini Sparkline ────────────────────────────────────────── */
const MiniSparkline = ({ data = [10, 25, 18, 40, 35, 55, 62], color = '#C9A227' }) => {
  const w = 60, h = 22;
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * h}`).join(' ');
  return (
    <svg width={w} height={h} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sparkline-path"
      />
    </svg>
  );
};

/* ═══════════════════════════════════════════════════════════════ */
const Leaderboard = () => {
  const { currentUser, userProfile } = useAuth();
  const { xp: myXp, getLevelInfo } = usePerformance();
  const [leaderboard, setLeaderboard] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [myRank, setMyRank] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [scope, setScope] = useState('unit'); // unit | battalion
  const myLevel = getLevelInfo();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      if (!currentUser || !userProfile) { setIsLoading(false); return; }
      try {
        const usersSnap = await getDocs(
          query(collection(db, 'userProfiles'),
            where('rank', '==', 'Cadet'),
            where('wing', '==', userProfile.wing || 'army'))
        );
        const perfSnap = await getDocs(collection(db, 'userPerformance'));
        const perfMap = {};
        perfSnap.forEach(d => { perfMap[d.id] = d.data(); });

        const entries = usersSnap.docs.map(ds => {
          const profile = ds.data();
          const perf = perfMap[ds.id] || {};
          const xpVal = perf.xp || 0;
          const level = Math.floor(Math.sqrt(xpVal / 100)) + 1;
          let rankTitle = 'Cadet';
          if (level >= 5)  rankTitle = 'Lance Corporal';
          if (level >= 10) rankTitle = 'Corporal';
          if (level >= 20) rankTitle = 'Sergeant';
          if (level >= 35) rankTitle = 'Under Officer';
          if (level >= 50) rankTitle = 'Senior Under Officer';
          const quizzes = perf.performanceData?.length || 0;
          const avgScore = quizzes > 0
            ? Math.round(perf.performanceData.reduce((a, r) => a + r.score, 0) / quizzes) : 0;
          return {
            uid: ds.id, name: profile.displayName || profile.regimentalNumber || 'Cadet',
            regimentalNumber: profile.regimentalNumber || '',
            xp: xpVal, level, rankTitle, quizzes, avgScore,
            isMe: ds.id === currentUser.uid,
          };
        });

        const myEntry = entries.find(e => e.isMe);
        if (myEntry) myEntry.xp = Math.max(myEntry.xp, myXp);
        else entries.push({
          uid: currentUser.uid,
          name: currentUser.displayName || 'You',
          regimentalNumber: userProfile?.regimentalNumber || '',
          xp: myXp, level: myLevel.level, rankTitle: myLevel.rankTitle,
          quizzes: 0, avgScore: 0, isMe: true,
        });

        entries.sort((a, b) => b.xp - a.xp);
        const rank = entries.findIndex(e => e.isMe) + 1;
        setMyRank(rank);
        if (rank <= 3) setTimeout(() => setShowConfetti(true), 500);
        setLeaderboard(entries);
      } catch (err) { console.error('Leaderboard fetch error:', err); }
      finally { setIsLoading(false); }
    };
    fetchLeaderboard();
  }, [currentUser, userProfile, myXp]);

  const maxXp = leaderboard[0]?.xp || 1;

  /* Loading */
  if (isLoading) return (
    <div style={{
      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(160deg,#0B1220,#0f1a2e)',
      height: '100%',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: 'linear-gradient(135deg,#C9A227,#E3C280)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, margin: '0 auto 16px',
          animation: 'rank-celebrate 1.5s ease-in-out infinite',
        }}>🏆</div>
        <p style={{
          fontSize: 11, fontWeight: 900, letterSpacing: '0.2em',
          textTransform: 'uppercase', color: '#94A3B8',
          fontFamily: "'Inter', sans-serif",
        }}>Loading Rankings…</p>
        <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginTop: 12 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#C9A227',
              animation: `apex-gold-pulse 1.2s ${i * 0.2}s ease-in-out infinite`,
            }} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      flex: 1, overflowY: 'auto',
      background: 'linear-gradient(160deg,#0B1220 0%,#0f1a2e 50%,#0B1220 100%)',
      color: '#F4F7FA', padding: '28px 20px',
    }}
      className="custom-scrollbar"
    >
      <ConfettiBurst active={showConfetti} />
      <div style={{ maxWidth: 760, margin: '0 auto' }}>

        {/* ═══ HERO ═══ */}
        <div style={{
          position: 'relative', borderRadius: 28, padding: '32px 32px 28px',
          marginBottom: 24, overflow: 'hidden',
          background: 'linear-gradient(135deg,rgba(11,18,32,0.97),rgba(26,36,56,0.9))',
          border: '1px solid rgba(201,162,39,0.12)',
          boxShadow: '0 8px 48px -12px rgba(0,0,0,0.7)',
        }}>
          {/* Ambient orb */}
          <div style={{
            position: 'absolute', top: '-60px', right: '-60px',
            width: 240, height: 240, borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(201,162,39,0.12),transparent 70%)',
            filter: 'blur(40px)', pointerEvents: 'none',
          }} />

          {/* Live badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 12px', borderRadius: 100, marginBottom: 16,
            background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.25)',
          }}>
            <div className="apex-gold-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#C9A227' }} />
            <span style={{ fontSize: 9, fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A227', fontFamily: "'Inter', sans-serif" }}>
              Live Wing Rankings
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, lineHeight: 1.15,
            marginBottom: 8, fontFamily: "'Inter', system-ui, sans-serif",
          }}>
            Battalion{' '}
            <span className="gradient-gold-text">Leaderboard</span>
          </h1>
          <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 24, lineHeight: 1.6 }}>
            Compete, learn, and rise through the ranks. Every XP point brings you closer to the top.
          </p>

          {/* My rank card */}
          {myRank && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '16px 20px', borderRadius: 18,
              background: 'rgba(201,162,39,0.07)',
              border: '1px solid rgba(201,162,39,0.18)',
            }}>
              <PodiumBadge rank={myRank} size={48} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 10, color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 3 }}>Your Position</p>
                <p style={{ fontSize: 18, fontWeight: 900, color: '#C9A227', fontFamily: "'Inter', sans-serif" }}>
                  Rank #{myRank}
                  <span style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginLeft: 8 }}>of {leaderboard.length} cadets</span>
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 24, fontWeight: 900, color: '#F4F7FA', fontFamily: "'Inter', sans-serif" }}>
                  {myXp.toLocaleString()}
                </p>
                <p style={{ fontSize: 10, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>XP Points</p>
              </div>
              <MiniSparkline />
            </div>
          )}
        </div>

        {/* ═══ PODIUM — Top 3 ═══ */}
        {leaderboard.length >= 3 && (
          <div style={{ marginBottom: 24 }}>
            <p style={{
              fontSize: 10, fontWeight: 900, color: '#94A3B8', letterSpacing: '0.2em',
              textTransform: 'uppercase', marginBottom: 16, fontFamily: "'Inter', sans-serif",
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 1, height: 10, background: '#C9A227', display: 'inline-block', borderRadius: 1 }} />
              Top Performers
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, alignItems: 'end' }}>
              {[leaderboard[1], leaderboard[0], leaderboard[2]].map((entry, podiumIdx) => {
                if (!entry) return null;
                const actualRank = [2, 1, 3][podiumIdx];
                const heights = [72, 96, 56];
                const borderColors = {
                  1: 'rgba(201,162,39,0.3)',
                  2: 'rgba(156,163,175,0.25)',
                  3: 'rgba(180,83,9,0.25)',
                };
                const bgGrads = {
                  1: 'linear-gradient(160deg,rgba(201,162,39,0.12),rgba(201,162,39,0.04))',
                  2: 'linear-gradient(160deg,rgba(156,163,175,0.1),rgba(156,163,175,0.03))',
                  3: 'linear-gradient(160deg,rgba(180,83,9,0.1),rgba(180,83,9,0.03))',
                };
                return (
                  <div key={entry.uid} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      width: '100%', padding: '16px 12px',
                      borderRadius: '20px 20px 0 0',
                      background: bgGrads[actualRank],
                      border: `1px solid ${borderColors[actualRank]}`,
                      borderBottom: 'none',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                    }}>
                      <PodiumBadge rank={actualRank} size={actualRank === 1 ? 52 : 44} />
                      <p style={{
                        fontSize: 12, fontWeight: 800, color: '#F4F7FA',
                        textAlign: 'center', fontFamily: "'Inter', sans-serif",
                      }}>
                        {entry.name.split(' ')[0]}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Zap style={{ width: 10, height: 10, color: '#C9A227' }} />
                        <span style={{ fontSize: 11, fontWeight: 900, color: '#C9A227' }}>
                          {entry.xp.toLocaleString()} XP
                        </span>
                      </div>
                      <span style={{ fontSize: 9, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        {entry.rankTitle}
                      </span>
                    </div>
                    {/* Podium platform */}
                    <div style={{
                      width: '100%', height: heights[podiumIdx],
                      background: actualRank === 1
                        ? 'linear-gradient(180deg,rgba(201,162,39,0.15),rgba(201,162,39,0.05))'
                        : actualRank === 2
                        ? 'linear-gradient(180deg,rgba(156,163,175,0.1),rgba(156,163,175,0.03))'
                        : 'linear-gradient(180deg,rgba(180,83,9,0.1),rgba(180,83,9,0.03))',
                      border: `1px solid ${borderColors[actualRank]}`,
                      borderTop: 'none',
                      borderRadius: '0 0 16px 16px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{
                        fontSize: actualRank === 1 ? 28 : 20, fontWeight: 900,
                        color: actualRank === 1 ? '#C9A227' : actualRank === 2 ? '#9CA3AF' : '#B45309',
                        opacity: 0.5,
                      }}>#{actualRank}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ FULL RANKING LIST ═══ */}
        <div style={{
          borderRadius: 24, overflow: 'hidden',
          background: 'rgba(20,28,43,0.85)',
          border: '1px solid rgba(30,41,59,0.8)',
          backdropFilter: 'blur(12px)',
          marginBottom: 20,
        }}>
          {/* Header */}
          <div style={{
            padding: '20px 24px', borderBottom: '1px solid rgba(30,41,59,0.8)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              padding: '8px', borderRadius: 10,
              background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.2)',
            }}>
              <Users style={{ width: 16, height: 16, color: '#C9A227' }} />
            </div>
            <h2 style={{ fontSize: 13, fontWeight: 900, color: '#F4F7FA', textTransform: 'uppercase', letterSpacing: '0.15em', fontFamily: "'Inter', sans-serif" }}>
              All Rankings
            </h2>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: '#94A3B8', fontWeight: 700 }}>
              {leaderboard.length} cadets
            </span>
          </div>

          {/* List */}
          {leaderboard.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
              <p style={{ fontSize: 13, color: '#94A3B8', fontFamily: "'Inter', sans-serif" }}>
                No cadets ranked yet. Be the first to earn XP!
              </p>
            </div>
          ) : leaderboard.map((entry, idx) => {
            const rank = idx + 1;
            const barPct = maxXp > 0 ? Math.max((entry.xp / maxXp) * 100, 1) : 1;
            const isTop3 = rank <= 3;
            const rankColors = { 1: '#C9A227', 2: '#9CA3AF', 3: '#B45309' };
            return (
              <div
                key={entry.uid}
                style={{
                  padding: '14px 24px',
                  borderBottom: idx < leaderboard.length - 1 ? '1px solid rgba(30,41,59,0.5)' : 'none',
                  background: entry.isMe
                    ? 'linear-gradient(90deg,rgba(201,162,39,0.05),transparent)'
                    : 'transparent',
                  transition: 'background 0.2s ease',
                  cursor: 'default',
                }}
                onMouseEnter={e => { if (!entry.isMe) e.currentTarget.style.background = 'rgba(26,36,56,0.5)'; }}
                onMouseLeave={e => { if (!entry.isMe) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <PodiumBadge rank={rank} size={38} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                        <span style={{
                          fontSize: 13, fontWeight: 800, color: '#F4F7FA',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                          fontFamily: "'Inter', sans-serif",
                        }}>
                          {entry.name}
                        </span>
                        {entry.isMe && (
                          <span style={{
                            fontSize: 9, fontWeight: 900, padding: '2px 8px', borderRadius: 100,
                            background: 'rgba(201,162,39,0.15)', color: '#C9A227',
                            border: '1px solid rgba(201,162,39,0.3)',
                            textTransform: 'uppercase', letterSpacing: '0.1em',
                          }}>You</span>
                        )}
                        <span style={{
                          fontSize: 9, color: '#94A3B8', fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: '0.08em',
                          display: 'none',
                        }}
                          className="hidden sm:block"
                        >
                          {entry.rankTitle}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, marginLeft: 8 }}>
                        <Zap style={{ width: 12, height: 12, color: isTop3 ? rankColors[rank] : '#94A3B8' }} />
                        <span style={{
                          fontSize: 14, fontWeight: 900,
                          color: isTop3 ? rankColors[rank] : '#F4F7FA',
                          fontFamily: "'Inter', sans-serif",
                        }}>
                          {entry.xp.toLocaleString()}
                        </span>
                        <span style={{ fontSize: 10, color: '#94A3B8' }}>XP</span>
                      </div>
                    </div>

                    {/* XP progress bar */}
                    <div style={{ height: 4, borderRadius: 100, background: 'rgba(30,41,59,0.8)', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 100, width: `${barPct}%`,
                        background: isTop3
                          ? `linear-gradient(90deg,${rankColors[rank]},${rankColors[rank]}80)`
                          : 'linear-gradient(90deg,#C9A227,#2DD4A8)',
                        transition: 'width 1s cubic-bezier(0.16,1,0.3,1)',
                        boxShadow: barPct > 50 ? `0 0 6px ${isTop3 ? rankColors[rank] : '#C9A227'}40` : 'none',
                      }} />
                    </div>

                    {/* Sub-stats */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 5 }}>
                      <span style={{ fontSize: 10, color: '#94A3B8' }}>Lv {entry.level}</span>
                      {entry.quizzes > 0 && (
                        <span style={{ fontSize: 10, color: '#94A3B8' }}>
                          {entry.quizzes} tests · {entry.avgScore}% avg
                        </span>
                      )}
                      {isTop3 && <MiniSparkline color={rankColors[rank]} />}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ═══ HOW TO EARN XP ═══ */}
        <div style={{
          borderRadius: 24, padding: '24px',
          background: 'rgba(20,28,43,0.85)',
          border: '1px solid rgba(30,41,59,0.8)',
        }}>
          <h3 style={{
            fontSize: 12, fontWeight: 900, color: '#F4F7FA', textTransform: 'uppercase',
            letterSpacing: '0.15em', marginBottom: 16, fontFamily: "'Inter', sans-serif",
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{ padding: 8, borderRadius: 10, background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.2)' }}>
              <TrendingUp style={{ width: 14, height: 14, color: '#C9A227' }} />
            </div>
            How to Earn XP
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 10 }}>
            {[
              { icon: '📋', label: 'Complete a Quiz',       xp: '+10–50 XP' },
              { icon: '🎯', label: 'Score 100% on a Test',  xp: '+100 XP Bonus' },
              { icon: '📖', label: 'Complete a Module',     xp: '+15–25 XP' },
              { icon: '🔥', label: 'Daily Check-in Streak', xp: '+3 XP / day' },
              { icon: '🎙️', label: 'Listen to Podcast',     xp: '+5 XP' },
              { icon: '🏆', label: 'Full Chapter Done',     xp: '+5 XP Bonus' },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '12px 14px', borderRadius: 14,
                background: 'rgba(26,36,56,0.6)',
                border: '1px solid rgba(30,41,59,0.8)',
                transition: 'all 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,162,39,0.2)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(30,41,59,0.8)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: '#F4F7FA', fontFamily: "'Inter', sans-serif", marginBottom: 2 }}>{item.label}</p>
                  <p style={{ fontSize: 11, fontWeight: 900, color: '#C9A227' }}>{item.xp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 32 }} />
      </div>
    </div>
  );
};

export default Leaderboard;
