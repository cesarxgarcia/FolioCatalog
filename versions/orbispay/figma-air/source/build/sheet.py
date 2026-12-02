"""sheet.py out.png  NN x y w h ...  -> one image: for each region Figma (left) | build (right)"""
import sys, os
from PIL import Image, ImageDraw
a = sys.argv[2:]; tiles = []
for k in range(0, len(a), 5):
    n = a[k]; x, y, w, h = map(int, a[k + 1:k + 5])
    r = Image.open(f'ref/{n}.png').convert('RGBA'); bg = Image.new('RGBA', r.size, (255, 255, 255, 255)); bg.alpha_composite(r)
    r = bg.convert('RGB').crop((x, y, x + w, y + h)); b = Image.open(f'heat/{n}-build.png').crop((x, y, x + w, y + h))
    t = Image.new('RGB', (w * 2 + 6, h + 14), (255, 0, 255)); t.paste(r, (0, 14)); t.paste(b, (w + 6, 14))
    ImageDraw.Draw(t).text((2, 1), f'{n} {x},{y}', fill=(255, 255, 255)); tiles.append(t)
W = max(t.width for t in tiles); Hh = sum(t.height + 4 for t in tiles)
im = Image.new('RGB', (W, Hh), (40, 40, 40)); yy = 0
for t in tiles: im.paste(t, (0, yy)); yy += t.height + 4
im.save(sys.argv[1]); print(im.size)
