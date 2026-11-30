# Statefarm, Figma: the "08 Statefarm _folio" frame

Built 2026-11-30 with the figma2code skill from Figma file wRYgmTAAqr8jsfPKx6n1UV, node 20:38979
(1920 x 8511, 8 sections). The file was only read. Its last-modified date could not be read through
the tools at hand, so the id is `figma`. `build/` holds the scripts used to verify it (`cdp.py`
renders `site/index.html#1x` from file:// in headless Chrome; `diff.py build.png ref.png` diffs it
against Figma's 1x render of the frame; `gates.js` runs the skill's checks B1-B7 in the page).

## What is what

- Live text: every heading, paragraph, list, the summary card and details block, all the
  requirement-mapping notes around the original screenshot, the red "21 different properties"
  callout (rotated 8 degrees, as in Figma) and the fine-tuning captions.
- Built in CSS from the file's values: the section 04 wireframe phone, the property brackets.
- Figma's own SVGs: the red arrow (03), the wireframe navbar (04), the background chevrons (05).
- Figma renders (2x WebP q88; 1x lossless WebP, Figma's own 1x render of the same node): the hero,
  the faded original screenshot (03), the three iterations (05), the greyscale study grid, the tall
  screen, the Japanese shade scale and the sumi-e photo (06), the four player states (07), the four
  final screens with their 40px drop shadow (08). Each sits at its node's render bounds.
- Fonts in `site/fonts`: Roboto, Roboto Italic, Roboto Mono (variable, the subsets the other Figma
  pages ship).

## How close

Headless Chrome from file://, 1920 wide, DSF 1, against Figma's 1x render of the frame: 0.568% of
pixels differ by more than 24 levels (per section 0.000-1.291%). Two captures were identical
(same hash). All 98 text boxes wrap to Figma's line count; fonts proved by width probe; nothing
clipped; no unrelated element over an image; centred strings centred. The remaining difference is
text antialiasing and sub-pixel glyph placement (some Roboto lines sit 1px off Figma's baseline,
not nudged), a 1px edge on the tall screen in 06 (its node starts at x 678.45), and the emoji.

Set by judgement: list bullets are the font's U+2022 centred in the list indent (the API gives the
indent, not the marker). Unmatched: the 🫣 emoji uses the viewer's system emoji font; the Japanese
shade scale (グレーの50シェード) is a render because Roboto has no Japanese glyphs. 2x images
were not pixel-checked.

The page shrinks itself to a 1280 column in a browser; `#1x` shows it at 1920, as the catalog does.
