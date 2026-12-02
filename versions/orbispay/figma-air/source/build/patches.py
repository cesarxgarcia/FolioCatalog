"""Corrections on top of the mechanical conversion. Each says why and where the value came from (Figma Plugin API
read of the text nodes, 2026-12-01, unless noted)."""
import re
REPLACE = {}   # (section, node id) -> html
CSS = """/* Figma lists: the bullet is the font's own U+2022 and the indent is Figma's, not the browser's marker box.
   --ind / --bx are the text indent and bullet offset measured on Figma's render (the API does not expose them). */
.flist{list-style:none}
.flist>li{margin-inline-start:0;padding-left:var(--ind)}
.flist>li::before{content:"\\2022";display:inline-block;width:0;white-space:nowrap;letter-spacing:0;margin-left:calc(var(--bx) - var(--ind));margin-right:calc(var(--ind) - var(--bx))}
"""

def add(*extra):
    return lambda cn: cn + ' ' + ' '.join(extra)

CLASS = {
    # hug button whose label is inside an instance: Chrome measures the label 1px narrower than Figma. Figma's own width.
    ('08', '74:2784'): add('[width:317px]'),
    ('03', '74:1298'): add('=flist', '[--ind:27px]', '[--bx:6px]'),
    # textCase SMALL_CAPS: the generated code carries no text case other than uppercase
    ('08', '74:2548'): add('[font-variant-caps:small-caps]'),
    ('09', '74:2814'): add('[font-variant-caps:small-caps]'),
    ('10', '74:2990'): add('[font-variant-caps:small-caps]'),
}

# (section, old, new, count, why): applied to the Figma response text before parsing
SOURCE = [
    # hero mockups: the response centres each with translate(-50%,-50%). A transform isolates the group, so the
    # shadow's multiply and the screen's color-burn stop reaching the teal behind them (in Figma they do). Same
    # position written as left/top in the 1920 x 960 frame (960 + x - w/2, 480 + y - h/2), no transform.
    ('01', '-translate-x-1/2 -translate-y-1/2 absolute h-[975.129px] left-[calc(50%-65.61px)] top-[calc(50%+31.84px)] w-[603.929px]', 'absolute h-[975.129px] left-[592.426px] top-[24.2755px] w-[603.929px]', 1, 'blend modes need an un-isolated group'),
    ('01', '-translate-x-1/2 -translate-y-1/2 absolute h-[975.129px] left-[calc(50%+394.49px)] top-[calc(50%+31.84px)] w-[603.929px]', 'absolute h-[975.129px] left-[1052.53px] top-[24.2755px] w-[603.929px]', 1, 'blend modes need an un-isolated group'),
    # progress bar instances (74:2825 and five twins): the response and its asset describe the main component's default
    # (teal across all 306px) squeezed to 200. The instance on the canvas (Plugin API): BG 306 x 78 #F0F0F0 and
    # progress 200 x 78 #5CD6D6, both at 0,0, clipped by the 306 x 78 mask frame. Built as two boxes.
    ('09', '<ComponentProgressBar className="absolute h-[78px] left-0 top-0 w-[200px]" />', '<div className="absolute h-[78px] left-0 top-0 w-[200px]" data-node-id="1:51" data-name="component / progressBar"><div className="absolute bg-[#f0f0f0] h-[78px] left-0 top-0 w-[306px]" data-name="BG" /><div className="absolute bg-[#5cd6d6] h-[78px] left-0 top-0 w-[200px]" data-name="progress" /></div>', 3, 'instance geometry from Plugin API'),
    ('11', '<ComponentProgressBar className="absolute h-[78px] left-0 top-0 w-[200px]" />', '<div className="absolute h-[78px] left-0 top-0 w-[200px]" data-node-id="1:51" data-name="component / progressBar"><div className="absolute bg-[#f0f0f0] h-[78px] left-0 top-0 w-[306px]" data-name="BG" /><div className="absolute bg-[#5cd6d6] h-[78px] left-0 top-0 w-[200px]" data-name="progress" /></div>', 3, 'instance geometry from Plugin API'),
    # 74:1918 corner brackets: Figma exports the frame with its centred 1px strokes, so the asset is 1425 x 825 (half a
    # pixel of stroke on every side). The response squeezes it into the 1424 x 824 frame; placed at its own size instead (by transform: Chrome snaps
    # left/top to whole pixels, and the half pixel is the point).
    ('06', '<img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame145} />', '<img alt="" className="absolute block max-w-none left-0 top-0 w-[1425px] h-[825px] [transform:translate(-0.5px,-0.5px)]" src={imgFrame145} />', 1, 'asset natural size'),
    # 74:2019 / its twin (slider track, rotated 90 in Figma): the response's gradient is computed for the rotated
    # bounding box and its stops come out of order. Recomputed in the node's own space from the Plugin API paint
    # (gradientTransform + stops 0 / 0.1406 / 1).
    ('07', 'linear-gradient(46.736690035604255deg, rgb(255, 255, 255) 30.857%, rgb(236, 241, 247) 10.724%, rgb(207, 220, 235) 112.31%)', 'linear-gradient(78.5014deg, rgb(255, 255, 255) -159.987%, rgb(236, 241, 247) -104.399%, rgb(207, 220, 235) 235.377%)', 2, 'gradient from Plugin API'),
    # same node: Figma's effect offsets are in canvas space; inside the rotated wrapper they must be turned back
    ('07', 'shadow-[inset_-2.542px_-2.542px_4.448px_0px_rgba(255,255,255,0.7),inset_2.542px_2.542px_3.813px_0px_rgba(18,46,101,0.15)]', 'shadow-[inset_2.542px_-2.542px_4.448px_0px_rgba(255,255,255,0.7),inset_-2.542px_2.542px_3.813px_0px_rgba(18,46,101,0.15)]', 2, 'effect offsets un-rotated'),
    ('08', '<ul className="list-disc mb-0">', '<ul className="list-disc mb-0 =flist [--ind:30px] [--bx:12px]">', 1, 'Figma list'),
    # 74:1917: letterSpacing is -1% on every segment (= -0.32px at 32px, already on the node's div). The response
    # repeats it per paragraph as -0.16px, which is wrong and overrides the right value.
    ('06', ' tracking-[-0.16px]', '', 4, 'letterSpacing -1% per Plugin API'),
    # 74:1917 characters 0-10 ("Onboarding"): textCase SMALL_CAPS_FORCED
    ('06', """<span className="[word-break:break-word] font-['Roboto:Bold'] font-bold leading-[48px]\"""",
     """<span className="[word-break:break-word] font-['Roboto:Bold'] font-bold leading-[48px] [font-variant-caps:all-small-caps]\"""", 1,
     'textCase SMALL_CAPS_FORCED per Plugin API'),
]

def sfsymbol(text):
    # the Figma text is the SF Symbol "questionmark.circle", set in SF Pro Display (the enclosing span); the response
    # carries only its name. U+10005C is that symbol in SF Pro.
    assert 'questionmark.circle' in text, text
    return '&#x10005C;'

# Figma sets these faces a hair wider per glyph than Chrome does (advance rounding in Chrome's shaper); measured as a
# drift along full lines of Figma's render: +0.5px over a ~1150px line. px added to letter-spacing, per (family, style, size).
FONT_ADJ = {('Roboto Mono', 'Regular', 18.0): 0.008, ('Roboto', 'Light', 32.0): 0.006}
