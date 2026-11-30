# OrbisPay, Figma: the "orbis" frame

Built 2026-11-30 with figma2code from Figma vuxWsaWnWsmnBNPMNA6D7R "07 Orbis _folio", frame
"orbis" (12:3755), 1920 x 11824, 11 sections. Read-only in Figma. The id is `figma`: the file's
last-modified date is not readable through the Figma MCP tools. `build/` holds the plate, render,
diff and gate scripts.

## How close

Diffed against Figma's own 1x render of the frame: 0.233% of pixels off by more than 24 levels
overall, two captures identical. Every section is under 0.4% except 06 (1.1%: antialiasing on the
dark Roboto Light 32 text; no offset at 0.25px resolution). All 49 live text blocks have Figma's
line counts; gates B1-B7 of the skill ran clean (B5 lists only the two board shapes under their
own plates; B6 lists only lines whose wrapped space hangs, which are centred in the pixels).

## Text

- Live: every word of the folio copy, the section titles, "3 views" / "16 views", the Advance
  Wages flow box and its list.
- Renders: the hero; the dev-spec wireframes and flow map (04, 05); the mockup rows (07 to 11);
  the SF Pro "questionmark.circle" glyph in 08, placed over a slot in its live line.

## Fonts and adjustments

Roboto, Roboto Italic, Roboto Mono, Roboto Mono Italic (variable), copied from the Done Figma
version into `site/fonts`. SF Pro is not shipped. Measured adjustments, each commented in the CSS:
letter spacing +0.006 (Roboto Light 32) and +0.008 (Roboto Mono 18) px per glyph; the Mono 22/40
list 1px lower; the title hug width 117 as in Figma; "Design language considerations" 0.5px right;
an 0.28px spacer at the hard line ends of the right-aligned 08 text; two forced line breaks where
Chrome fits one more word than Figma by under 4px. The 06 corner strokes land one crisp pixel where
Figma draws two half-grey ones.
