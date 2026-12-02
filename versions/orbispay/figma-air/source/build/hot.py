"""Where the build really differs (not antialiasing fringe): box-blur both, diff, list the hottest 48px cells.
usage: hot.py [sections...]"""
import sys, os
from PIL import Image, ImageFilter
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
H = [960, 810, 1475, 1460, 1616, 1528, 1883, 2481, 1856, 1891, 2248]
full = Image.open(f'{here}/../out1.png').convert('RGB')
want = sys.argv[1:] or [f'{i+1:02d}' for i in range(11)]
y = 0; tot = 0
for i, h in enumerate(H):
    n = f'{i+1:02d}'
    if n in want:
        ref = Image.open(f'{here}/../ref/{n}.png').convert('RGBA'); bg = Image.new('RGBA', ref.size, (255, 255, 255, 255)); bg.alpha_composite(ref)
        r = np.asarray(bg.convert('RGB').filter(ImageFilter.BoxBlur(2))).astype(int)
        b = np.asarray(full.crop((0, y, 1920, y + h)).filter(ImageFilter.BoxBlur(2))).astype(int)
        d = np.abs(r - b).max(axis=2); bad = d > 20
        C = 48; cells = []
        for cy in range(0, h, C):
            for cx in range(0, 1920, C):
                s = bad[cy:cy + C, cx:cx + C].sum()
                if s > 12: cells.append((int(s), cx, cy, int(d[cy:cy + C, cx:cx + C].max())))
        cells.sort(reverse=True)
        print(n, f'blurred diff {100 * bad.mean():.3f}%  hot cells {len(cells)}:', ' '.join(f'({cx},{cy}):{s}/{m}' for s, cx, cy, m in cells[:14]))
    y += h
