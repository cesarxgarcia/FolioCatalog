"""Per-section diff of the page capture against Figma's render of the frame (get_screenshot, 1x).
usage: python3 diff.py build.png figma.png [heatmap dir]"""
import sys, os
from PIL import Image
import numpy as np
H = [960, 810, 963, 772, 808, 944, 1075, 1897, 1112, 1107, 1376]
NAMES = ['hero', 'intro', 'suite', 'flow1', 'flow2', 'onb0', 'language', 'onb1', 'onb2', 'onb3', 'advancing']
T = 24
build = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int)
ref = np.asarray(Image.open(sys.argv[2]).convert('RGB')).astype(int)
heat = sys.argv[3] if len(sys.argv) > 3 else None
if heat: os.makedirs(heat, exist_ok=True)
tot_bad = tot = 0; y = 0
print(f"{'sec':12}{'diff%>24':>10}{'maxD':>6}{'meanD':>8}{'>8 %':>8}")
for n, h in zip(NAMES, H):
    b, r = build[y:y + h], ref[y:y + h]
    d = np.abs(b - r).max(axis=2)
    bad = d > T
    tot_bad += bad.sum(); tot += bad.size
    print(f"{n:12}{100 * bad.mean():10.3f}{d.max():6d}{d.mean():8.3f}{100 * (d > 8).mean():8.3f}")
    if heat:
        hm = (r.mean(axis=2) * 0.25 + 190).astype(np.uint8)
        hm = np.stack([hm] * 3, axis=2)
        hm[(d > 8) & ~bad] = [255, 190, 0]; hm[bad] = [255, 0, 0]
        Image.fromarray(hm).save(f"{heat}/{n}.png")
    y += h
print(f"all {100 * tot_bad / tot:.3f}%")
