import os, glob, shutil, math
from collections import deque
from PIL import Image

os.makedirs("public/host_orig", exist_ok=True)
files = sorted(glob.glob("public/host/*.png"))
print(f"Found {len(files)} PNG(s)")
for path in files:
    name = os.path.basename(path)
    bak = os.path.join("public/host_orig", name)
    if not os.path.exists(bak): shutil.copy2(path, bak)
    img = Image.open(bak).convert("RGBA")
    if img.width > 900:
        img = img.resize((900, int(img.height * 900 / img.width)), Image.LANCZOS)
    w, h = img.size
    px = img.load()
    if sum(1 for c in (px[0,0], px[w-1,0], px[0,h-1], px[w-1,h-1]) if c[3] < 20) >= 2:
        img.save(path); print("OK transparent:", name); continue
    bg = px[0,0][:3]
    is_cream = bg[0] > 185 and bg[1] > 180 and bg[2] > 165
    is_black = bg[0] < 22 and bg[1] < 22 and bg[2] < 22
    if not (is_cream or is_black):
        img.save(path); print("SKIP:", name, bg); continue
    th = 50 if is_cream else 28
    vis = bytearray(w * h)
    q = deque([(x, 0) for x in range(w)] + [(x, h-1) for x in range(w)] + [(0, y) for y in range(h)] + [(w-1, y) for y in range(h)])
    while q:
        x, y = q.popleft()
        i = y * w + x
        if vis[i]: continue
        r, g, b, a = px[x, y]
        if a < 20 or math.dist((r, g, b), bg) <= th:
            vis[i] = 1; px[x, y] = (r, g, b, 0)
            if x > 0: q.append((x-1, y))
            if x+1 < w: q.append((x+1, y))
            if y > 0: q.append((x, y-1))
            if y+1 < h: q.append((x, y+1))
    img.save(path); print("CLEANED:", name)
