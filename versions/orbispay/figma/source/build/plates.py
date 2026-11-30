"""Cut the page's images out of Figma's own section exports (download_assets, png, scale 1 and 2).
usage: python3 plates.py <export dir holding sNN.png and sNN@2.png>
Boxes are node bounds from the Figma file, in section coordinates (1x), rounded outward.
Holes are live text boxes that fall inside a plate; they are painted with the plate's own
background (sampled from the export at the given point) so no text stays in a render."""
import sys, os
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'img')
EXP = sys.argv[1]
PLATES = [
    # name, section, box (x, y, w, h), holes [(x, y, w, h)], hole colour sample point
    ('hero',      '01', (0, 0, 1920, 960), [], None),                     # 66:1334 hero / 07 Orbis
    ('flow1',     '04', (152, 168, 1025, 532), [(1084, 688, 101, 36)], (140, 650)),  # 5 views of Frame 78 (18:5062); hole: "3 views"
    ('flow2',     '05', (159, 162, 1011, 415), [], None),                 # Group 9 (18:5696)
    ('language',  '07', (0, 219, 1920, 608), [], None),                   # Frame 78 (20:5703)
    ('welcome',   '08', (72, 231, 589, 355), [], None),                   # Login (26:11682) + Line 14 (26:12189)
    ('employer',  '08', (725, 104, 774, 1648), [], None),                 # Frame 148 (26:12187) + Ellipse 9
    ('bank',      '09', (584, 112, 1173, 812), [], None),                 # Frame 153 (26:12612)
    ('settings',  '10', (80, 215, 375, 812), [], None),                   # Account / Settings (32:13084)
    ('transactions', '10', (1465, 215, 375, 812), [], None),              # Account / Transactions (32:13048)
    # the SF Pro "questionmark.circle" glyph (U+10005C) in 08's "Privacy-conscious decision" text;
    # SF Pro is not shipped, so its render sits over a slot in the live line (box from the export's ink)
    ('help-glyph', '08', (556, 1680, 23, 22), [], None),
    ('advancing', '11', (184, 348, 1189, 812), [], None),                 # three Advance views (32:13872, 32:13899, 32:13915)
]
for name, sec, (x, y, w, h), holes, pt in PLATES:
    for s, suf in ((1, '@1x'), (2, '')):
        im = Image.open(f'{EXP}/s{sec}{"@2" if s == 2 else ""}.png').convert('RGB')
        if holes:
            col = im.getpixel((pt[0] * s, pt[1] * s))
            for hx, hy, hw, hh in holes:
                im.paste(col, (hx * s, hy * s, (hx + hw) * s, (hy + hh) * s))
        c = im.crop((x * s, y * s, (x + w) * s, (y + h) * s))
        if s == 1: c.save(f'{OUT}/{name}{suf}.webp', lossless=True, method=6)  # 1x lossless: lossy webp halves chroma, which shows on the saturated UI colours
        else: c.save(f'{OUT}/{name}{suf}.webp', quality=90, method=6)
    print(name, sec, (x, y, w, h))
