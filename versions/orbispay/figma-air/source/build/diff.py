"""Per-section diff of the page capture against Figma's 1x renders (ref/NN.png). usage: diff.py build.png [heatdir]"""
import sys, os
from PIL import Image
import numpy as np
H = [960, 810, 1475, 1460, 1616, 1528, 1883, 2481, 1856, 1891, 2248]
T = 24
here = os.path.dirname(os.path.abspath(__file__))
build = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int)
heat = sys.argv[2] if len(sys.argv) > 2 else None
if heat: os.makedirs(heat, exist_ok=True)
tb = tt = 0; y = 0
print(f"{'sec':5}{'diff%>24':>10}{'maxD':>6}{'meanD':>8}{'>8 %':>8}")
for i, h in enumerate(H):
    n = f'{i+1:02d}'
    ref = Image.open(f'{here}/../ref/{n}.png').convert('RGBA')
    bg = Image.new('RGBA', ref.size, (255, 255, 255, 255)); bg.alpha_composite(ref)
    r = np.asarray(bg.convert('RGB')).astype(int); b = build[y:y + h]
    d = np.abs(b - r).max(axis=2); bad = d > T
    tb += bad.sum(); tt += bad.size
    print(f"{n:5}{100 * bad.mean():10.3f}{d.max():6d}{d.mean():8.3f}{100 * (d > 8).mean():8.3f}")
    if heat:
        hm = (r.mean(axis=2) * 0.25 + 190).astype(np.uint8); hm = np.stack([hm] * 3, axis=2)
        hm[(d > 8) & ~bad] = [255, 190, 0]; hm[bad] = [255, 0, 0]
        Image.fromarray(hm).save(f"{heat}/{n}.png")
        Image.fromarray(b.astype(np.uint8)).save(f"{heat}/{n}-build.png")
    y += h
print(f"all {100 * tb / tt:.3f}%")
