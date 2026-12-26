import math, os, struct, wave

SR = 44100
def save(path, vals):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "w") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(max(-0.98, min(0.98, v)) * 32767)) for v in vals))

def gen(dur, fn):
    return [fn(i / SR, i / (SR * dur)) for i in range(int(SR * dur))]

save("public/sfx/whoosh.wav", gen(0.35, lambda t, p: (0.45*math.sin(2*math.pi*(140+900*p*p)*t)+0.25*math.sin(3.8*math.pi*(140+900*p*p)*t))*(math.sin(math.pi*p)**1.5)*0.7))
save("public/sfx/pop.wav", gen(0.12, lambda t, p: math.sin(2*math.pi*(420+680*p)*t)*math.exp(-t*32)*0.75))
save("public/sfx/impact.wav", gen(0.45, lambda t, p: (math.sin(2*math.pi*(150*math.exp(-t*8)+42)*t)*0.8+math.exp(-t*90)*0.5)*math.exp(-t*7.5)))
save("public/sfx/chime.wav", gen(0.55, lambda t, p: (0.5*math.sin(2*math.pi*880*t)+0.35*math.sin(2*math.pi*1318.5*t)+0.25*math.sin(2*math.pi*1760*t))*math.exp(-t*5.2)*0.6))
save("public/sfx/scan.wav", gen(0.50, lambda t, p: math.sin(2*math.pi*(520+240*math.sin(12*math.pi*t))*t)*math.sin(math.pi*p)*0.35))

bs = 60.0 / 112.0
bass = [55.0, 55.0, 65.41, 73.42]
pads = [(220,261.63,329.63),(174.61,220,261.63),(196,246.94,293.66),(164.81,196,246.94)]
def groove(t, _):
    bp = (t / bs) % 4.0; bi = int((t / bs) // 4) % 4; sb = t % bs
    k = 0.0
    if bp < 0.2 or 2.0 <= bp < 2.2:
        kt = bp if bp < 1.0 else bp - 2.0
        k = math.sin(2*math.pi*(120*math.exp(-kt*22)+46)*kt)*math.exp(-kt*16)*0.45
    b = math.sin(2*math.pi*bass[bi]*t)*math.exp(-(t%(bs/2))*5.5)*0.26
    c = pads[bi]
    p = (math.sin(2*math.pi*c[0]*t)+math.sin(2*math.pi*c[1]*t)+math.sin(2*math.pi*c[2]*t))*0.055
    h = math.sin(2*math.pi*6400*t)*math.exp(-(sb-bs*0.48)*70)*0.12 if bs*0.48 < sb < bs*0.56 else 0.0
    return k + b + p + h

save("public/audio/groove_bg.wav", gen(bs * 16, groove))
print("SFX OK")
