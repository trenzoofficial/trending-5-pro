ms = open("src/MiddleStage.tsx").read()
for fn in ["HookMiddle","MidCtaMiddle","SuperpowersMiddle","BugHunterMiddle","DiagramMiddle","ComplianceMiddle","CliMiddle","OutroMiddle","RepoMiddle"]:
    assert ms.count(f"const {fn}") == 1, f"Duplicate/missing: {fn}"

p = "src/Video.tsx"
s = open(p).read()
reps = [
    ("import { RepoVisualizer } from './RepoVisuals';",
     "import { RepoVisualizer } from './RepoVisuals';\nimport { HookMiddle, MidCtaMiddle, OutroMiddle, RepoMiddle } from './MiddleStage';"),
    ("const HookScene: React.FC<{ timing: SceneTiming; outDirection?: WhipDirection }> = ({ timing, outDirection }) => {",
     "const HookScene: React.FC<{ repos: VideoProps['repos']; timing: SceneTiming; outDirection?: WhipDirection }> = ({ repos, timing, outDirection }) => {"),
    ("marginTop: 145, textAlign: 'center'", "marginTop: 32, textAlign: 'center'"),
    ("#4 Can Literally Save Your Launch</p>\n          </div>",
     "#4 Can Literally Save Your Launch</p>\n          </div>\n          <HookMiddle repos={repos} />"),
    ("marginTop: 44, background: 'rgba(15,23,42,0.94)', border: `3px solid ${repo.accent}`, borderRadius: 38, padding: 44,",
     "marginTop: 22, background: 'rgba(15,23,42,0.94)', border: `3px solid ${repo.accent}`, borderRadius: 34, padding: 32,"),
    ("<RepoVisualizer rank={repo.rank} accent={repo.accent} />\n          </div>",
     "<RepoVisualizer rank={repo.rank} accent={repo.accent} />\n          </div>\n          <RepoMiddle rank={repo.rank} accent={repo.accent} />"),
]
reps += [
    ("const MidCtaScene: React.FC<{ timing: SceneTiming; inDirection?: WhipDirection; outDirection?: WhipDirection }> = ({ timing, inDirection, outDirection }) => {",
     "const MidCtaScene: React.FC<{ repos: VideoProps['repos']; timing: SceneTiming; inDirection?: WhipDirection; outDirection?: WhipDirection }> = ({ repos, timing, inDirection, outDirection }) => {"),
    ("padding: 64, marginTop: 130, textAlign: 'center'", "padding: 54, marginTop: 24, textAlign: 'center'"),
    ("Stay tuned — the last 3 are pure gold.</p>",
     "Stay tuned — the last 3 are pure gold.</p>\n          <div style={{ textAlign: 'left' }}><MidCtaMiddle repos={repos} /></div>"),
    ("padding: 58, marginTop: 64", "padding: 54, marginTop: 24"),
    ("padding: '18px 26px'", "padding: '12px 22px'"),
    ("          </div>\n        </div>\n        <KineticCaptions words={timing.words} accent=\"#A855F7\"",
     "          </div>\n          <OutroMiddle repos={repos} />\n        </div>\n        <KineticCaptions words={timing.words} accent=\"#A855F7\""),
    ("<HookScene timing={timeline.hook}", "<HookScene repos={repos} timing={timeline.hook}"),
    ("<MidCtaScene timing={timeline.mid_cta}", "<MidCtaScene repos={repos} timing={timeline.mid_cta}"),
]
if "MiddleStage" not in s:
    for old, new in reps:
        assert old in s, f"Missing: {old[:35]}"
        s = s.replace(old, new, 1)
    open(p, "w").write(s)
print("=== WIRED OK ===")
