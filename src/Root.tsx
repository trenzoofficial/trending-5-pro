import React from 'react';
import { CalculateMetadataFunction, Composition } from 'remotion';
import { z } from 'zod';
import { TIMELINE_DATA } from './timelineData';
import { TrendingReposProVideo } from './Video';

const WordSchema = z.object({ text: z.string(), startFrame: z.number(), endFrame: z.number() });
const TimingSchema = z.object({ audioFile: z.string(), durationInFrames: z.number(), words: z.array(WordSchema) });
const RepoSchema = z.object({ rank: z.number(), owner: z.string(), name: z.string(), tagline: z.string(), stars: z.number(), accent: z.string() });

export const VideoSchema = z.object({
  repos: z.array(RepoSchema),
  timeline: z.record(z.string(), TimingSchema),
});
export type VideoProps = z.infer<typeof VideoSchema>;

const defaultProps: VideoProps = {
  repos: [
    { rank: 1, owner: 'obra', name: 'superpowers', tagline: 'Disciplined Agentic Skills Framework', stars: 342000, accent: '#F59E0B' },
    { rank: 2, owner: 'elementalsouls', name: 'Claude-BugHunter', tagline: '88 Red-Team Skills & 681 Bug Patterns', stars: 40200, accent: '#EF4444' },
    { rank: 3, owner: 'cathrynlavery', name: 'diagram-design', tagline: '54 Editorial HTML & SVG Diagrams', stars: 84100, accent: '#38BDF8' },
    { rank: 4, owner: 'mjmirza', name: 'app-store-compliance', tagline: '128 App Store & Play Store Guards', stars: 12000, accent: '#10B981' },
    { rank: 5, owner: 'HKUDS', name: 'CLI-Anything', tagline: 'Make Any Software Agent-Native', stars: 75200, accent: '#A855F7' },
  ],
  timeline: TIMELINE_DATA,
};

const calculateMetadata: CalculateMetadataFunction<VideoProps> = async ({ props }) => {
  const repos = await Promise.all(props.repos.map(async (r) => {
    try {
      const res = await fetch(`https://api.github.com/repos/${r.owner}/${r.name}`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return r;
      const d = await res.json();
      return { ...r, stars: typeof d.stargazers_count === 'number' ? d.stargazers_count : r.stars };
    } catch { return r; }
  }));
  const keys = ['hook', 'repo1', 'repo2', 'mid_cta', 'repo3', 'repo4', 'repo5', 'outro'];
  const total = keys.reduce((s, k) => s + (props.timeline[k]?.durationInFrames ?? 180), 0);
  return { durationInFrames: total, fps: 30, width: 1080, height: 1920, props: { ...props, repos } };
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Trending5Pro" component={TrendingReposProVideo} schema={VideoSchema} defaultProps={defaultProps} calculateMetadata={calculateMetadata} fps={30} width={1080} height={1920} durationInFrames={2410} />
);
