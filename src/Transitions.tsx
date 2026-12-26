import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export type WhipDirection = 'left' | 'right' | 'up';
export const WHIP_IN_FRAMES = 8;
export const WHIP_OUT_FRAMES = 6;
export const FLASH_PRE_FRAMES = 5;
export const FLASH_POST_FRAMES = 9;
export const FLASH_TOTAL_FRAMES = FLASH_PRE_FRAMES + FLASH_POST_FRAMES;

export const WhipPanWrapper: React.FC<{
  durationInFrames: number;
  inDirection?: WhipDirection;
  outDirection?: WhipDirection;
  children: React.ReactNode;
}> = ({ durationInFrames, inDirection, outDirection, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  let tx = 0, ty = 0, sx = 1, sy = 1, sk = 0, blur = 0;

  if (inDirection && frame < WHIP_IN_FRAMES) {
    const p = interpolate(frame, [0, WHIP_IN_FRAMES], [0, 1], { easing: Easing.out(Easing.exp), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const rem = 1 - p;
    if (inDirection === 'left') { tx = width * rem; sx = 1 + 0.18 * rem; sk = -8 * rem; }
    else if (inDirection === 'right') { tx = -width * rem; sx = 1 + 0.18 * rem; sk = 8 * rem; }
    else { ty = height * 0.65 * rem; sy = 1 + 0.16 * rem; }
    blur = interpolate(rem, [0, 1], [0, 14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  }

  const outStart = Math.max(WHIP_IN_FRAMES, durationInFrames - WHIP_OUT_FRAMES);
  if (outDirection && frame >= outStart) {
    const p = interpolate(frame, [outStart, durationInFrames], [0, 1], { easing: Easing.in(Easing.exp), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    if (outDirection === 'left') { tx = -width * p; sx = 1 + 0.18 * p; sk = 8 * p; }
    else if (outDirection === 'right') { tx = width * p; sx = 1 + 0.18 * p; sk = -8 * p; }
    else { ty = -height * 0.65 * p; sy = 1 + 0.16 * p; }
    blur = interpolate(p, [0, 1], [0, 16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  }

  return (
    <AbsoluteFill style={{ transform: `translate3d(${tx}px,${ty}px,0) scale(${sx},${sy}) skewX(${sk}deg)`, filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : 'none' }}>
      {children}
    </AbsoluteFill>
  );
};
export const LightFlashOverlay: React.FC<{ accent: string; direction: WhipDirection }> = ({ accent, direction }) => {
  const frame = useCurrentFrame();
  const intensity = frame <= FLASH_PRE_FRAMES
    ? interpolate(frame, [0, FLASH_PRE_FRAMES], [0, 1], { easing: Easing.in(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : interpolate(frame, [FLASH_PRE_FRAMES, FLASH_TOTAL_FRAMES], [1, 0], { easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sweep = interpolate(frame, [0, FLASH_TOTAL_FRAMES], [-1, 1], { easing: Easing.out(Easing.quad), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sc = interpolate(intensity, [0, 1], [0.4, 1.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const vert = direction === 'up';
  const ox = direction === 'left' ? -sweep * 420 : direction === 'right' ? sweep * 420 : 0;
  const oy = vert ? -sweep * 650 : 0;
  const core = interpolate(intensity, [0.55, 1], [0, 0.55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <AbsoluteFill style={{ opacity: intensity * 0.85, background: `radial-gradient(circle at 50% 45%, #FFF 0%, ${accent}CC 38%, transparent 78%)` }} />
      <AbsoluteFill style={{ opacity: core, backgroundColor: '#FFF' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: vert ? 280 : 1400, height: vert ? 1400 : 240, borderRadius: 999, opacity: intensity * 0.92, background: `linear-gradient(${vert ? '180deg' : '90deg'}, transparent 0%, ${accent} 32%, #FFF 50%, ${accent} 68%, transparent 100%)`, filter: 'blur(24px)', transform: `translate(-50%,-50%) translate3d(${ox}px,${oy}px,0) scale(${sc})` }} />
    </AbsoluteFill>
  );
};
export const AnimatedGridBackdrop: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 1.2) % 60;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 18%, ${accent}26 0%, #090E1A 58%, #020617 100%)` }}>
      <div style={{ position: 'absolute', inset: -60, backgroundImage: 'radial-gradient(rgba(148,163,184,0.16) 2px, transparent 2px)', backgroundSize: '48px 48px', transform: `translateY(${driftY}px)` }} />
    </AbsoluteFill>
  );
};

export const TerminalBar: React.FC<{ command: string; accent: string }> = ({ command, accent }) => (
  <div style={{ background: 'rgba(15,23,42,0.94)', border: `2px solid ${accent}88`, borderRadius: 22, padding: '14px 24px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
      <span style={{ color: accent, fontSize: 24, fontWeight: 900, letterSpacing: 2.5 }}>● AI PULSE TEXAS</span>
      <span style={{ color: '#94A3B8', fontSize: 19, fontWeight: 800, letterSpacing: 1.5 }}>GITHUB DROPS</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'monospace', fontSize: 25, whiteSpace: 'nowrap', overflow: 'hidden' }}>
      <span style={{ color: '#22C55E', fontWeight: 900 }}>$</span>
      <span style={{ color: '#F8FAFC', fontWeight: 700 }}>{command}</span>
    </div>
  </div>
);
