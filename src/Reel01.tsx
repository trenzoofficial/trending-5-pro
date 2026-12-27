import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, Series, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HostStage, KineticCaptions } from './HostAndCaptions';
import { AnimatedGridBackdrop, FLASH_PRE_FRAMES, FLASH_TOTAL_FRAMES, LightFlashOverlay, TerminalBar, WhipDirection, WhipPanWrapper } from './Transitions';
import { SceneTiming } from './timelineData';

export type Reel01Props = { stars: number; timeline: Record<string, SceneTiming> };
const CL = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`);
const BOX = (b: string) => ({ background: '#0B1120', border: `3px solid ${b}`, borderRadius: 26, padding: 26, boxShadow: '0 18px 46px rgba(0,0,0,0.65)' });
const STAGE = { position: 'relative' as const, zIndex: 10, padding: '52px 54px' };
const HookScene: React.FC<{ stars: number; timing: SceneTiming }> = ({ stars, timing }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ok = f >= 58;
  const okS = spring({ frame: Math.max(0, f - 58), fps, config: { damping: 12, stiffness: 180 } });
  const sh = !ok && f > 22 ? Math.sin(f * 2.5) * 6 : 0;
  const st = Math.round(interpolate(f, [6, 46], [0, stars], { easing: Easing.out(Easing.cubic), ...CL }));
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={0} durationInFrames={20}><Audio src={staticFile('sfx/impact.wav')} volume={0.72} /></Sequence>
      <Sequence from={58} durationInFrames={16}><Audio src={staticFile('sfx/pop.wav')} volume={0.65} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} outDirection="left">
        <AnimatedGridBackdrop accent="#38BDF8" />
        <div style={STAGE}>
          <TerminalBar command="npx reverse-api-engineer" accent="#38BDF8" />
          <div style={{ ...BOX('#38BDF8'), marginTop: 26 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 900 }}>
              <span style={{ color: '#38BDF8' }}>FREE GITHUB REPO</span><span style={{ color: '#FACC15' }}>★ {fmt(st)}</span>
            </div>
            <h1 style={{ color: '#FFF', fontSize: 54, margin: '10px 0 6px', fontWeight: 900 }}>reverse-api-engineer</h1>
            <div style={{ color: '#CBD5E1', fontSize: 27, fontWeight: 700 }}>Turn Any Website Into a Typed API Client</div>
          </div>
          <div style={{ ...BOX('#EF4444'), marginTop: 24, transform: `translateX(${sh}px)` }}>
            <div style={{ color: '#F87171', fontSize: 25, fontWeight: 900 }}>OLD: CSS SCRAPER — {f > 26 ? '403 BROKEN' : 'RUNNING...'}</div>
            <div style={{ marginTop: 10, fontFamily: 'monospace', fontSize: 23, color: '#FCA5A5' }}>querySelector('div.x9 &gt; span') // NULL</div>
          </div>
          <div style={{ ...BOX(ok ? '#22C55E' : '#334155'), marginTop: 22, opacity: interpolate(okS, [0, 1], [0.3, 1], CL), transform: `scale(${interpolate(okS, [0, 1], [0.92, 1], CL)})` }}>
            <div style={{ color: '#4ADE80', fontSize: 25, fontWeight: 900 }}>NEW: TYPED API CLIENT — ✓ 200 OK</div>
            <div style={{ marginTop: 10, fontFamily: 'monospace', fontSize: 23, color: '#86EFAC' }}>await siteApi.getPricing() // CLEAN JSON</div>
          </div>
        </div>
        <KineticCaptions words={timing.words} accent="#38BDF8" />
        <HostStage pose="shocked" accent="#38BDF8" words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
const CaptureScene: React.FC<{ timing: SceneTiming }> = ({ timing }) => {
  const f = useCurrentFrame();
  const deg = (f * 6) % 360;
  const p = (f % 36) / 36;
  const eps = [
    ['GET', '/v2/pricing', '200 OK', '#38BDF8', 22],
    ['POST', '/v2/auth/token', 'AUTH MAPPED', '#F59E0B', 62],
    ['GET', '/v2/users?limit=50', 'TYPED SCHEMA', '#22C55E', 102],
  ] as const;
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={16} durationInFrames={20}><Audio src={staticFile('sfx/scan.wav')} volume={0.55} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} inDirection="left" outDirection="right">
        <AnimatedGridBackdrop accent="#06B6D4" />
        <div style={STAGE}>
          <TerminalBar command="reverse-api capture https://target.io" accent="#06B6D4" />
          <div style={{ ...BOX('#06B6D4'), marginTop: 26 }}>
            <div style={{ color: '#22D3EE', fontSize: 24, fontWeight: 900, marginBottom: 10 }}>LIVE NETWORK DECODER</div>
            <svg width="100%" height="230" viewBox="0 0 860 230">
              <line x1="190" y1="115" x2="670" y2="115" stroke="#06B6D466" strokeWidth="6" strokeDasharray="12 8" />
              <circle cx={190 + p * 480} cy="115" r="11" fill="#FFF" />
              <circle cx={190 + ((p + 0.5) % 1) * 480} cy="115" r="9" fill="#22D3EE" />
              <rect x="20" y="65" width="175" height="100" rx="20" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
              <text x="107" y="123" fill="#FFF" fontSize="26" fontWeight="900" textAnchor="middle">BROWSER</text>
              <g transform={`rotate(${deg} 430 115)`}><circle cx="430" cy="115" r="68" fill="#020617" stroke="#06B6D4" strokeWidth="6" strokeDasharray="24 14" /></g>
              <text x="430" y="123" fill="#22D3EE" fontSize="22" fontWeight="900" textAnchor="middle">DECODER</text>
              <rect x="665" y="65" width="175" height="100" rx="20" fill="#052E16" stroke="#22C55E" strokeWidth="4" />
              <text x="752" y="123" fill="#4ADE80" fontSize="26" fontWeight="900" textAnchor="middle">API SPEC</text>
            </svg>
          </div>
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {eps.map(([m, path, st, c, at]) => (
              <div key={path} style={{ ...BOX(f >= at ? c : '#1E293B'), padding: '18px 22px', opacity: interpolate(f, [at - 8, at + 8], [0.25, 1], CL), display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'monospace', fontSize: 24, fontWeight: 800, color: '#FFF' }}><b style={{ color: c }}>{m}</b> {path}</span>
                <span style={{ color: c, fontSize: 20, fontWeight: 900 }}>{f >= at ? `✓ ${st}` : '...'}</span>
              </div>
            ))}
          </div>
        </div>
        <KineticCaptions words={timing.words} accent="#06B6D4" />
        <HostStage pose="pointing" accent="#06B6D4" words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
const OutputScene: React.FC<{ timing: SceneTiming }> = ({ timing }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = [
    "export const siteApi = createClient('target.io');",
    "export async function getPricing(): Promise<Plan[]>",
    "export async function listUsers(limit = 50)",
    "// ✓ Typed SDK • Zero CSS selectors",
  ];
  const ready = f >= 74;
  const pop = spring({ frame: Math.max(0, f - 74), fps, config: { damping: 12, stiffness: 190 } });
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={18} durationInFrames={16}><Audio src={staticFile('sfx/pop.wav')} volume={0.6} /></Sequence>
      <Sequence from={74} durationInFrames={24}><Audio src={staticFile('sfx/chime.wav')} volume={0.7} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} inDirection="right" outDirection="up">
        <AnimatedGridBackdrop accent="#22C55E" />
        <div style={STAGE}>
          <TerminalBar command="claude 'run siteApi.getPricing()'" accent="#22C55E" />
          <div style={{ ...BOX('#22C55E'), marginTop: 26, fontFamily: 'monospace' }}>
            <div style={{ color: '#4ADE80', fontSize: 24, fontWeight: 900, marginBottom: 14 }}>GENERATED TYPESCRIPT SDK</div>
            {lines.map((ln, i) => {
              const st = 10 + i * 16;
              const ch = Math.floor(interpolate(f, [st, st + 20], [0, ln.length], CL));
              return (
                <div key={i} style={{ fontSize: 22, lineHeight: 1.6, color: i === 3 ? '#4ADE80' : '#F8FAFC', fontWeight: i === 3 ? 800 : 600, minHeight: 36 }}>
                  {ln.slice(0, ch)}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 18 }}>
            {[['CLAUDE CODE', '#F59E0B'], ['CURSOR AGENT', '#38BDF8']].map(([name, c]) => (
              <div key={name} style={{ ...BOX(ready ? c : '#334155'), flex: 1, textAlign: 'center', transform: `scale(${ready ? interpolate(pop, [0, 1], [0.92, 1], CL) : 0.96})` }}>
                <div style={{ color: c, fontSize: 26, fontWeight: 900 }}>{name}</div>
                <div style={{ color: ready ? '#4ADE80' : '#94A3B8', fontSize: 22, fontWeight: 800, marginTop: 8 }}>{ready ? '✓ 1-CMD READY' : 'LINKING...'}</div>
              </div>
            ))}
          </div>
        </div>
        <KineticCaptions words={timing.words} accent="#22C55E" />
        <HostStage pose="present" accent="#22C55E" words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
const CtaScene: React.FC<{ stars: number; timing: SceneTiming }> = ({ stars, timing }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = interpolate(spring({ frame: Math.max(0, f - 6), fps, config: { damping: 12, stiffness: 180 } }), [0, 1], [0.88, 1], CL);
  const typed = Math.floor(interpolate(f, [14, 34], [0, 3], CL));
  const pulse = 1 + Math.sin(f / 6) * 0.03;
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={4} durationInFrames={24}><Audio src={staticFile('sfx/chime.wav')} volume={0.7} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} inDirection="up">
        <AnimatedGridBackdrop accent="#38BDF8" />
        <div style={STAGE}>
          <TerminalBar command="kalil0321/reverse-api-engineer" accent="#38BDF8" />
          <div style={{ ...BOX('#38BDF8'), marginTop: 36, textAlign: 'center', transform: `scale(${sc})` }}>
            <div style={{ color: '#FACC15', fontSize: 30, fontWeight: 900 }}>★ {fmt(stars)} • OPEN SOURCE</div>
            <h2 style={{ color: '#FFF', fontSize: 64, margin: '18px 0 26px', fontWeight: 900 }}>Want the Repo?</h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 20, background: '#020617', border: '4px solid #38BDF8', borderRadius: 999, padding: '18px 34px', transform: `scale(${pulse})` }}>
              <span style={{ color: '#FFF', fontSize: 48, fontWeight: 900, letterSpacing: 4 }}>“{'API'.slice(0, typed)}”</span>
              <span style={{ background: '#38BDF8', color: '#020617', fontSize: 30, fontWeight: 900, padding: '10px 24px', borderRadius: 999 }}>COMMENT</span>
            </div>
            <div style={{ color: '#94A3B8', fontSize: 28, fontWeight: 800, marginTop: 26 }}>Save before your next scraping task</div>
          </div>
        </div>
        <KineticCaptions words={timing.words} accent="#38BDF8" />
        <HostStage pose="pointing" accent="#38BDF8" words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
export const Reel01Video: React.FC<Reel01Props> = ({ stars, timeline }) => {
  const { durationInFrames } = useVideoConfig();
  const cfgs: { k: string; next: string; dir: WhipDirection }[] = [
    { k: 'hook', next: '#06B6D4', dir: 'left' },
    { k: 'capture', next: '#22C55E', dir: 'right' },
    { k: 'output', next: '#38BDF8', dir: 'up' },
  ];
  let cur = 0;
  const cuts = cfgs.map((c) => { cur += timeline[c.k].durationInFrames; return { cut: cur, accent: c.next, dir: c.dir }; });
  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      <Audio src={staticFile('audio/groove_bg.wav')} loop volume={(f) => Math.min(interpolate(f, [0, 18], [0, 0.13], CL), interpolate(f, [durationInFrames - 24, durationInFrames], [0.13, 0], CL))} />
      <Series>
        <Series.Sequence durationInFrames={timeline.hook.durationInFrames}><HookScene stars={stars} timing={timeline.hook} /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.capture.durationInFrames}><CaptureScene timing={timeline.capture} /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.output.durationInFrames}><OutputScene timing={timeline.output} /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.cta.durationInFrames}><CtaScene stars={stars} timing={timeline.cta} /></Series.Sequence>
      </Series>
      {cuts.map((c, i) => (
        <React.Fragment key={i}>
          <Sequence from={Math.max(0, c.cut - FLASH_PRE_FRAMES)} durationInFrames={FLASH_TOTAL_FRAMES}><LightFlashOverlay accent={c.accent} direction={c.dir} /></Sequence>
          <Sequence from={Math.max(0, c.cut - 4)} durationInFrames={16}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.62} /></Sequence>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
