---
name: Gunbai
description: A dyed paper festival lantern that lights only when a proof passes.
colors:
  shu: "#f0321e"
  shu-deep: "#cf2413"
  nando: "#00a88f"
  nando-deep: "#008f7b"
  momo: "#ff5fa2"
  yamabuki: "#ffc21a"
  ai: "#1b1550"
  ai-deep: "#120d3a"
  ai-lift: "#2b2370"
  washi: "#d6cef7"
  washi-high: "#ebe6ff"
  washi-low: "#b9aeea"
  washi-dark: "#8579bd"
  sumi: "#0d0726"
  sumi-soft: "#40366f"
  lit-paper: "#fff3b8"
  lit-core: "#fff6c9"
  lit-gold: "#ffd23f"
  lit-edge: "#ff9d0a"
  glow-east: "#ffb347"
  glow-west: "#8ff5cf"
  frog: "#a5cf98"
  frog-back: "#2c8a4e"
  frog-lit: "#dcf65a"
  frog-back-lit: "#58bd33"
  cloth-lit: "#6a3fe0"
  fuji: "#c98fc0"
  murasaki: "#8a5a8f"
  wakaba: "#b9e534"
typography:
  display:
    fontFamily: "'Dela Gothic One', sans-serif"
    fontSize: "2.625rem"
    fontWeight: 400
    lineHeight: 1.08
  headline:
    fontFamily: "'Dela Gothic One', sans-serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "'Dela Gothic One', sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
  odds:
    fontFamily: "'Dela Gothic One', sans-serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'tnum'"
  odds-row:
    fontFamily: "'Dela Gothic One', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'tnum'"
  row-title:
    fontFamily: "'Zen Kaku Gothic New', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "'Zen Kaku Gothic New', sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  control:
    fontFamily: "'Zen Kaku Gothic New', sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.55
  label:
    fontFamily: "'Zen Kaku Gothic New', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.55
  data:
    fontFamily: "ui-monospace, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  tag: "0.375rem"
  control: "0.5rem"
  button: "0.625rem"
  tile: "0.75rem"
  panel: "1rem"
  plate: "1.25rem"
  lamp: "50%"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  gutter: "2rem"
  section: "3.5rem"
  chapter: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.washi-high}"
    textColor: "{colors.sumi}"
    typography: "{typography.control}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1.25rem"
    height: "2.875rem"
  button-primary-hover:
    backgroundColor: "{colors.washi-low}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.washi-high}"
    typography: "{typography.control}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1.25rem"
    height: "2.875rem"
  button-outline-hover:
    backgroundColor: "{colors.ai-lift}"
  button-solid:
    backgroundColor: "{colors.ai}"
    textColor: "{colors.washi-high}"
    typography: "{typography.control}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1.25rem"
    height: "2.875rem"
  button-solid-hover:
    backgroundColor: "{colors.ai-lift}"
  button-on-dye:
    backgroundColor: "{colors.sumi}"
    textColor: "{colors.washi-high}"
    typography: "{typography.control}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1.25rem"
    height: "2.875rem"
  button-on-dye-hover:
    backgroundColor: "{colors.ai}"
  button-on-dye-picked:
    backgroundColor: "{colors.washi-high}"
    textColor: "{colors.sumi}"
  nav-link:
    textColor: "{colors.washi-high}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.875rem"
  nav-link-current:
    backgroundColor: "{colors.washi}"
    textColor: "{colors.sumi}"
  filter:
    textColor: "{colors.sumi-soft}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0.25rem 0.875rem"
    height: "2.5rem"
  filter-pressed:
    backgroundColor: "{colors.ai}"
    textColor: "{colors.washi-high}"
  demo-tag:
    backgroundColor: "{colors.momo}"
    textColor: "{colors.sumi}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0.125rem 0.75rem"
  phase-open:
    backgroundColor: "{colors.washi-high}"
    textColor: "{colors.sumi}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0 0.625rem"
  phase-evidence:
    backgroundColor: "{colors.momo}"
    textColor: "{colors.sumi}"
  phase-proving:
    backgroundColor: "{colors.ai}"
    textColor: "{colors.washi-high}"
  phase-settled:
    backgroundColor: "{colors.yamabuki}"
    textColor: "{colors.sumi}"
  field:
    backgroundColor: "{colors.washi-high}"
    textColor: "{colors.sumi}"
    rounded: "{rounded.control}"
    padding: "0.25rem 0.75rem"
    height: "2.75rem"
  field-invalid:
    backgroundColor: "{colors.momo}"
  panel:
    backgroundColor: "{colors.washi-high}"
    textColor: "{colors.sumi}"
    rounded: "{rounded.panel}"
    padding: "1.5rem"
  lamp:
    backgroundColor: "{colors.washi-high}"
    textColor: "{colors.sumi}"
    rounded: "{rounded.lamp}"
    size: "2.75rem"
  lamp-passed:
    backgroundColor: "{colors.yamabuki}"
  lamp-refused:
    backgroundColor: "{colors.momo}"
  odds-bar:
    textColor: "{colors.sumi}"
    typography: "{typography.odds-row}"
    rounded: "{rounded.button}"
    height: "2.75rem"
---

# Design System: Gunbai

## Overview

**Creative North Star: "The Unlit Lantern"**

Gunbai looks like a festival float before dark. Paper figures are dyed, inked with a thick contour and set against an indigo night. Nothing glows at rest. When a proof passes, the light comes on from inside, and that is the only thing light means.

Every market is a sumo bout. East and West face each other across a full-width stage, with a referee's fan on the seam. The fan leans with the odds and points only for a proof. The same picture shrinks to one bar per market in the list, so the stage and the row say the same thing.

The stage is loud and the page below it is calm. Flat dyes, heavy lettering and original characters fill the ring. Rules, tables and forms sit on plain lavender paper. A refusal and a refund get the same care as a win.

The tokens live in [app/src/styles.css](app/src/styles.css). The finished marks and figures are in [app/public/brand/](app/public/brand/).

**Key Characteristics:**
- Flat, saturated dyes with Sumi ink on top.
- Yellow is held back until a check passes or a bout settles.
- One moving messenger: the fan.
- Two fixed sides: East, YES, left, vermilion. West, NO, right, teal.
- Heavy display lettering for questions, odds and results. A quiet gothic for all the work.
- Swirl clouds, wax-resist dots and thick contours, all drawn as vectors.

## Colors

Seven dyes carry the brand, each with one job. Tints support them, and the cast has a few colours of its own.

### Primary
- **Shu, vermilion** (`shu`): East and YES. It fills the left field, the left part of every odds bar, the YES choice and a YES stake panel. Its deep tone (`shu-deep`) draws the clouds on it.
- **Nando, teal** (`nando`): West and NO. It fills the same places on the right. Its deep tone (`nando-deep`) draws the clouds on it.

### Secondary
- **Momo, pink** (`momo`): challenge, refusal and demo labels. It fills the demo bar, the demo tags, the Evidence phase tag, a refused lamp, the mismatched values, the refused call band and an invalid field. It is also the material of the fan's rim, spine, cord and tassel, and the sash and skin accents of the cast. It draws the focus ring on night grounds and the text selection.

### Tertiary
- **Yamabuki, yellow** (`yamabuki`): light. It fills a passed lamp, the Settled phase tag and the small fan of a settled row.
- **Lit paper** (`lit-core`, `lit-gold`, `lit-edge`): the radial light inside each lit panel of the large fan.
- **Lit figure** (`lit-paper`, `frog-lit`, `frog-back-lit`, `cloth-lit`): the winner's skin and cloth.
- **Glow** (`glow-east`, `glow-west`): the flood behind the winner, amber on Shu and mint on Nando.

### Neutral
- **Ai, indigo** (`ai`): the night. Header, question, call band and footer. It is also the solid button, the pressed filter and the focus ring on paper. `ai-deep` is the losing side and the ring behind the fields. `ai-lift` is hover on night.
- **Washi, unlit paper** (`washi`): the page ground, body text on Ai and every unlit panel. `washi-high` is raised paper, headings on Ai and fields. `washi-low` is rules, unselected borders and the refunded bar. `washi-dark` is the fan's paper after a refusal.
- **Sumi, ink** (`sumi`): contours, and text on paper and dyes. `sumi-soft` is secondary text on paper.

### Cast
- **Frog** (`frog`, `frog-back`), **Tanuki** (`fuji`, `murasaki`) and **Tanuki's leaf** (`wakaba`): used only inside the figures and their swatches.

### Named Rules
**The Light Means Verified Rule.** Yellow and glow appear only for a passed check or a settled bout. A brand specimen may show them, because it explains the state.

**The Two Corners Rule.** East is YES, on the left, in Shu. West is NO, on the right, in Nando. Shu is never an error and Nando is never a success.

**The Pink Objection Rule.** Pink marks what is challenged, refused or only a demo. A refusal is pink, not red.

**The Ink on Dye Rule.** Text on Shu, Nando, Momo and Yamabuki is Sumi. Text on Ai is Washi.

## Typography

**Display Font:** Dela Gothic One (with sans-serif)
**Body Font:** Zen Kaku Gothic New (with sans-serif)
**Data Font:** the system monospace (ui-monospace, Menlo)

**Character:** Dela Gothic One is as heavy as a festival banner and speaks for questions, odds and results. Zen Kaku Gothic New is clear and even, and does the rest. Both are open fonts, served from the app.

### Hierarchy
- **Display** (400, 2.625rem, 1.08): the question above the stage, up to 62rem wide and balanced. It drops to 1.625rem on phones. The footer motto uses the same face at 2.5rem.
- **Headline** (400, 1.625rem, 1.2): section headings. List and brand kit headings use 2rem.
- **Title** (400, 1.25rem, 1.2): panel headings.
- **Odds** (400, 3.25rem, 1): the share under each side, 1.75rem on phones. The side name beside it is 2rem. In a row, odds are 1.125rem. All odds use tabular figures.
- **Row title** (700, 1.1875rem, 1.3): the question in the list.
- **Body** (500, 1rem, 1.55): prose, up to 42rem wide.
- **Control** (700, 1rem): buttons, navigation, filters and field labels.
- **Label** (700, 0.875rem): phase tags and demo tags. Secondary row text uses the same size at 500.
- **Data** (500, 0.8125rem, 1.6): the shortened hashes in the six checks.

### Named Rules
**The Ring Announcer Rule.** The display face names a question, a side, a number or a heading. It does not set sentences of explanation, buttons or labels.

**The Sentence Case Rule.** Headings, buttons and tags use sentence case. Only the verdicts YES, NO and INVALID are in capitals.

## Layout

A page is a stack of full-width bands: demo bar, header, question, stage, side bar, call band, paper and footer. The stage touches both edges of the window. Work on paper sits in a centred container of 77.5rem with a 2rem gutter, 1rem on phones.

The stage is 22rem high and the fan is 23rem, so it breaks out of the ring and its tassel hangs over the bar below. The seam follows the odds, but only between 46% and 54%, so both figures keep their room. In a row the seam moves between 22% and 78%, so both numbers stay readable.

The list has one line per market: question, odds bar (22rem), phase and date (10.5rem), pool (9rem). Rules 2px thick separate the lines. The bout page has a main column and a 23rem side column with a 4rem gap. Main sections stand 3.5rem apart, and brand kit sections 6rem apart.

At 64rem the list folds to two columns and the bout page to one, with the stake panel first. At 44rem the fan drops to 15.5rem, the ring to 17.5rem and the figures to 12rem. The figures crop at the edges and the large kanji go away. Each side stacks its name, odds and action, and grids become one column.

## Elevation & Depth

The system has no drop shadows. Depth comes from paper tones, overlap and the Sumi contour. `washi-high` on `washi` makes a panel. The fan stands in front of the ring because it crosses its edges.

Light is a state, not a depth cue. When a side wins, its dye floods the ring, a radial glow opens behind the figure and its paper turns pale yellow. The loser steps back and goes dark (`brightness(0.3) saturate(0.6)`).

### Shadow Vocabulary
- **Tag outline** (`box-shadow: inset 0 0 0 2px`): a flat 2px ring inside a phase tag. It is Ai for Open and Sumi Soft for Refunded. It is a border, not a shadow.

### Named Rules
**The Flat Paper Rule.** No surface casts a shadow. Raise it with `washi-high`, or outline it with a 2px line.

## Shapes

Drawn things are round and heavy. The fan is a gourd shape split down its spine. Figures have a Sumi contour of 11 units in a 460-unit drawing, with flat fills, round caps and wax-resist dots on the cloth. Clouds are open swirls with round ends, tone on tone.

Interface corners are soft and grow with the object: tags 0.375rem, filters, navigation and fields 0.5rem, buttons and odds bars 0.625rem, tiles 0.75rem, panels 1rem, brand kit plates 1.25rem. Bands and fields of the stage have square edges. Lamps are circles.

Lines are 2px for rules, buttons and fields. They are 3px for lamps, the chosen side and the focus ring.

## Components

### Buttons
Plain, solid and quick to press.
- **Shape:** gently curved (0.625rem), at least 2.875rem high, with a 2px border.
- **Primary:** Washi High with Sumi text, on Ai. It carries the one main action under the fan. Hover is Washi Low.
- **Outline:** transparent with a Washi border, on Ai, for the second action. Hover is Ai Lift.
- **Solid:** Ai with Washi High text, for the main action on paper. Hover is Ai Lift.
- **On dye:** Sumi with Washi High text, for picking a side. Hover is Ai. Once picked, it turns to Washi High with Sumi text.
- **Press / Focus / Disabled:** it shrinks to 0.97 on press. The focus ring is 3px with a 3px offset, Momo on night, Ai on paper and Sumi on Shu, Nando or Momo. Disabled drops to 55% opacity. Colour changes take 160ms.

### Chips
- **Phase tag:** a small label with one look for each phase. Open is outlined paper, Evidence is Momo, Proving is Ai, Settled is Yamabuki and Refunded is a hollow outline.
- **Demo tag:** Momo with Sumi text. The stage says "Demo: not verified by proof" in every state.
- **Filters:** text buttons in Sumi Soft. Hover is Washi Low. The pressed filter is Ai.

### Cards / Containers
- **Panel:** Washi High, 1rem corners, 1.5rem padding, no border and no shadow. Use it for the stake form and the stake. A placed stake takes the dye of its side.
- **Plain panel:** the same column with no ground, for explanation.
- **Evidence bundle:** Washi High, 0.75rem corners, with the text as a quotation.
- **Lists stay lists:** markets and checks are ruled rows, not cards.

### Inputs / Fields
- **Style:** Washi High with a 2px Sumi border and 0.5rem corners, at least 2.75rem high.
- **Focus:** the 3px Ai ring.
- **Error:** the ground turns Momo and the help text below says what to enter.
- **Choice tiles:** a radio button in a bordered tile. The chosen tile gets Washi High and an Ai border. The YES and NO tiles use their dyes, and the chosen one gets a 3px Sumi border.

### Navigation
The header is Ai with the wordmark at 3rem (2.25rem on phones). Links are bold with 0.5rem corners. Hover is Ai Lift. The current page is Washi with Sumi text. The pink demo bar sits above it on every page.

### The Gunbai
The fan is the only thing that announces a result. It has six panels, one for each check, and they light from the bottom up. It has five states and no idle animation.
- **Leans:** half a degree for each point from even, up to 25 degrees. It stays dark.
- **Lights:** it stands upright while checks run, and favours nobody. One panel lights for each passed check, about every 460ms.
- **Points:** after all six pass, it draws back and swings 76 degrees to the winner, fully lit. The swing takes 900ms and the wind-up 1100ms.
- **Refuses:** it goes dark, its paper dulls and it shakes once in 520ms. The call band turns Momo. Lamps for checks that passed stay lit.
- **Stands lit:** the proved verdict is INVALID. It is lit, upright, and points to nobody.

With reduced motion, every state changes at once.

### The Odds Bar
Both sides share one bar, with a small fan on the seam. The fan leans by the same rule as the large one. Once settled, the winner's dye fills the bar and a yellow fan points 72 degrees to that side. An INVALID bout keeps both dyes, with the yellow fan upright. A refunded bar is Washi Low with a pale upright fan.

### The Lamps
Six numbered circles list the checks. A waiting lamp shows its number on Washi High. A passed lamp is Yamabuki with a tick. A refused lamp is Momo with a cross, and the two values that differ sit beside it on Momo.

### The Cast
Hare is East and faces right. Frog is West and faces left. Tanuki, the trickster, takes the fan's place in the middle when a bout is refunded, and holds out both stakes. Behind Tanuki, the ring dims to 55% and the other two step aside. The brand kit also shows Tanuki, as a specimen.

### The Mark and Wordmark
The mark is the fan reduced to three shapes, and it holds at 16px. Its left half is Shu and its right half is Nando. On a dye it takes one colour. The wordmark is lower case and outlined, with the mark as the dot of the i. Use the files in [app/public/brand/](app/public/brand/).

## Do's and Don'ts

### Do:
- **Do** keep every fan, lamp and figure unlit until a check passes or a bout settles.
- **Do** put YES on the left in Shu and NO on the right in Nando, in every bar, form and picture.
- **Do** set text on dyes in Sumi (`#0d0726`). Pale text on Shu or Nando is too weak to read.
- **Do** write the state in words beside each colour: the side name, the phase, or the check result.
- **Do** put "Demo: not verified by proof" on a stage that shows a simulated result.
- **Do** put the limit beside a settled result: it shows which verdict the judge gave, not that it is true.
- **Do** explain a Japanese word where it first carries meaning, and mark it with its language.
- **Do** keep a refusal and a refund as fully designed as a win.

### Don't:
- **Don't** use yellow for highlights, warnings, hover or decoration.
- **Don't** point the fan at a side to suggest a bet. It may only lean.
- **Don't** use Shu for errors or Nando for success. Use Momo for a refusal.
- **Don't** show Tanuki in a bout that is not refunded.
- **Don't** add drop shadows to surfaces or to the wordmark.
- **Don't** give the fan an idle animation.
- **Don't** turn the market list into a grid of cards.
- **Don't** retype, tilt, outline or recolour the wordmark.
- **Don't** use rising-sun rays, warriors, imitation brush lettering in Latin script, or stock cherry blossom.
