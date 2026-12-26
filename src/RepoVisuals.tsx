import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const SuperpowersVis: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginTop: 32 }}>
      {['PLAN', 'SPEC', 'BUILD', 'TEST'].map((label, i) => {
        const st = 18 + i * 28;
        const pop = spring({ frame: Math.max(0, frame - st), fps, config: { damping: 14 } });
        const on = frame >= st;
        const lp = interpolate(frame, [st + 8, st + 24], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const sc = interpolate(pop, [0, 1], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <React.Fragment key={label}>
            <div style={{ width: 175, padding: '20px 10px', borderRadius: 22, textAlign: 'center', background: on ? `${accent}24` : '#1E293B', border: `3px solid ${on ? accent : '#334155'}`, transform: `scale(${sc})` }}>
              <div style={{ color: on ? accent : '#64748B', fontSize: 28, fontWeight: 900 }}>{on ? '✓ ' : ''}{label}</div>
            </div>
            {i < 3 && <div style={{ flex: 1, height: 6, background: '#1E293B', margin: '0 8px', borderRadius: 4 }}><div style={{ width: `${lp}%`, height: '100%', background: accent, borderRadius: 4 }} /></div>}
          </React.Fragment>
        );
      })}
    </div>
  );
};
const BugHunterVis: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scanY = interpolate(frame, [10, 95], [0, 210], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ok = frame >= 105;
  const sc = interpolate(spring({ frame: Math.max(0, frame - 105), fps, config: { damping: 11, stiffness: 200 } }), [0, 1], [1.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'relative', marginTop: 28, background: '#020617', border: '2px solid #334155', borderRadius: 22, padding: 26, fontFamily: 'monospace', fontSize: 25, overflow: 'hidden' }}>
      <div style={{ color: '#94A3B8' }}>01  const user = db.query(req.id);</div>
      <div style={{ color: ok ? '#4ADE80' : '#F87171', background: ok ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.2)', padding: '6px 10px', borderRadius: 10, margin: '10px 0', fontWeight: 700 }}>
        {ok ? '02  // PATCHED: Parameterized query' : '02  ALERT: SQL Injection detected'}
      </div>
      <div style={{ color: '#94A3B8' }}>03  return res.json(user.profile);</div>
      {!ok && <div style={{ position: 'absolute', left: 0, right: 0, top: scanY, height: 6, background: accent, boxShadow: `0 0 24px ${accent}` }} />}
      {ok && <div style={{ position: 'absolute', right: 20, top: 20, background: '#16A34A', color: '#FFF', fontWeight: 900, fontSize: 26, padding: '10px 20px', borderRadius: 14, transform: `scale(${sc}) rotate(-6deg)` }}>681 PATTERNS SAFE</div>}
    </div>
  );
};
const DiagramVis: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const dash = interpolate(frame, [15, 95], [480, 0], { easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const op = interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ marginTop: 26, background: '#020617', border: `2px solid ${accent}66`, borderRadius: 22, padding: 20 }}>
      <svg width="100%" height="185" viewBox="0 0 800 190">
        <rect x="20" y="55" width="180" height="80" rx="18" fill="#0F172A" stroke={accent} strokeWidth="4" />
        <text x="110" y="103" fill="#F8FAFC" fontSize="24" fontWeight="800" textAnchor="middle">AGENT</text>
        <path d="M 200 95 C 255 95, 245 40, 305 40 M 200 95 C 255 95, 245 150, 305 150" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="480" strokeDashoffset={dash} />
        <rect x="305" y="12" width="215" height="60" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
        <text x="412" y="50" fill="#E2E8F0" fontSize="22" fontWeight="700" textAnchor="middle">54 SVG TEMPLATES</text>
        <rect x="305" y="118" width="215" height="60" rx="14" fill="#0F172A" stroke="#A855F7" strokeWidth="3" />
        <text x="412" y="156" fill="#E2E8F0" fontSize="22" fontWeight="700" textAnchor="middle">EDITORIAL LAYOUT</text>
        <path d="M 520 42 C 565 42, 560 95, 600 95 M 520 148 C 565 148, 560 95, 600 95" fill="none" stroke="#22C55E" strokeWidth="5" strokeDasharray="480" strokeDashoffset={dash} />
        <g opacity={op}><rect x="600" y="55" width="180" height="80" rx="18" fill="#052E16" stroke="#22C55E" strokeWidth="4" /><text x="690" y="103" fill="#4ADE80" fontSize="24" fontWeight="900" textAnchor="middle">ZERO SLOP</text></g>
      </svg>
    </div>
  );
};
const ComplianceVis: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = interpolate(spring({ frame: Math.max(0, frame - 98), fps, config: { damping: 10, stiffness: 210 } }), [0, 1], [2.2, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'relative', marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {['Apple Privacy & ATT Verified', 'Google Play Data Safety Passed', '128 Rejection Traps Cleared'].map((item, idx) => {
        const st = 18 + idx * 24;
        const done = frame >= st;
        const op = interpolate(frame, [st - 8, st + 6], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div key={item} style={{ opacity: op, display: 'flex', alignItems: 'center', gap: 16, background: '#020617', border: `2px solid ${done ? accent : '#334155'}`, borderRadius: 16, padding: '14px 20px', fontSize: 27, fontWeight: 700, color: '#F8FAFC' }}>
            <span style={{ color: done ? accent : '#64748B', fontSize: 30 }}>{done ? '✔' : '○'}</span><span>{item}</span>
          </div>
        );
      })}
      {frame >= 98 && <div style={{ position: 'absolute', right: 14, bottom: -12, background: accent, color: '#020617', fontSize: 34, fontWeight: 900, padding: '10px 26px', borderRadius: 14, border: '4px solid #FFF', transform: `scale(${sc}) rotate(-8deg)` }}>STORE READY</div>}
    </div>
  );
};

const CliVis: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const cmd = '$ cli-anything wrap --all --agent-ready';
  const ch = Math.floor(interpolate(frame, [16, 75], [0, cmd.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ marginTop: 26 }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        {['Figma', 'Blender', 'Excel', 'Notion'].map((app, i) => (
          <div key={app} style={{ flex: 1, textAlign: 'center', background: '#1E293B', border: `2px solid ${accent}88`, borderRadius: 14, padding: '12px 8px', color: '#F8FAFC', fontSize: 25, fontWeight: 800, transform: `translateY(${interpolate(frame, [8 + i * 8, 28 + i * 8], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)` }}>{app}</div>
        ))}
      </div>
      <div style={{ background: '#020617', border: `2px solid ${accent}`, borderRadius: 18, padding: '20px 24px', fontFamily: 'monospace', fontSize: 25, color: '#E2E8F0' }}>
        <div style={{ color: accent, fontWeight: 800 }}>{cmd.slice(0, ch)}▌</div>
        {frame >= 80 && <div style={{ color: '#4ADE80', marginTop: 10 }}>✓ 4 GUI apps wrapped → JSON tools live</div>}
      </div>
    </div>
  );
};

export const RepoVisualizer: React.FC<{ rank: number; accent: string }> = ({ rank, accent }) =>
  rank === 1 ? <SuperpowersVis accent={accent} /> : rank === 2 ? <BugHunterVis accent={accent} /> : rank === 3 ? <DiagramVis accent={accent} /> : rank === 4 ? <ComplianceVis accent={accent} /> : rank === 5 ? <CliVis accent={accent} /> : null;
