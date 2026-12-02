"""Sub-pixel offset of the build against Figma in a region. usage: shift.py NN x y w h [NN x y w h ...]
prints dx, dy (build minus Figma, px; 0.25 steps) and residual before/after."""
import sys, os
from PIL import Image
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    ref = Image.open(f'{here}/../ref/{n}.png').convert('RGBA'); bg = Image.new('RGBA', ref.size, (255, 255, 255, 255)); bg.alpha_composite(ref)
    return bg.convert('L'), Image.open(f'{here}/../heat/{n}-build.png').convert('L')
a = sys.argv[1:]
for k in range(0, len(a), 5):
    n = a[k]; x, y, w, h = map(int, a[k + 1:k + 5]); r, b = load(n); U = 4; M = 3 * U
    R = np.asarray(r.crop((x, y, x + w, y + h)).resize((w * U, h * U), Image.BICUBIC)).astype(float)
    B = np.asarray(b.crop((x - 3, y - 3, x + w + 3, y + h + 3)).resize(((w + 6) * U, (h + 6) * U), Image.BICUBIC)).astype(float)
    best = None
    for dy in range(-M, M + 1):
        for dx in range(-M, M + 1):
            s = np.abs(B[M + dy:M + dy + h * U, M + dx:M + dx + w * U] - R).mean()
            if best is None or s < best[0]: best = (s, dx, dy)
    s0 = np.abs(B[M:M + h * U, M:M + w * U] - R).mean()
    print(f'{n} ({x},{y},{w},{h}): dx {best[1] / U:+.2f} dy {best[2] / U:+.2f}  residual {s0:.2f} -> {best[0]:.2f}')
