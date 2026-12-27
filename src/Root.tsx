import React from 'react';
import { CalculateMetadataFunction, Composition } from 'remotion';
import { z } from 'zod';
import { REEL01_TIMELINE } from './reel01Timeline';
import { Reel01Video } from './Reel01';

const WordSchema = z.object({ text: z.string(), startFrame: z.number(), endFrame: z.number() });
const TimingSchema = z.object({ audioFile: z.string(), durationInFrames: z.number(), words: z.array(WordSchema) });
const Reel01Schema = z.object({ stars: z.number(), timeline: z.record(z.string(), TimingSchema) });
type R01 = z.infer<typeof Reel01Schema>;

const calcReel01: CalculateMetadataFunction<R01> = async ({ props }) => {
  let stars = props.stars;
  try {
    const r = await fetch('https://api.github.com/repos/kalil0321/reverse-api-engineer', { headers: { Accept: 'application/vnd.github+json' } });
    if (r.ok) { const d = await r.json(); if (typeof d.stargazers_count === 'number') stars = d.stargazers_count; }
  } catch {}
  const total = ['hook', 'capture', 'output', 'cta'].reduce((s, k) => s + (props.timeline[k]?.durationInFrames ?? 180), 0);
  return { durationInFrames: total, fps: 30, width: 1080, height: 1920, props: { ...props, stars } };
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Reel01" component={Reel01Video} schema={Reel01Schema} defaultProps={{ stars: 13100, timeline: REEL01_TIMELINE }} calculateMetadata={calcReel01} fps={30} width={1080} height={1920} durationInFrames={960} />
);
