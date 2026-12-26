import asyncio, json, math, os, subprocess
import edge_tts

FPS, VOICE, RATE = 30, "en-US-AndrewNeural", "+8%"
SCENES = [
    ("hook", "Stop scrolling. Five open-source GitHub repos just quietly upgraded what AI coding agents can do, and number four might literally save your next app launch."),
    ("repo1", "First up: Superpowers. Instead of letting your AI agent wing it and break your codebase, this skills framework forces a real engineering loop: plan, spec, build, and test."),
    ("repo2", "Second: Claude Bug Hunter. It loads eighty-eight red-team security skills and six hundred eighty-one real vulnerability patterns straight into your workflow, catching bugs before hackers do."),
    ("mid_cta", "Quick pause. Drop the word REPOS in the comments and I will send you every single link. Stick around, because the last three are pure gold."),
    ("repo3", "Number three: Diagram Design. Tired of ugly, tangled Mermaid charts? This gives your coding agent fifty-four editorial-grade SVG diagram templates that look straight out of a flagship keynote."),
    ("repo4", "Number four, the launch saver: App Store Compliance. It scans your project against one hundred twenty-eight Apple and Google Play rejection traps and privacy rules before reviewers ever see it."),
    ("repo5", "And number five: CLI Anything. It wraps everyday desktop and web software into clean command-line tools, so any AI agent can control apps that never even had an API."),
    ("outro", "Which one are you cloning first? Comment one through five, hit follow for daily dev drops, and replay if you missed a repo."),
]

def dur(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",p], text=True).strip())

async def main():
    os.makedirs("public/audio", exist_ok=True)
    tl = {}
    for sid, text in SCENES:
        out = f"public/audio/{sid}.mp3"
        try: comm = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
        except TypeError: comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        words = []
        with open(out, "wb") as f:
            async for ch in comm.stream():
                if ch["type"] == "audio": f.write(ch["data"])
                elif ch["type"] == "WordBoundary":
                    s, d = ch["offset"]/1e7, ch["duration"]/1e7
                    words.append({"text": ch["text"], "startFrame": max(0, round(s*FPS)), "endFrame": max(1, round((s+d)*FPS))})
        sec = dur(out)
        frames = math.ceil((sec + 0.45) * FPS)
        if not words:
            toks = text.split(); sp = max(1, frames - 12) / max(1, len(toks))
            words = [{"text": t, "startFrame": int(i*sp), "endFrame": int((i+1)*sp)} for i, t in enumerate(toks)]
        tl[sid] = {"audioFile": f"audio/{sid}.mp3", "durationInFrames": frames, "words": words}
        print(f"OK {sid}: {sec:.1f}s ({frames}f, {len(words)} words)")
    with open("src/timelineData.ts", "w") as f:
        f.write("export interface TimedWord { text: string; startFrame: number; endFrame: number; }\n")
        f.write("export interface SceneTiming { audioFile: string; durationInFrames: number; words: TimedWord[]; }\n")
        f.write(f"export const TIMELINE_DATA: Record<string, SceneTiming> = {json.dumps(tl, indent=2)};\n")
    print("=== STEP 4 DONE ===")

asyncio.run(main())
