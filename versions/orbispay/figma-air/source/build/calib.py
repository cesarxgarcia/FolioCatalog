"""Baseline calibration. Chrome and Figma round a text line's baseline differently for some font / size / line-height
pairs (whole-pixel steps). For each text style on the page, measure the vertical offset of the build against Figma's
render on up to 6 of its text nodes and keep it when they agree. Output: calib.json {data-k: px to move down}."""
import json, os, sys, statistics, collections
from PIL import Image
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
H = [960, 810, 1475, 1460, 1616, 1528, 1883, 2481, 1856, 1891, 2248]
rows = json.load(open(f'{here}/calib_probe.json'))
build = Image.open(f'{here}/../out1.png').convert('L')
ref = Image.new('L', (1920, sum(H)), 255); y = 0
for i, h in enumerate(H):
    r = Image.open(f'{here}/../ref/{i+1:02d}.png').convert('RGBA'); bg = Image.new('RGBA', r.size, (255, 255, 255, 255)); bg.alpha_composite(r)
    ref.paste(bg.convert('L'), (0, y)); y += h
U = 4; M = 10   # 0.25px steps, +-2.5px
def measure(x, y, w, h):
    x, y, w, h = int(x) - 1, int(y) - 2, int(w) + 3, int(h) + 4
    if x < 3 or y < 3 or x + w > 1917 or y + h > sum(H) - 3: return None
    R = np.asarray(ref.crop((x, y, x + w, y + h)).resize((w * U, h * U), Image.BICUBIC)).astype(float)
    if R.std() < 4: return None
    B = np.asarray(build.crop((x - 3, y - 3, x + w + 3, y + h + 3)).resize(((w + 6) * U, (h + 6) * U), Image.BICUBIC)).astype(float)
    best = None; o = 3 * U
    for dy in range(-M, M + 1):
        for dx in range(-4, 5):
            s = np.abs(B[o + dy:o + dy + h * U, o + dx:o + dx + w * U] - R).mean()
            if best is None or s < best[0]: best = (s, dx / U, dy / U)
    s0 = np.abs(B[o:o + h * U, o:o + w * U] - R).mean()
    return best[2], best[1], s0, best[0]
by = collections.defaultdict(list)
for k, key, x, y, w, h, fs in rows: by[key].append((w * h, k, x, y, w, h, fs))
out = {}; report = []; per = 0
for key, items in by.items():
    if items[0][6] < 8: continue
    items.sort(reverse=True); ms = {}
    for a, k, x, y, w, h, fs in items:
        m = measure(x, y, min(w, 700), min(h, 160))
        if m and (m[3] < m[2] * 0.6 + 0.3 or abs(m[0]) < 0.3): ms[k] = m
    if not ms: continue
    dys = [m[0] for m in ms.values()]; med = statistics.median(dys)
    agree = sum(1 for d in dys if abs(d - med) <= 0.25) >= max(1, len(dys) * 0.6)
    style_fix = -round(med) if agree and abs(med) >= 0.75 else 0
    report.append((key, len(items), [round(d, 2) for d in dys][:8], style_fix))
    for a, k, *_ in items:
        if k in ms:   # this node's own measurement: the rounding depends on where the node sits, not only on its style
            if abs(ms[k][0]) >= 0.75: out[k] = -round(ms[k][0]); per += 1
        elif style_fix: out[k] = style_fix
json.dump(out, open(f'{here}/calib.json', 'w'))
print(len(out), 'text nodes shifted a whole pixel (', per, 'on their own measurement ) across', len(report), 'styles')
