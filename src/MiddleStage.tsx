import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VideoProps } from './Root';

const CL = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export const HookMiddle: React.FC<{ repos: VideoProps['repos'] }> = ({ repos }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pwr = Math.round(interpolate(frame, [15, 160], [18, 99], { easing: Easing.out(Easing.cubic), ...CL }));
  const pulse = 1 + Math.sin(frame / 6) * 0.03;
  return (
    <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 15 }}>
      <div style={{ background: 'rgba(15,23,42,0.92)', border: '2px solid #334155', borderRadius: 22, padding: '18px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 24, fontWeight: 800 }}>
          <span style={{ color: '#94A3B8' }}>AI AGENT CAPABILITY</span><span style={{ color: '#F59E0B' }}>{pwr}%</span>
        </div>
        <div style={{ height: 16, background: '#020617', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ width: `${pwr}%`, height: '100%', background: 'linear-gradient(90deg,#F59E0B,#EF4444,#A855F7)' }} />
        </div>
      </div>
      {repos.map((r, i) => {
        const s = spring({ frame: Math.max(0, frame - (14 + i * 14)), fps, config: { damping: 14, stiffness: 150 } });
        const x = interpolate(s, [0, 1], [i % 2 === 0 ? -110 : 110, 0], CL);
        const is4 = r.rank === 4;
        return (
          <div key={r.name} style={{ opacity: s, transform: `translateX(${x}px) scale(${is4 ? pulse : 1})`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: is4 ? 'rgba(16,185,129,0.2)' : 'rgba(15,23,42,0.92)', border: `2px solid ${is4 ? '#10B981' : `${r.accent}66`}`, borderRadius: 18, padding: '15px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ background: r.accent, color: '#020617', fontWeight: 900, fontSize: 25, padding: '5px 14px', borderRadius: 10 }}>#{r.rank}</span>
              <span style={{ color: '#FFF', fontSize: 29, fontWeight: 800 }}>{r.name}</span>
            </div>
            <span style={{ color: is4 ? '#4ADE80' : '#94A3B8', fontSize: 22, fontWeight: 800 }}>{is4 ? 'LAUNCH SAVER' : `${(r.stars / 1000).toFixed(0)}k ★`}</span>
          </div>
        );
      })}
    </div>
  );
};
export const MidCtaMiddle: React.FC<{ repos: VideoProps['repos'] }> = ({ repos }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14 } });
  const m2 = spring({ frame: Math.max(0, frame - 66), fps, config: { damping: 14 } });
  const typing = frame >= 36 && frame < 66;
  return (
    <div style={{ marginTop: 34, background: 'rgba(15,23,42,0.94)', border: '2px solid #38BDF866', borderRadius: 32, padding: 26, boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1E293B', paddingBottom: 14, marginBottom: 18 }}>
        <span style={{ color: '#F8FAFC', fontSize: 26, fontWeight: 800 }}>Instant Repo DM Bot</span>
        <span style={{ color: '#4ADE80', fontSize: 22, fontWeight: 800 }}>● ONLINE</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16, opacity: m1, transform: `translateY(${(1 - m1) * 30}px)` }}>
        <div style={{ background: '#0284C7', color: '#FFF', padding: '14px 24px', borderRadius: '22px 22px 4px 22px', fontSize: 28, fontWeight: 800 }}>REPOS</div>
      </div>
      {typing && (
        <div style={{ display: 'inline-flex', gap: 8, background: '#1E293B', padding: '14px 22px', borderRadius: 20, marginBottom: 14 }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 99, background: '#38BDF8', transform: `translateY(${Math.sin(frame / 3 + i) * 5}px)` }} />)}
        </div>
      )}
      {frame >= 66 && (
        <div style={{ opacity: m2, transform: `translateY(${(1 - m2) * 35}px)`, background: '#020617', border: '2px solid #1E293B', borderRadius: 22, padding: 20 }}>
          <div style={{ color: '#38BDF8', fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Here are all 5 GitHub links:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {repos.map((r, i) => {
              const show = interpolate(frame, [74 + i * 10, 84 + i * 10], [0, 1], CL);
              return (
                <div key={r.name} style={{ opacity: show, display: 'flex', justifyContent: 'space-between', background: '#0F172A', padding: '10px 16px', borderRadius: 12, borderLeft: `6px solid ${r.accent}` }}>
                  <span style={{ color: '#F8FAFC', fontSize: 23, fontWeight: 700 }}>github.com/{r.owner}/{r.name}</span>
                  <span style={{ color: r.accent, fontSize: 22, fontWeight: 900 }}>↗</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
const SuperpowersMiddle: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const logs = ['[PLAN] Mapped 14 files & deps', '[SPEC] API contract verified', '[BUILD] Modular auth built', '[TEST] 42/42 tests passed'];
  const pct = Math.round(interpolate(frame, [15, 165], [0, 100], CL));
  const dash = interpolate(frame, [15, 165], [283, 0], CL);
  return (
    <div style={{ marginTop: 26, display: 'flex', gap: 18, height: 420 }}>
      <div style={{ flex: 1.45, background: 'rgba(2,6,23,0.92)', border: `2px solid ${accent}66`, borderRadius: 26, padding: 24, fontFamily: 'monospace' }}>
        <div style={{ color: accent, fontSize: 23, fontWeight: 900, marginBottom: 16 }}>LIVE AGENT EXECUTION</div>
        {logs.map((line, i) => (
          <div key={line} style={{ opacity: interpolate(frame, [20 + i * 32, 34 + i * 32], [0, 1], CL), color: i === 3 ? '#4ADE80' : '#E2E8F0', fontSize: 22, marginBottom: 16, background: '#0F172A', padding: '12px 14px', borderRadius: 12, borderLeft: `4px solid ${i === 3 ? '#4ADE80' : accent}` }}>{line}</div>
        ))}
      </div>
      <div style={{ flex: 0.75, background: 'rgba(15,23,42,0.92)', border: '2px solid #334155', borderRadius: 26, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="160" height="160" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#1E293B" strokeWidth="12" />
          <circle cx="60" cy="60" r="45" fill="none" stroke={accent} strokeWidth="12" strokeDasharray="283" strokeDashoffset={dash} strokeLinecap="round" transform="rotate(-90 60 60)" />
          <text x="60" y="68" fill="#FFF" fontSize="26" fontWeight="900" textAnchor="middle">{pct}%</text>
        </svg>
        <div style={{ color: '#4ADE80', fontSize: 22, fontWeight: 900, marginTop: 18, textAlign: 'center' }}>ZERO BROKEN BUILDS</div>
      </div>
    </div>
  );
};
const BugHunterMiddle: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const deg = (frame * 5) % 360;
  const skills = Math.round(interpolate(frame, [10, 95], [0, 88], CL));
  const pats = Math.round(interpolate(frame, [15, 120], [0, 681], CL));
  const blips = [{ x: 75, y: 65, f: 40 }, { x: 185, y: 80, f: 65 }, { x: 165, y: 175, f: 90 }, { x: 80, y: 165, f: 110 }];
  const stats = [['RED-TEAM SKILLS', `${skills}`, accent], ['BUG PATTERNS', `${pats}`, '#FACC15'], ['EXPLOITS', frame > 110 ? '100% SAFE' : 'SCANNING', '#4ADE80']];
  return (
    <div style={{ marginTop: 26, display: 'flex', gap: 18, height: 420 }}>
      <div style={{ flex: 1, background: 'rgba(2,6,23,0.94)', border: `2px solid ${accent}66`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="260" viewBox="0 0 240 240">
          {[35, 70, 105].map((r) => <circle key={r} cx="120" cy="120" r={r} fill="none" stroke="#334155" strokeWidth="2" />)}
          <line x1="120" y1="15" x2="120" y2="225" stroke="#1E293B" strokeWidth="2" /><line x1="15" y1="120" x2="225" y2="120" stroke="#1E293B" strokeWidth="2" />
          <g transform={`rotate(${deg} 120 120)`}><path d="M120 120 L120 15 A105 105 0 0 1 195 46 Z" fill={`${accent}44`} /><line x1="120" y1="120" x2="120" y2="15" stroke={accent} strokeWidth="4" /></g>
          {blips.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={frame >= b.f ? 9 : 7} fill={frame >= b.f ? '#4ADE80' : accent} />)}
        </svg>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
        {stats.map(([l, v, c]) => (
          <div key={l} style={{ background: 'rgba(15,23,42,0.94)', border: `2px solid ${c}66`, borderRadius: 20, padding: '18px 22px' }}>
            <div style={{ color: '#94A3B8', fontSize: 20, fontWeight: 800 }}>{l}</div>
            <div style={{ color: c, fontSize: 38, fontWeight: 900, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
const DiagramMiddle: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [18, 125], [14, 88], { easing: Easing.inOut(Easing.cubic), ...CL });
  const dot = (frame * 5) % 140;
  return (
    <div style={{ marginTop: 26, height: 420, background: 'rgba(2,6,23,0.95)', border: `2px solid ${accent}66`, borderRadius: 26, overflow: 'hidden', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 22, fontWeight: 900 }}>
        <span style={{ color: '#4ADE80' }}>EDITORIAL SVG</span><span style={{ color: '#EF4444' }}>RAW MERMAID</span>
      </div>
      <svg width="100%" height="320" viewBox="0 0 860 320">
        <defs><clipPath id="cl"><rect x="0" y="0" width={8.6 * wipe} height="320" /></clipPath><clipPath id="cr"><rect x={8.6 * wipe} y="0" width={860 - 8.6 * wipe} height="320" /></clipPath></defs>
        <g clipPath="url(#cr)" opacity="0.55">
          <path d="M90 80 L430 240 L260 60 L740 260 L540 90 L180 250" fill="none" stroke="#EF4444" strokeWidth="4" strokeDasharray="10 8" />
          <rect x="520" y="190" width="210" height="62" fill="#1E293B" stroke="#64748B" /><text x="625" y="228" fill="#94A3B8" fontSize="22" textAnchor="middle">Tangled Graph</text>
        </g>
        <g clipPath="url(#cl)">
          <rect x="30" y="110" width="170" height="90" rx="18" fill="#0F172A" stroke={accent} strokeWidth="4" /><text x="115" y="163" fill="#FFF" fontSize="24" fontWeight="800" textAnchor="middle">CLIENT</text>
          <path d="M200 155 L340 155 M520 155 C570 155 570 80 630 80 M520 155 C570 155 570 230 630 230" fill="none" stroke={accent} strokeWidth="5" />
          <circle cx={200 + dot} cy="155" r="8" fill="#FFF" />
          <rect x="340" y="105" width="180" height="100" rx="20" fill="#0F172A" stroke="#A855F7" strokeWidth="4" /><text x="430" y="163" fill="#FFF" fontSize="24" fontWeight="900" textAnchor="middle">AI ENGINE</text>
          <rect x="630" y="40" width="195" height="78" rx="16" fill="#052E16" stroke="#4ADE80" strokeWidth="4" /><text x="727" y="87" fill="#4ADE80" fontSize="22" fontWeight="800" textAnchor="middle">KEYNOTE SVG</text>
          <rect x="630" y="190" width="195" height="78" rx="16" fill="#0F172A" stroke="#F59E0B" strokeWidth="4" /><text x="727" y="237" fill="#F59E0B" fontSize="22" fontWeight="800" textAnchor="middle">54 THEMES</text>
        </g>
        <line x1={8.6 * wipe} y1="0" x2={8.6 * wipe} y2="320" stroke="#FFF" strokeWidth="5" />
      </svg>
    </div>
  );
};
const ComplianceMiddle: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const rules = Math.round(interpolate(frame, [10, 125], [0, 128], CL));
  const dash = interpolate(frame, [10, 125], [377, 0], CL);
  const feed = ['5.1.1 Privacy Manifest OK', 'ATT Prompt Strings Verified', 'Play Data Safety Valid', 'Delete Account Route Live'];
  return (
    <div style={{ marginTop: 26, display: 'flex', gap: 18, height: 420 }}>
      <div style={{ flex: 0.9, background: 'rgba(15,23,42,0.94)', border: `2px solid ${accent}66`, borderRadius: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="200" height="200" viewBox="0 0 150 150">
          <circle cx="75" cy="75" r="60" fill="none" stroke="#1E293B" strokeWidth="14" />
          <circle cx="75" cy="75" r="60" fill="none" stroke={accent} strokeWidth="14" strokeDasharray="377" strokeDashoffset={dash} strokeLinecap="round" transform="rotate(-90 75 75)" />
          <text x="75" y="72" fill="#FFF" fontSize="34" fontWeight="900" textAnchor="middle">{rules}</text>
          <text x="75" y="98" fill="#94A3B8" fontSize="16" fontWeight="800" textAnchor="middle">OF 128 RULES</text>
        </svg>
        <div style={{ color: accent, fontSize: 23, fontWeight: 900, marginTop: 12 }}>iOS + PLAY GUARD</div>
      </div>
      <div style={{ flex: 1.2, background: 'rgba(2,6,23,0.94)', border: '2px solid #334155', borderRadius: 26, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        {feed.map((t, i) => {
          const ok = frame >= 24 + i * 24;
          return (
            <div key={t} style={{ opacity: ok ? 1 : 0.3, display: 'flex', alignItems: 'center', gap: 12, background: '#0F172A', padding: '14px 16px', borderRadius: 14, borderLeft: `5px solid ${ok ? accent : '#475569'}` }}>
              <span style={{ color: ok ? accent : '#64748B', fontSize: 24, fontWeight: 900 }}>{ok ? '✓' : '…'}</span>
              <span style={{ color: '#F8FAFC', fontSize: 22, fontWeight: 700 }}>{t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
const CliMiddle: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const t = (frame % 45) / 45;
  const nodes = [
    { name: 'FIGMA', cmd: '--export-svg', x: 140, y: 72, c: '#38BDF8' },
    { name: 'BLENDER', cmd: '--render-4k', x: 720, y: 72, c: '#F59E0B' },
    { name: 'EXCEL', cmd: '--pivot-csv', x: 140, y: 270, c: '#10B981' },
    { name: 'NOTION', cmd: '--sync-db', x: 720, y: 270, c: '#EC4899' },
  ];
  const pulse = 1 + Math.sin(frame / 6) * 0.06;
  return (
    <div style={{ marginTop: 26, height: 420, background: 'rgba(2,6,23,0.94)', border: `2px solid ${accent}66`, borderRadius: 26, padding: 18 }}>
      <svg width="100%" height="360" viewBox="0 0 860 340">
        {nodes.map((n, i) => {
          const px = 430 + (n.x - 430) * ((t + i * 0.25) % 1);
          const py = 170 + (n.y - 170) * ((t + i * 0.25) % 1);
          return (
            <g key={n.name}>
              <line x1="430" y1="170" x2={n.x} y2={n.y} stroke={`${n.c}66`} strokeWidth="4" strokeDasharray="8 6" />
              <circle cx={px} cy={py} r="9" fill="#FFF" />
              <rect x={n.x - 105} y={n.y - 42} width="210" height="84" rx="18" fill="#0F172A" stroke={n.c} strokeWidth="3" />
              <text x={n.x} y={n.y - 4} fill="#FFF" fontSize="24" fontWeight="900" textAnchor="middle">{n.name}</text>
              <text x={n.x} y={n.y + 24} fill={n.c} fontSize="18" fontFamily="monospace" fontWeight="700" textAnchor="middle">{n.cmd}</text>
            </g>
          );
        })}
        <g transform={`translate(430 170) scale(${pulse}) translate(-430 -170)`}>
          <circle cx="430" cy="170" r="66" fill="#1E1B4B" stroke={accent} strokeWidth="5" />
          <text x="430" y="164" fill="#FFF" fontSize="24" fontWeight="900" textAnchor="middle">AI AGENT</text>
          <text x="430" y="190" fill={accent} fontSize="17" fontWeight="800" textAnchor="middle">UNIVERSAL CLI</text>
        </g>
      </svg>
    </div>
  );
};
export const OutroMiddle: React.FC<{ repos: VideoProps['repos'] }> = ({ repos }) => {
  const frame = useCurrentFrame();
  const votes = [32, 21, 16, 44, 27];
  const pulse = 1 + Math.sin(frame / 7) * 0.03;
  return (
    <div style={{ marginTop: 28, background: 'rgba(15,23,42,0.94)', border: '2px solid #A855F766', borderRadius: 26, padding: 24 }}>
      <div style={{ color: '#E2E8F0', fontSize: 25, fontWeight: 900, marginBottom: 16 }}>LIVE DEV VOTE — PICK YOUR #1</div>
      {repos.map((r, i) => {
        const w = interpolate(frame, [10 + i * 8, 65 + i * 8], [0, votes[i] * 2], { easing: Easing.out(Easing.cubic), ...CL });
        return (
          <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <span style={{ color: r.accent, fontSize: 24, fontWeight: 900, width: 42 }}>#{r.rank}</span>
            <div style={{ flex: 1, height: 22, background: '#020617', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: `${w}%`, height: '100%', background: r.accent, borderRadius: 99 }} />
            </div>
            <span style={{ color: '#FFF', fontSize: 22, fontWeight: 800, width: 58 }}>{Math.round(w / 2)}%</span>
          </div>
        );
      })}
      <div style={{ marginTop: 18, textAlign: 'center', background: '#A855F7', color: '#020617', fontSize: 28, fontWeight: 900, padding: '14px 20px', borderRadius: 16, transform: `scale(${pulse})` }}>COMMENT 1–5 • FOLLOW FOR DAILY DROPS</div>
    </div>
  );
};

export const RepoMiddle: React.FC<{ rank: number; accent: string }> = ({ rank, accent }) =>
  rank === 1 ? <SuperpowersMiddle accent={accent} /> : rank === 2 ? <BugHunterMiddle accent={accent} /> : rank === 3 ? <DiagramMiddle accent={accent} /> : rank === 4 ? <ComplianceMiddle accent={accent} /> : rank === 5 ? <CliMiddle accent={accent} /> : null;
