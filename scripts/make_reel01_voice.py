import asyncio, json, math, os, subprocess, edge_tts

VOICE = "en-US-AndrewNeural"
SCENES = [
  ("hook", "Writing brittle web scrapers wastes hours. This free GitHub repo reverse-engineers any website into a typed API client for your AI agent."),
  ("capture", "Point Reverse API Engineer at a site. It watches live network traffic, decodes hidden endpoints, and maps auth headers automatically."),
  ("output", "Instead of broken CSS selectors, Claude Code and Cursor get clean TypeScript functions you can call in one command."),
  ("cta", "Comment API and I will send you the GitHub link. Save this before your next scraping task.")
]
async def main():
  os.makedirs("public/audio", exist_ok=True)
  out = {}
  for k, txt in SCENES:
    mp3 = f"public/audio/r01_{k}.mp3"
    try: c = edge_tts.Communicate(txt, VOICE, rate="+8%", boundary="WordBoundary")
    except TypeError: c = edge_tts.Communicate(txt, VOICE, rate="+8%")
    words = []
    with open(mp3, "wb") as f:
      async for ch in c.stream():
        if ch["type"] == "audio": f.write(ch["data"])
        elif ch["type"] == "WordBoundary":
          s = round((ch["offset"] / 1e7) * 30)
          e = max(s + 2, round(((ch["offset"] + ch["duration"]) / 1e7) * 30))
          words.append({"text": ch["text"], "startFrame": s, "endFrame": e})
    dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",mp3]).decode().strip())
    fr = math.ceil((dur + 0.3) * 30)
    out[k] = {"audioFile": f"audio/r01_{k}.mp3", "durationInFrames": fr, "words": words}
    print(f"OK {k}: {dur:.1f}s ({fr}f, {len(words)} words)")
  open("src/reel01Timeline.ts", "w").write("import { SceneTiming } from './timelineData';\nexport const REEL01_TIMELINE: Record<string, SceneTiming> = " + json.dumps(out, indent=2) + ";\n")
  print(f"=== REEL 01 VOICE DONE ({sum(v['durationInFrames'] for v in out.values())}f) ===")

asyncio.run(main())
