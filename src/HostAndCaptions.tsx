import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TimedWord } from './timelineData';

export type HostPose = 'shocked' | 'pointing' | 'think' | 'present' | 'three' | 'shrug';

export const KineticCaptions: React.FC<{ words: TimedWord[]; accent: string }> = ({ words, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!words.length) return null;
  const active = words.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame + 4);
  const idx = active !== -1 ? active : Math.max(0, words.reduce((a, w, i) => (frame >= w.startFrame ? i : a), 0));
  const start = Math.floor(idx / 3) * 3;
  return (
    <div style={{ position: 'absolute', bottom: 440, left: 56, right: 115, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
      {words.slice(start, start + 3).map((w, i) => {
        const cur = frame >= w.startFrame && frame <= w.endFrame + 3;
        const pop = spring({ frame: Math.max(0, frame - w.startFrame), fps, config: { damping: 14, stiffness: 220, mass: 0.6 } });
        const sc = cur ? interpolate(pop, [0, 1], [0.86, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
        return (
          <span key={`${start + i}-${w.text}`} style={{ padding: '10px 22px', borderRadius: 18, backgroundColor: cur ? accent : 'rgba(2,6,23,0.86)', color: cur ? '#020617' : '#F8FAFC', fontSize: 48, fontWeight: 900, textTransform: 'uppercase', transform: `scale(${sc})`, border: cur ? '3px solid #FFF' : '2px solid rgba(148,163,184,0.3)', boxShadow: cur ? `0 12px 32px ${accent}66` : '0 8px 24px rgba(0,0,0,0.65)' }}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

export const HostStage: React.FC<{ pose: HostPose; accent: string; words: TimedWord[]; center?: boolean }> = ({ pose, accent, words, center }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ent = spring({ frame, fps, config: { damping: 16, stiffness: 125 } });
  const enterY = interpolate(ent, [0, 1], [150, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const speaking = words.some((w) => frame >= w.startFrame && frame <= w.endFrame);
  const mouth = speaking && Math.floor(frame / 4) % 2 === 0 ? 2 : 1;
  const floatY = Math.sin(frame / 15) * 6;
  const sc = (center ? 1.15 : 1) + (speaking ? ((Math.sin(frame * 0.85) + 1) * 0.015) : 0);
  return (
    <div style={{ position: 'absolute', bottom: 48, left: center ? '50%' : 24, width: 460, height: 390, transform: `${center ? 'translateX(-50%) ' : ''}translateY(${enterY + floatY}px) scale(${sc})`, pointerEvents: 'none' }}>
      <Img src={staticFile(`host/${pose}_${mouth}.png`)} style={{ width: '100%', height: '100%', objectFit: 'contain', filter: `drop-shadow(0 0 22px ${accent}99) drop-shadow(0 16px 24px rgba(0,0,0,0.7))` }} />
    </div>
  );
};
