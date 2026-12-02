"""Text set in Publico / Produkt (licensed, not on this machine): take Figma's own vector outlines of those layers.
Each screen was exported once as SVG (ol/<frame>.svg); every text layer is one <path> there. Match each text node to
its path by Figma's render bounds and write build/outlines.json {node id: {svg, w, h}} (svg viewBox = the node's box)."""
import json, re, os, xml.etree.ElementTree as ET
here = os.path.dirname(os.path.abspath(__file__))
rows = json.load(open(f'{here}/oltext.json'))
NS = '{http://www.w3.org/2000/svg}'
def bbox(d):
    xs, ys = [], []; cur = [0, 0]
    for cmd, args in re.findall(r'([MLCHVZQSTAmlchvzqsta])([^MLCHVZQSTAmlchvzqsta]*)', d):
        n = [float(x) for x in re.findall(r'-?\d*\.?\d+(?:e-?\d+)?', args)]
        assert cmd in 'MLCHVZQ', cmd
        if cmd == 'H': xs += n; cur[0] = n[-1]
        elif cmd == 'V': ys += n; cur[1] = n[-1]
        elif n: xs += n[0::2]; ys += n[1::2]; cur = [n[-2], n[-1]]
    return min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)
out = {}; miss = []
for f in sorted(os.listdir(f'{here}/../ol')):
    t = open(f'{here}/../ol/{f}').read(); root = ET.fromstring(t)
    bgr = [e for e in root.iter(NS + 'rect') if e.attrib.get('width') == '1920'][0]
    ox, oy = -float(bgr.attrib['x']), -float(bgr.attrib['y'])       # the frame's origin inside the folio frame
    W, H = float(root.attrib['width']), float(root.attrib['height'])
    paths = []
    def walk(e, inherited):
        tr = e.attrib.get('transform')
        if e.tag in (NS + 'defs', NS + 'mask', NS + 'clipPath'): return
        if e.tag == NS + 'path' and 'd' in e.attrib and not tr and not inherited:
            try: paths.append((bbox(e.attrib['d']), e))
            except AssertionError: pass
        for c in e: walk(c, inherited or bool(tr))
    walk(root, False)
    for nid, font, size, bx, by, bw, bh, rb, chars in rows:
        if not rb or not (ox - 2 <= bx <= ox + W and oy - 2 <= by <= oy + H): continue
        tx, ty, tw_, th = rb[0] - ox, rb[1] - oy, rb[2], rb[3]
        best = min(paths, key=lambda p: abs(p[0][0] - tx) + abs(p[0][1] - ty) + abs(p[0][2] - tw_) + abs(p[0][3] - th))
        err = abs(best[0][0] - tx) + abs(best[0][1] - ty) + abs(best[0][2] - tw_) + abs(best[0][3] - th)
        if err > 1.2: miss.append((nid, chars, round(err, 2))); continue
        # the path's own `opacity` is the layer opacity, which the element already carries
        e = best[1]; attrs = ' '.join(f'{k}="{v}"' for k, v in e.attrib.items() if k in ('d', 'fill', 'fill-rule', 'clip-rule', 'fill-opacity'))
        assert not e.attrib.get('fill', '').startswith('url('), nid
        svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{bw}" height="{bh}" viewBox="{bx - ox:g} {by - oy:g} {bw} {bh}" overflow="visible" fill="none"><path {attrs}/></svg>'
        out[nid] = dict(svg=svg, w=bw, h=bh, font=font, chars=chars)
json.dump(out, open(f'{here}/outlines.json', 'w'))
print(len(out), 'outlined of', len(rows), '; unmatched:', miss)
