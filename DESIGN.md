# Design: a marked-up blueprint

The site is a drawing set. Every page is a sheet; posts are numbered sheets.

## Two layers

- **Printed** — everything that came off the plotter: white line work on blueprint
  blue (`--paper`, `--line`). Type, rules, frames, diagrams.
- **Hand-applied** — everything added after printing, and the only colour:
  yellow grease pencil (`--pencil`) for notes, circles, underlines and target
  lines; one red-orange rubber stamp (`--stamp`); the yellow tape-strip CTA.
  Yellow means "Apurva marked this". Nothing printed uses it.

No geometric colour accents, no drop shadows, no hexagons.

## Type

| Role | Face | Variable |
| --- | --- | --- |
| Drawing face: headings, labels, title block | B612 | `--sans` |
| Numbers, dates, code, captions on drawings | B612 Mono | `--mono` |
| Reading face: post body only | Atkinson Hyperlegible Next | `--read` |
| Hand notes | Caveat | `--hand` |

All fonts are self-hosted via Fontsource (`src/components/BaseHead.astro`).

## Sheet anatomy

- `src/layouts/Base.astro` — frame, zone markers, crosshairs, paper grain, folds.
- `src/components/TitleBlock.astro` — navigation, stamp (date from the latest
  post), contact, signature, sheet number.
- `src/components/Signature.astro` — "Apurva" set in Ms Madi (OFL) and converted
  to an SVG path. Not real handwriting, on purpose.

## Homepage

- **Section A–A** (`StackSection.astro`) — the stack over time. Generated from
  `src/data/projects.ts` plus every post whose frontmatter has `layers`.
  Layers: `interfaces`, `models`, `compilers`, `hardware`. Add `layers` (and an
  optional `shortTitle`) to new posts and they appear automatically.
- **Sheet index** (`SheetIndex.astro`) — all posts; the newest is circled in pencil.

## Diagrams in posts

Add `class="drawing"` to a `<figure>` and start it with
`<div class="fig-cap"><span class="fig-no"></span><span>subtitle</span></div>`.
Figures number themselves per post. Conventions:

- Our result: solid white (`.fill-ours`, `.k-ours`).
- Baselines / "before": dashed lines, hatched fills (`.fill-base`, `.k-base`).
- A third series: dotted fill (`.fill-dots`).
- Targets and goals: pencil yellow, dashed.

Stay inside the text column (no negative margins).
