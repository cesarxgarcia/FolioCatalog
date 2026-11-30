#!/usr/bin/env python3
"""diff.py build.png ref.png [tag] -> per-section diff % (>24 on any channel), max channel delta, heatmaps.
ref.png is Figma's 1x render of 20:38979 (get_screenshot, 1920 x 8511), composited on white."""
import sys, os
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
SECS = [("01 hero",0,960),("02 desc",960,738),("03 requirements",1698,1229),("04 first steps",2927,997),
        ("05 progress",3924,1032),("06 color",4956,1040),("07 fine tuning",5996,1128),("08 final",7124,1387)]
b = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(int)
r = Image.open(sys.argv[2]).convert("RGBA"); bg = Image.new("RGBA", r.size, (255,255,255,255)); bg.alpha_composite(r)
ref = np.asarray(bg.convert("RGB")).astype(int)
tag = sys.argv[3] if len(sys.argv) > 3 else "x"
out = os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), "heat"); os.makedirs(out, exist_ok=True)
tot = 0; totpx = 0
for i, (name, y, h) in enumerate(SECS):
    bb = b[y:y+h]; rr = ref[y:y+h]
    d = np.abs(bb - rr).max(2); bad = d > 24
    tot += bad.sum(); totpx += bad.size
    print(f"{name:18s} diff {bad.mean()*100:6.3f}%  max {d.max():3d}  mean {np.abs(bb-rr).mean():.3f}")
    hm = (rr * 0.35 + 165).astype(np.uint8); hm[bad] = [255, 0, 0]
    Image.fromarray(hm).save(f"{out}/{tag}_{i+1:02d}.png")
print(f"{'whole page':18s} diff {tot/totpx*100:6.3f}%")
