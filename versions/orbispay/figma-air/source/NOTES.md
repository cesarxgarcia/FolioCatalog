# OrbisPay, Figma: the "orbis _air" frame as live code

Built 2026-12-01 with figma2code from Figma vuxWsaWnWsmnBNPMNA6D7R "07 Orbis _folio", frame "orbis _air"
(74:1282), 1920 x 18208, 11 sections, 1,537 layers. Read-only in Figma. Published as a private artifact:
https://claude.ai/artifact/TtkeRYtddQcnrSYgxB2gfy. Not registered in catalog.json.

Every vector screen is HTML / SVG (each element keeps its Figma `data-node-id`); the five photographs
(iPhone body, its shadow, a card photo, two bank screenshots) stay images.

## How it is built

`build/build.py` converts Figma's own per-layer output (`build/ctx/NN.tsx`, from get_design_context) to HTML and
CSS mechanically; an unknown class or construct stops the build. No value is typed by hand. On top of that:

- strokes: Figma strokes take no layout space. Whole-pixel ones stay CSS borders with the width taken back out
  of the padding; fractional ones (0.37 to 1.38px) are inline SVG rects; grouped children are re-offset.
- type: auto and percent line heights are whole pixels at the frame's original scale; hug text boxes take
  Figma's width; trailing letter-spacing is removed; centred layers sit at Figma's own x / y (no -50% transform).
- `build/patches.py`: the corrections the response cannot express, each with its source (Plugin API reads):
  small caps on four headings, a wrong letter-spacing in 06, the slider-track gradient in 07, the progress-bar
  instances in 09 and 11, the hero's blend modes, the 06 corner brackets, the two lists, the SF Symbol.
- `build/calib.py`: whole-pixel baseline calibration against Figma's render (Chrome and Figma round a line's
  baseline differently for some font / size / line-height pairs).
- `build/outlines.py`: the 49 text layers set in Publico and Produkt (licensed, not on this machine; the system
  copies are 15-glyph stubs) show Figma's own vector outline of the layer over transparent live text.

`build/run.sh` runs: measuring pass, calibration, build, capture in headless Chrome at 1920, pixel diff per
section (`diff.py`), blurred diff (`hot.py`), geometry gate (`geo.py`: every Figma layer box against the DOM).
The scripts ran in a scratch folder with `site/`, `ref/`, `ol/` beside `build/`; here the downloaded assets
are in `source/assets`, so paths need adjusting before a re-run.

## How close (2026-12-01, Chrome headless, 1920 wide, DPR 1)

Geometry gate: 1 of 1,537 layers off by 0.5px or more (74:1907, a 2px-type note
5px tall in the wireframe board). Pixel diff against Figma's 1x renders, share of pixels off by more than 24
levels: all 0.581%; by section 0.72, 0.11, 0.22, 1.06, 1.00, 0.99, 0.90, 0.49, 0.39, 0.34, 0.24. After a 2px
blur (antialiasing removed): 0.53, 0.00, 0.01, 0.08, 0.06, 0.06, 0.15, 0.01, 0.02, 0.00, 0.04.

## Not exact

- Text inside frames that were resized on the canvas (hero phones x0.963, 07 screens x0.636, 04 / 05 wireframes
  x0.46 and x0.124) sits up to half a pixel off: Figma lays those lines on fractional pixels.
- Helvetica Neue and SF Pro are read from the viewer's machine (macOS has them; elsewhere they fall back).
- 51 Produkt labels under 5px in the 05 board and 2 clipped Publico layers use a fallback face.
- The slider track's outside stroke in 07 is a gradient in Figma, plain white here.
- The two list indents (27 / 6 and 30 / 12) and two per-glyph font corrections are measured on Figma's render.
