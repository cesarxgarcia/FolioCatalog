"""Gate: every Figma node's box (get_metadata, absolute) against the element's box in Chrome. usage: geo.py [min_px]"""
import json, sys, os, subprocess, xml.etree.ElementTree as ET
here = os.path.dirname(os.path.abspath(__file__)); T = float(sys.argv[1]) if len(sys.argv) > 1 else 0.75
root = ET.fromstring(open(f'{here}/meta.xml').read())
fig = {}
GROUPS = set(json.load(open(f'{here}/groups.json')))
def walk(n, ox, oy, sec):
    a = n.attrib; x = ox + float(a['x']); y = oy + float(a['y'])
    fig[a['id']] = (x, y, float(a['width']), float(a['height']), n.tag, a.get('name', '')[:24], sec, a.get('hidden'))
    if a['id'] in GROUPS: x, y = ox, oy   # a group's children are reported relative to the group's parent frame
    for c in n: walk(c, x, y, sec)
y0 = 0
for c in root:
    a = c.attrib; walk(c, 0, 0, a['name'][:2])
r = json.loads(subprocess.run(['python3', f'{here}/cdp.py', '/tmp/claude-geo.png' if False else f'{here}/../tmp.png', f'{here}/geo.js'], capture_output=True, text=True).stdout)['geo.js']
rows = []; miss = 0
for i, f in fig.items():
    if i not in r: miss += 1; continue
    if f[4] == 'line' or f[7]: continue
    b = r[i][0]
    d = [b[0] - f[0], b[1] - f[1], b[2] - f[2], b[3] - f[3]]
    if abs(abs(d[0]) - f[2]) < 0.1 or abs(abs(d[1]) - f[3]) < 0.1: continue   # flipped / rotated: Figma reports the untransformed origin
    if max(abs(v) for v in d) >= T: rows.append((f[6], i, f[4], f[5], [round(v, 2) for v in d], [round(v, 1) for v in f[:4]], b[6]))
print(len(fig), 'figma nodes;', miss, 'not in page (inside display:contents or flattened);', len(rows), f'off by >= {T}px')
import collections
print(collections.Counter(x[0] for x in rows))
json.dump(rows, open(f'{here}/geo.json', 'w'))
for x in rows[:int(os.environ.get('N', 60))]: print(*x)
