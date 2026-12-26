import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, Series, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { VideoProps } from './Root';
import { HostPose, HostStage, KineticCaptions } from './HostAndCaptions';
import { RepoVisualizer } from './RepoVisuals';
import { HookMiddle, MidCtaMiddle, OutroMiddle, RepoMiddle } from './MiddleStage';
import { AnimatedGridBackdrop, FLASH_PRE_FRAMES, FLASH_TOTAL_FRAMES, LightFlashOverlay, TerminalBar, WhipDirection, WhipPanWrapper } from './Transitions';
import { SceneTiming } from './timelineData';

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`);
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const HookScene: React.FC<{ repos: VideoProps['repos']; timing: SceneTiming; outDirection?: WhipDirection }> = ({ repos, timing, outDirection }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const punch = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const push = interpolate(frame, [0, timing.durationInFrames], [1, 1.06], CLAMP);
  const sc = interpolate(punch, [0, 1], [0.78, 1], CLAMP);
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={0} durationInFrames={20}><Audio src={staticFile('sfx/impact.wav')} volume={0.75} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} outDirection={outDirection}>
        <AnimatedGridBackdrop accent="#F59E0B" />
        <div style={{ padding: 58, transform: `scale(${push})`, transformOrigin: 'center 35%' }}>
          <TerminalBar command="gh trending --agents --top 5" accent="#F59E0B" />
          <div style={{ marginTop: 32, textAlign: 'center', transform: `scale(${sc})` }}>
            <div style={{ display: 'inline-block', background: '#F59E0B', color: '#020617', fontWeight: 900, fontSize: 32, padding: '12px 30px', borderRadius: 999, letterSpacing: 1.5, marginBottom: 28 }}>STOP SCROLLING • AI DEV DROPS</div>
            <h1 style={{ color: '#FFF', fontSize: 100, lineHeight: 1.05, margin: 0, fontWeight: 900 }}>5 GitHub Repos</h1>
            <p style={{ color: '#FDE68A', fontSize: 44, fontWeight: 700, marginTop: 22 }}>#4 Can Literally Save Your Launch</p>
          </div>
          <HookMiddle repos={repos} />
        </div>
        <KineticCaptions words={timing.words} accent="#F59E0B" />
        <HostStage pose="shocked" accent="#F59E0B" words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
const RepoScene: React.FC<{ repo: VideoProps['repos'][number]; timing: SceneTiming; pose: HostPose; inDirection?: WhipDirection; outDirection?: WhipDirection }> = ({ repo, timing, pose, inDirection, outDirection }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cs = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 15, stiffness: 130 } });
  const cy = interpolate(cs, [0, 1], [110, 0], CLAMP);
  const stars = Math.round(interpolate(frame, [8, 52], [0, repo.stars], { easing: Easing.out(Easing.cubic), ...CLAMP }));
  const prog = interpolate(frame, [0, timing.durationInFrames], [0, 100], CLAMP);
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={repo.rank === 2 ? 12 : 24} durationInFrames={20}><Audio src={staticFile(repo.rank === 2 ? 'sfx/scan.wav' : 'sfx/pop.wav')} volume={0.55} /></Sequence>
      {(repo.rank === 2 || repo.rank === 4) && <Sequence from={100} durationInFrames={22}><Audio src={staticFile('sfx/impact.wav')} volume={0.7} /></Sequence>}
      <WhipPanWrapper durationInFrames={timing.durationInFrames} inDirection={inDirection} outDirection={outDirection}>
        <AnimatedGridBackdrop accent={repo.accent} />
        <div style={{ padding: 58 }}>
          <TerminalBar command={`git clone ${repo.owner}/${repo.name}`} accent={repo.accent} />
          <div style={{ marginTop: 26, height: 10, borderRadius: 999, background: '#1E293B', overflow: 'hidden' }}><div style={{ width: `${prog}%`, height: '100%', background: repo.accent }} /></div>
          <div style={{ marginTop: 22, background: 'rgba(15,23,42,0.94)', border: `3px solid ${repo.accent}`, borderRadius: 34, padding: 32, transform: `translateY(${cy}px)`, boxShadow: '0 24px 64px rgba(0,0,0,0.55)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ background: repo.accent, color: '#020617', fontSize: 38, fontWeight: 900, padding: '10px 26px', borderRadius: 18 }}>#{repo.rank} OF 5</span>
              <span style={{ color: '#FACC15', fontSize: 38, fontWeight: 900 }}>★ {fmt(stars)}</span>
            </div>
            <div style={{ color: '#94A3B8', fontSize: 30, marginTop: 22, fontFamily: 'monospace' }}>{repo.owner} /</div>
            <h2 style={{ color: '#FFF', fontSize: 64, margin: '4px 0 10px', lineHeight: 1.06, fontWeight: 900 }}>{repo.name}</h2>
            <div style={{ color: repo.accent, fontSize: 33, fontWeight: 800 }}>{repo.tagline}</div>
            <RepoVisualizer rank={repo.rank} accent={repo.accent} />
          </div>
          <RepoMiddle rank={repo.rank} accent={repo.accent} />
        </div>
        <KineticCaptions words={timing.words} accent={repo.accent} />
        <HostStage pose={pose} accent={repo.accent} words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
const MidCtaScene: React.FC<{ repos: VideoProps['repos']; timing: SceneTiming; inDirection?: WhipDirection; outDirection?: WhipDirection }> = ({ repos, timing, inDirection, outDirection }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 12, stiffness: 180 } });
  const sc = interpolate(pop, [0, 1], [0.82, 1], CLAMP);
  const typed = Math.floor(interpolate(frame, [16, 42], [0, 5], CLAMP));
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={4} durationInFrames={25}><Audio src={staticFile('sfx/chime.wav')} volume={0.75} /></Sequence>
      <Sequence from={42} durationInFrames={14}><Audio src={staticFile('sfx/pop.wav')} volume={0.7} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} inDirection={inDirection} outDirection={outDirection}>
        <AnimatedGridBackdrop accent="#38BDF8" />
        <div style={{ padding: 54, marginTop: 24, textAlign: 'center', transform: `scale(${sc})` }}>
          <div style={{ color: '#38BDF8', fontSize: 36, fontWeight: 900, letterSpacing: 2 }}>WANT ALL 5 GITHUB LINKS?</div>
          <h2 style={{ color: '#FFF', fontSize: 82, lineHeight: 1.1, margin: '18px 0 38px', fontWeight: 900 }}>Comment Below</h2>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 22, background: '#0F172A', border: '4px solid #38BDF8', borderRadius: 999, padding: '20px 34px', boxShadow: '0 0 50px rgba(56,189,248,0.45)' }}>
            <span style={{ color: '#FFF', fontSize: 52, fontWeight: 900, letterSpacing: 4, minWidth: 230 }}>“{'REPOS'.slice(0, typed)}”</span>
            <span style={{ background: '#38BDF8', color: '#020617', fontWeight: 900, fontSize: 34, padding: '12px 26px', borderRadius: 999 }}>SEND</span>
          </div>
          <p style={{ color: '#CBD5E1', fontSize: 36, fontWeight: 700, marginTop: 36 }}>Stay tuned — the last 3 are pure gold.</p>
          <div style={{ textAlign: 'left' }}><MidCtaMiddle repos={repos} /></div>
        </div>
        <KineticCaptions words={timing.words} accent="#38BDF8" />
        <HostStage pose="present" accent="#38BDF8" words={timing.words} center />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
const OutroScene: React.FC<{ repos: VideoProps['repos']; timing: SceneTiming; inDirection?: WhipDirection }> = ({ repos, timing, inDirection }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Audio src={staticFile(timing.audioFile)} />
      <Sequence from={4} durationInFrames={25}><Audio src={staticFile('sfx/chime.wav')} volume={0.7} /></Sequence>
      <WhipPanWrapper durationInFrames={timing.durationInFrames} inDirection={inDirection}>
        <AnimatedGridBackdrop accent="#A855F7" />
        <div style={{ padding: 54, marginTop: 24 }}>
          <h2 style={{ color: '#FFF', fontSize: 72, textAlign: 'center', margin: '0 0 30px', fontWeight: 900 }}>Which One First?</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            {repos.map((r, i) => {
              const x = interpolate(frame, [i * 5, 16 + i * 5], [-80, 0], { easing: Easing.out(Easing.cubic), ...CLAMP });
              const op = interpolate(frame, [i * 5, 14 + i * 5], [0, 1], CLAMP);
              return (
                <div key={r.name} style={{ opacity: op, transform: `translateX(${x}px)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(15,23,42,0.92)', borderLeft: `10px solid ${r.accent}`, borderRadius: 18, padding: '12px 22px' }}>
                  <span style={{ color: '#FFF', fontSize: 34, fontWeight: 800 }}>#{r.rank} {r.name}</span>
                  <span style={{ color: '#FACC15', fontSize: 30, fontWeight: 800 }}>★ {fmt(r.stars)}</span>
                </div>
              );
            })}
          </div>
          <OutroMiddle repos={repos} />
        </div>
        <KineticCaptions words={timing.words} accent="#A855F7" />
        <HostStage pose="shrug" accent="#A855F7" words={timing.words} />
      </WhipPanWrapper>
    </AbsoluteFill>
  );
};
export const TrendingReposProVideo: React.FC<VideoProps> = ({ repos, timeline }) => {
  const { durationInFrames } = useVideoConfig();
  const cfgs: { k: string; next: string; dir: WhipDirection }[] = [
    { k: 'hook', next: repos[0].accent, dir: 'left' },
    { k: 'repo1', next: repos[1].accent, dir: 'right' },
    { k: 'repo2', next: '#38BDF8', dir: 'up' },
    { k: 'mid_cta', next: repos[2].accent, dir: 'left' },
    { k: 'repo3', next: repos[3].accent, dir: 'right' },
    { k: 'repo4', next: repos[4].accent, dir: 'left' },
    { k: 'repo5', next: '#A855F7', dir: 'up' },
  ];
  let cur = 0;
  const cuts = cfgs.map((c) => { cur += timeline[c.k].durationInFrames; return { cut: cur, accent: c.next, dir: c.dir }; });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      <Audio
        src={staticFile('audio/groove_bg.wav')}
        loop
        volume={(f) => Math.min(
          interpolate(f, [0, 20], [0, 0.14], CLAMP),
          interpolate(f, [durationInFrames - 30, durationInFrames], [0.14, 0], CLAMP)
        )}
      />
      <Series>
        <Series.Sequence durationInFrames={timeline.hook.durationInFrames}><HookScene repos={repos} timing={timeline.hook} outDirection="left" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.repo1.durationInFrames}><RepoScene repo={repos[0]} timing={timeline.repo1} pose="pointing" inDirection="left" outDirection="right" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.repo2.durationInFrames}><RepoScene repo={repos[1]} timing={timeline.repo2} pose="think" inDirection="right" outDirection="up" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.mid_cta.durationInFrames}><MidCtaScene repos={repos} timing={timeline.mid_cta} inDirection="up" outDirection="left" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.repo3.durationInFrames}><RepoScene repo={repos[2]} timing={timeline.repo3} pose="three" inDirection="left" outDirection="right" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.repo4.durationInFrames}><RepoScene repo={repos[3]} timing={timeline.repo4} pose="shocked" inDirection="right" outDirection="left" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.repo5.durationInFrames}><RepoScene repo={repos[4]} timing={timeline.repo5} pose="present" inDirection="left" outDirection="up" /></Series.Sequence>
        <Series.Sequence durationInFrames={timeline.outro.durationInFrames}><OutroScene repos={repos} timing={timeline.outro} inDirection="up" /></Series.Sequence>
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
