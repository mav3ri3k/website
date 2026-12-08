# Design: a marked-up blueprint

The site is a drawing set. Every page is a sheet; posts are numbered sheets.

## Two layers

- **Printed** — everything that came off the plotter: white line work on blueprint
  blue (`--paper`, `--line`). Type, rules, frames, diagrams.
- **Hand-applied** — everything added after printing, and the only colour:
  yellow grease pencil (`--pencil`) for notes, circles, underlines and target
  lines; one red-orange rubber stamp (`--stamp`); the yellow tape-strip CTA.
  Yellow means "Apurva marked this". Nothing printed uses it.
- **Placards** — physical tags hung on the sheet, in stamp red: the
  remove-before-flight streamer on drafts, the INOP tag on the 404 page.

Colour by exception, as in a cockpit: if it isn't white, someone put it there
on purpose.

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

## Posts

Start from the drafting kit: `src/content/posts/kit.mdx` (live at `/posts/kit/`,
unlisted). It documents every frontmatter field and shows every convention.

- **Sheet data** — each post opens with an aviation-style checklist built from
  frontmatter. Nothing to write.
- **Numbers** — tabular figures and slashed zeros wherever numbers line up.
- **States** — `draft: true` (dev only, streamer), `unlisted: true` (page
  exists, listed nowhere, noindex), otherwise issued.
- **Revisions** — `revisions` in frontmatter, `<Rev id="A">` around the
  changed passage. Feeds the checklist, a revision table, the sheet index and
  the stamp date.
- **Callouts** — Markdown footnotes render as numbered balloons.

## Marks

Printed marks are part of the document; hand marks are pencil on the print.

| Mark | Family | Use |
| --- | --- | --- |
| `<Note>` / `kind="caution"` / `kind="warning"` | printed | Flight-manual notices, ranked by consequence. Warning carries hazard tape. |
| `<SheetRef sheet="07" fig="2">` | printed | Detail bubble linking to another post. |
| `<Mark>` | hand | Pencil underline for the one sentence that matters. |
| `<Margin>` | hand | Handwritten aside in the margin (inline on narrow screens). |
| `<Redline was="…">` | hand | As-built correction: old value struck, new written in. |
| `<Hold note="…">` | hand | Provisional, not verified yet. |
| `<Rev id="A">` | hand | Revision change bar. |
