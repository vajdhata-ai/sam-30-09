import React, { useState } from 'react';

/**
 * 1. Domain Mastery Segmented Bar & Mini Rings (PRD Section 5.1.A)
 */
export const DomainMasteryBar = ({ domains = [] }) => {
  const [hoveredDomain, setHoveredDomain] = useState(null);

  if (!domains.length) {
    return (
      <div className="p-6 text-center text-xs text-theme-muted bg-white/5 rounded-2xl">
        No domain progress tracked yet. Complete a module to begin mastery!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* 7-Segment Bar */}
      <div className="flex h-3.5 w-full rounded-full overflow-hidden bg-white/5 p-0.5 gap-1 border border-white/10">
        {domains.map((dom, idx) => {
          const pct = Math.min(100, Math.max(0, dom.completionPercent || 0));
          return (
            <div
              key={dom.id || idx}
              onMouseEnter={() => setHoveredDomain(dom)}
              onMouseLeave={() => setHoveredDomain(null)}
              className="flex-1 h-full rounded-full bg-white/10 overflow-hidden relative cursor-pointer group"
              title={`${dom.title}: ${pct}% completed`}
            >
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
          );
        })}
      </div>

      {/* Mini Domain Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 pt-1">
        {domains.map((dom, idx) => {
          const pct = dom.completionPercent || 0;
          const isDone = pct === 100;
          return (
            <div
              key={dom.id || idx}
              className={`p-2 rounded-xl text-center border transition-all ${
                hoveredDomain?.id === dom.id 
                  ? 'bg-purple-600/20 border-purple-500/50 shadow-lg' 
                  : 'bg-theme-surface/50 border-white/5'
              }`}
            >
              <div className="relative w-8 h-8 mx-auto flex items-center justify-center">
                <svg className="w-8 h-8 -rotate-90">
                  <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2.5" className="text-white/10" fill="none" />
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeDasharray={81.68}
                    strokeDashoffset={81.68 - (81.68 * pct) / 100}
                    strokeLinecap="round"
                    className="text-purple-500 transition-all duration-700"
                    fill="none"
                  />
                </svg>
                <span className="absolute text-[9px] font-bold text-theme-text">{pct}%</span>
              </div>
              <p className="text-[10px] font-bold text-theme-text truncate mt-1">{dom.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 2. Weekly Activity Streak / Minutes Spent Line Chart (PRD Section 5.1.B)
 */
export const WeeklyActivityChart = ({ data = [] }) => {
  // Expected data: [{ day: 'Mon', mins: 45 }, ...]
  const [hoveredPoint, setHoveredPoint] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center space-y-2">
        <span className="text-3xl">📊</span>
        <p className="text-sm font-bold text-theme-muted">No activity recorded yet</p>
        <p className="text-xs text-theme-muted/60">Study session data will appear here as you complete modules.</p>
      </div>
    );
  }

  const chartData = data;
  const maxMins = Math.max(...chartData.map(d => d.mins), 60);
  const width = 500;
  const height = 180;
  const padding = 30;

  const points = chartData.map((d, i) => {
    const x = padding + (i / (chartData.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.mins / maxMins) * (height - padding * 2);
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="w-full relative">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
        <defs>
          <linearGradient id="purpleAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 0.5, 1].map((ratio, idx) => {
          const y = height - padding - ratio * (height - padding * 2);
          return (
            <g key={idx}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <text x={padding - 6} y={y + 3} textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.4)">
                {Math.round(ratio * maxMins)}m
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaD} fill="url(#purpleAreaGrad)" />

        {/* Line */}
        <path d={pathD} fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />

        {/* Data points */}
        {points.map((p, idx) => (
          <g key={idx} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(p)} onMouseLeave={() => setHoveredPoint(null)}>
            <circle cx={p.x} cy={p.y} r="5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" className="transition-transform hover:scale-125" />
            <text x={p.x} y={height - 10} textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)">
              {p.day}
            </text>
          </g>
        ))}
      </svg>

      {/* Hover tooltip */}
      {hoveredPoint && (
        <div 
          className="absolute -top-3 bg-purple-950/95 border border-purple-500/40 text-white text-xs px-2.5 py-1 rounded-lg pointer-events-none transform -translate-x-1/2 shadow-xl"
          style={{ left: `${(hoveredPoint.x / width) * 100}%` }}
        >
          <span className="font-bold">{hoveredPoint.day}:</span> {hoveredPoint.mins} mins spent
        </div>
      )}
    </div>
  );
};

/**
 * 3. Daily Wellbeing Distribution Donut Chart (PRD Section 5.2.A)
 */
export const WellbeingDonutChart = ({ distribution = {} }) => {
  // 5 segments: Excellent, Good, Neutral, Uncomfortable, Distressed
  const segments = [
    { label: 'Excellent',     key: 'excellent',     color: '#10B981', count: distribution.excellent     || 0 },
    { label: 'Good',          key: 'good',          color: '#3B82F6', count: distribution.good          || 0 },
    { label: 'Neutral',       key: 'neutral',       color: '#F59E0B', count: distribution.neutral       || 0 },
    { label: 'Uncomfortable', key: 'uncomfortable', color: '#F97316', count: distribution.uncomfortable || 0 },
    { label: 'Distressed',    key: 'distressed',    color: '#EF4444', count: distribution.distressed    || 0 },
  ];

  const total = segments.reduce((sum, s) => sum + s.count, 0);

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center space-y-2">
        <span className="text-3xl">🧘</span>
        <p className="text-sm font-bold text-theme-muted">No check-ins recorded yet</p>
        <p className="text-xs text-theme-muted/60">Cadets' daily wellbeing data will appear here once they submit their first check-in.</p>
      </div>
    );
  }

  let accumulatedAngle = 0;
  const size = 180;
  const strokeWidth = 26;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          {segments.map((seg, idx) => {
            const pct = total > 0 ? seg.count / total : 0;
            const strokeDash = pct * circumference;
            const offset = (accumulatedAngle / 360) * circumference;
            accumulatedAngle += pct * 360;

            return (
              <circle
                key={idx}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${strokeDash} ${circumference}`}
                strokeDashoffset={-offset}
                className="transition-all duration-700 hover:opacity-80 cursor-pointer"
              />
            );
          })}
        </svg>
        <div className="absolute text-center">
          <span className="text-2xl font-black text-theme-text">{total}</span>
          <p className="text-[10px] font-bold uppercase tracking-widest text-theme-muted">Cadets</p>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-1.5">
        {segments.map((seg, idx) => {
          const pct = total > 0 ? Math.round((seg.count / total) * 100) : 0;
          return (
            <div key={idx} className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
              <span className="text-theme-text font-medium w-28">{seg.label}</span>
              <span className="font-bold text-theme-muted">{seg.count} ({pct}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 4. Ticket Volume & Severity Over Time (PRD Section 5.2.B)
 * Stacked bar chart with click-to-filter capability
 */
export const TicketVolumeChart = ({ onSelectSeverity, selectedSeverity, tickets = [] }) => {
  // Build last-7-day bars from real tickets prop
  const getLast7Days = () => {
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dateStr = d.toISOString().split('T')[0];
      const dayTickets = tickets.filter(t => {
        const ts = t.createdAt?.toDate ? t.createdAt.toDate() : t.createdAt ? new Date(t.createdAt) : null;
        return ts && ts.toISOString().split('T')[0] === dateStr;
      });
      result.push({
        day: label,
        critical: dayTickets.filter(t => t.severity === 'Critical').length,
        high:     dayTickets.filter(t => t.severity === 'High').length,
        medium:   dayTickets.filter(t => t.severity === 'Medium').length,
        low:      dayTickets.filter(t => !['Critical','High','Medium'].includes(t.severity)).length,
      });
    }
    return result;
  };

  const days = getLast7Days();
  const maxTotal = Math.max(...days.map(d => d.critical + d.high + d.medium + d.low), 1);
  const height = 150;

  return (
    <div className="space-y-3">
      {/* Legend & Filter Bar */}
      <div className="flex items-center gap-3 text-xs">
        <span className="text-theme-muted font-bold">Severity:</span>
        {[
          { key: 'Critical', color: 'bg-red-500' },
          { key: 'High', color: 'bg-orange-500' },
          { key: 'Medium', color: 'bg-amber-400' },
          { key: 'Low', color: 'bg-blue-400' }
        ].map(s => (
          <button
            key={s.key}
            onClick={() => onSelectSeverity?.(selectedSeverity === s.key ? null : s.key)}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-all ${
              selectedSeverity === s.key ? 'bg-white/15 ring-1 ring-white/30 font-bold' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${s.color}`} />
            <span className="text-theme-text">{s.key}</span>
          </button>
        ))}
      </div>

      {/* Bars */}
      <div className="flex items-end justify-between gap-3 h-36 pt-4 border-b border-white/10 px-2">
        {days.map((d, idx) => {
          const total = d.critical + d.high + d.medium + d.low;
          const critH = (d.critical / maxTotal) * height;
          const highH = (d.high / maxTotal) * height;
          const medH = (d.medium / maxTotal) * height;
          const lowH = (d.low / maxTotal) * height;

          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
              <div className="w-full max-w-[28px] flex flex-col-reverse rounded-t-lg overflow-hidden bg-white/5 cursor-pointer hover:brightness-110 transition-all">
                <div style={{ height: `${lowH}px` }} className="w-full bg-blue-400" title={`Low: ${d.low}`} />
                <div style={{ height: `${medH}px` }} className="w-full bg-amber-400" title={`Medium: ${d.medium}`} />
                <div style={{ height: `${highH}px` }} className="w-full bg-orange-500" title={`High: ${d.high}`} />
                <div style={{ height: `${critH}px` }} className="w-full bg-red-500" title={`Critical: ${d.critical}`} />
              </div>
              <span className="text-[10px] font-bold text-theme-muted">{d.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 5. Curriculum Heatmap / Chapter Completion by Unit (PRD Section 5.2.C)
 * Matrix of Domain x Unit showing average completion %
 */
export const CurriculumHeatmap = () => {
  const units = ['1st Bn', '2nd Bn', '3rd Bn', '4th Bn'];
  const domains = [
    { title: 'Drill', scores: [88, 64, 45, 78] },
    { title: 'Map Read', scores: [72, 55, 30, 60] },
    { title: 'Weapon', scores: [90, 80, 50, 65] },
    { title: 'First Aid', scores: [65, 42, 38, 55] },
    { title: 'Leadership', scores: [95, 78, 62, 84] },
    { title: 'NCC Org', scores: [82, 70, 55, 72] },
    { title: 'Specialised', scores: [70, 48, 25, 58] }
  ];

  const getColor = (pct) => {
    if (pct >= 80) return 'bg-purple-600 text-white';
    if (pct >= 60) return 'bg-purple-700/70 text-purple-100';
    if (pct >= 40) return 'bg-purple-900/50 text-purple-300';
    return 'bg-purple-950/30 text-purple-400/60';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-center text-xs border-collapse">
        <thead>
          <tr>
            <th className="p-2 text-left font-bold text-theme-muted">Domain</th>
            {units.map((u, i) => (
              <th key={i} className="p-2 font-bold text-theme-muted">{u}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {domains.map((row, rIdx) => (
            <tr key={rIdx} className="border-t border-white/5">
              <td className="p-2 text-left font-bold text-theme-text">{row.title}</td>
              {row.scores.map((score, cIdx) => (
                <td key={cIdx} className="p-1.5">
                  <div className={`p-2 rounded-xl font-bold transition-all ${getColor(score)} hover:scale-105 shadow-sm`}>
                    {score}%
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/**
 * 6. Top Doubt Topics Horizontal Bar Chart (PRD Section 5.2.D)
 */
export const TopDoubtsBarChart = ({ onSelectTopic }) => {
  const doubtTopics = [
    { topic: 'Savdhan & Vishram Angle Metrics', count: 34, domain: 'Drill' },
    { topic: 'Three Norths & Compass Conversion', count: 28, domain: 'Map Reading' },
    { topic: '.22 Rifle Stripping & Safety', count: 24, domain: 'Weapon Training' },
    { topic: 'CPR Rate & Fracture Triage', count: 19, domain: 'First Aid' },
    { topic: 'SSB Officer Like Qualities (OLQ)', count: 17, domain: 'Leadership' },
    { topic: 'Military OPSEC & Smartphone Security', count: 15, domain: 'Leadership' },
    { topic: 'Drone Regulations & Weight Thresholds', count: 12, domain: 'Specialised' },
    { topic: 'National Integration History 1971', count: 9, domain: 'NCC Org' }
  ];

  const maxCount = doubtTopics[0].count;

  return (
    <div className="space-y-2.5">
      {doubtTopics.map((item, idx) => {
        const pct = Math.round((item.count / maxCount) * 100);
        return (
          <div
            key={idx}
            onClick={() => onSelectTopic?.(item.topic)}
            className="group cursor-pointer p-2 rounded-xl hover:bg-white/5 transition-all"
          >
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-theme-text group-hover:text-purple-300 transition-colors">
                {item.topic}
              </span>
              <span className="text-theme-muted font-bold">{item.count} doubts</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * 7. Resolution Time Distribution Histogram (PRD Section 5.2.E)
 */
export const ResolutionTimeHistogram = () => {
  const buckets = [
    { label: '< 2 Hours', percent: 45, isHighlight: true },
    { label: '2 – 6 Hours', percent: 32, isHighlight: false },
    { label: '6 – 24 Hours', percent: 16, isHighlight: false },
    { label: '> 24 Hours', percent: 7, isHighlight: false }
  ];

  return (
    <div className="space-y-3">
      {buckets.map((b, idx) => (
        <div key={idx} className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className={b.isHighlight ? 'text-emerald-400 font-bold' : 'text-theme-muted'}>
              {b.label}
            </span>
            <span className="text-theme-text">{b.percent}% of tickets</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                b.isHighlight ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-purple-600/70'
              }`}
              style={{ width: `${b.percent}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
