# Agent context: karuta-dc

## Instructions for agents

1. **Read this file first**, before scanning the code. It is meant to replace a
   full rescan. Open only the source files your task touches, using the map below.
2. **The code wins.** If this file disagrees with the source, trust the source
   and fix this file.
3. **Update this file in the same change** when you alter something it
   describes: routes, files, scripts, dependencies, state or data shapes,
   layouts, thresholds, the masking pipeline, deployment, or a known issue.
   - Edit the relevant section in place. This is a description of the present,
     not a changelog; git has the history.
   - Delete what is no longer true, including fixed known issues.
   - Record what is costly to rediscover (contracts, reasons, traps). Leave out
     what one glance at a file shows. Skip the update for changes that affect
     nothing here.
4. If user-facing behaviour or setup changed, check `README.md` too.

`CLAUDE.md` only imports this file. Put context here, not there.

## What this is

"Karuta Stuff": a static website of tools for Karuta, the Discord trading card
bot. There is one tool so far, the **Card Comp Generator** at `/cc-gen`. It takes
a background and card images, hides each card's code and print numbers, and
exports competition graphics as PNG or zip.

- Runs wholly in the browser: no backend, accounts, API or persistence. A page
  reload loses all work. User images must never be uploaded anywhere.
- **Core safety property:** a card must never be visible in a preview or
  exportable with its code uncovered. When unsure, over-cover. (The small
  thumbnails and the edit modal do show the raw card file; the canvas preview,
  drag ghost and exports do not.)

## Stack and commands

Nuxt 4 (source in `app/`), Vue 3, Tailwind 4 through its Vite plugin (no
Tailwind config file; tokens are in CSS), `@nuxt/fonts`, `fflate` (zip),
`tesseract.js` (lazy OCR). npm; CI uses Node 22. No linter, formatter or test
runner is configured.

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server, localhost:3000 |
| `npm run generate` | Static build to `.output/public` (`dist` links to it) |
| `npm run check:cardgen` | The only automated checks. Run after touching `app/utils/cardgen/`, the frame data or the marks. |
| `npm run build:frames` | Regenerates the frame library. Needs Python 3, and `ffmpeg` on the PATH except on macOS. About 30 s |
| `npm run build:vs` | Regenerates `vs-default.svg` |

**Deployment:** every push to `main` runs `.github/workflows/deploy.yml`:
`npm ci`, `check:cardgen`, `generate`, then a force-push of the output to
`gh-pages`. So pushing to `main` publishes. The site is served from the subpath
`/karuta-dc/` (`NUXT_APP_BASE_URL`), and `NITRO_PRESET=github_pages` writes the
`.nojekyll` file that `_nuxt/` depends on.

## File map

```
app/
  pages/index.vue          home; `tools` array lists the tools
  pages/cc-gen.vue         the generator, in <ClientOnly>, layout "tool"
  layouts/                 default.vue, and tool.vue (same, less padding)
  components/SiteBar.vue   site navigation, drawn as a browser tab
  assets/css/main.css      Tailwind @theme tokens, --preview-max-h
  composables/useCardgen.ts   ALL generator state and actions
  components/cardgen/      auto-imported as <Cardgen*>
    App.vue                shell; picks the step, sets public base, preloads sprite
    SetupStep.vue          step 1: background, mode and team-size toggles
    WinnersStep.vue        step 2, winners: fields shown 2nd, 1st, 3rd
    VersusStep.vue         step 2, versus: builder on the left, gallery on the right
    MatchupDrawer.vue      card fields for the matchup being built or edited
    MatchupChip.vue        one gallery entry
    CardField.vue          one browse/drop/drag slot
    OwnerColor.vue         owner colour square and its picker grid
    CanvasPreview.vue      live preview plus per-slot drag handles
    CardEditModal.vue      move/resize the redaction boxes by hand
    ConfirmModal, Toast, Toggle
  utils/cardgen/           framework-free logic
    types.ts               shared types; CARD, UNIT, BACKGROUND constants
    presets.ts             the six layouts, buildScene, dealing and shuffling
    owners.ts              owner colours: the grid, hand-out order, settleColors
    render.ts              renderScene, the only drawing path
    redact.ts              orchestrates the masking pipeline
    frames.ts              stage 1: frame matching
    detect.ts              stage 2: dark-bar scan
    ocr.ts                 stage 3: Tesseract
    frame-data.ts          GENERATED plate positions
    marks.ts               rasterises the SVG marks
    images.ts              asset loading, URL release, public paths
    export.ts              PNG/zip output, save dialog, file names
  assets/cardgen/
    frames/                488 template JPGs, build input only (483 unique)
    marks/                 VS and rank SVGs
    test-cards/            12 real cards; frames.json gives each one's frame
public/
  card-frame-masks/<id>.png   GENERATED plate outlines, fetched per match
  card-frame-prints.png       GENERATED ~600 KB matching sprite
scripts/
  cardgen-check.mjs        bundles cardgen-check.ts with esbuild and runs it
  cardgen-check.ts         the assertions
  png.ts                   small PNG codec for the checks
  frames/*.py              the two generators
```

Deeper notes: `app/assets/cardgen/frames/README.md` (matching, adding frames)
and `app/assets/cardgen/marks/README.md`.

## Generator behaviour

**Step 1 (`setup`)**: pick a background (required) and two settings,
`mode` (`versus` | `winners`) and `teamSize` (`singles` | `duos`). Changing
`teamSize` discards all matchups and the draft; changing `mode` discards nothing.

**Step 2, winners**: 3 slots (singles) or 6 (duos). Download needs all filled.

**Step 2, versus**:
- *Pair* / *Trio* open a draft with 2 or 3 sides; duos puts two cards on each.
- *Multi* takes many files and deals them into matchups, using as few trios as
  possible. Leftovers open as a half-filled pair draft.
- Clicking outside the builder column commits a complete draft; an incomplete
  one is left open. Buttons commit it on click rather than on press, because
  closing the drawer moves them. The drawer's Delete removes the whole matchup when editing.
- *Shuffle* redeals every card across the existing matchup shapes, keeping
  cards with the same owner off opposing sides (duos teammates may share one).
  If that is impossible it uses the fewest clashes it finds and shows a toast.
  Only Shuffle looks at owners; dealing a *Multi* upload and dragging do not.
- Each filled field in the drawer has an optional *Owner* name and a colour,
  shown as a dot on the gallery chips only, never in the preview or exports. *Clear* asks for
  confirmation first.
- *Download* gives a PNG for one matchup, a zip for several. Each chip can also
  download on its own.

**Dragging** one card onto another swaps them, using the custom MIME type
`CARD_MIME` to tell this from file drops. Scopes are `DRAFT`, `WINNERS`, or a
matchup id. Swaps work within the draft, within winners, or between committed
matchups; never across those, nor with the matchup currently open for editing.

## Architecture and invariants

**State.** `useCardgen()` is a lazy module-level singleton, not `useState`
(it holds Blobs, which cannot be serialised). It returns a plain object of refs,
so templates use `gen.foo.value`. Assets are `markRaw`: replace card objects and
arrays, never mutate them. File type checks belong in the store (`accepts`), so
picking and dropping behave alike. `toast` is for rejected files; `error` is
for failed work.

**Owners** are in a map in the store keyed by card `src`, not on `CardImage`, so
they survive mask upgrades and edits; use `ownerOf`/`setOwner`. They apply as
typed, not when the draft is committed. A replaced image has a new `src` and so
starts with no owner. Names compare through `ownerKey` (case and spacing
ignored). The separation is in `redealCards` in `presets.ts`.
Colours are held per owner (by `ownerKey`), never shared, and freed lazily: read
them through `ownerColor`/`colorHolders`, not the raw map. Greys are handed out
last on purpose, though they are first in the grid.

**Object URLs.** Each asset owns one. Call `revokeAsset` when dropping an asset,
exactly once. Because cards move between slots, decide what to free with
`released(gone, kept)`, a set comparison, never slot by slot. While editing, the
committed matchup still owns its original cards.

**Coordinates** (`types.ts`):
- *Canvas space*: output pixels. Slots and marks.
- *Card space*: a fixed 274 x 405 grid over any card image. Redaction boxes.
- *Plate data* in `frame-data.ts`: thousandths of the frame, which sits at
  `FRAME_INSET` (254 x 380, 10 px in and 10 px down) within the card.

**Rendering.** Preview and export both go through `renderScene`; keep it that
way so they cannot drift. Order: background stretched to fill, each card
followed by its mask or boxes, then marks. A frame mask PNG takes precedence
over the boxes, which are the fallback if it fails to load.

**Layouts** (`presets.ts`). `layoutFor` picks one of six and `buildScene` makes
the `Scene`. Canvases are always 5:3 and sized so that cards come out at native
size:

| Layout | Used for | Canvas |
|---|---|---|
| `cards-2` / `cards-3` | versus singles pair / trio | 877x526 / 1014x608 |
| `pairs-2` / `pairs-3` | versus duos pair / trio | 1266x760 / 1885x1131 |
| `winners-cards` / `winners-pairs` | winners singles / duos | 1260x756 |

The nominal background is 1920 x 1152, though no layout exports at that size.
Winners singles draws cards at 1.2x and its positions are tuned to the user's
podium template. Winners layouts draw no marks, because the background art
carries 1st/2nd/3rd; the rank SVGs are currently unused. Slot order is always
1st, 2nd, 3rd; only `WinnersStep.vue` reorders for display.

**Masking pipeline** (`redact.ts`). Result is recorded in `CardImage.detect`:

1. `frame`: `matchFrame` compares border lightness and relief with the library
   by correlation, since the bot recolours frames. Accepts at score >= 0.50 and
   a lead >= 0.12 over the nearest frame with different plates, and only if the
   card has the right tone where the plates should be. Gives an exact mask.
2. `pixel`: `detectOnImage` scans for the dark bars. If both are missed the
   result is `fallback`, the generous default boxes.
3. `ocr`: after a `pixel` or `fallback` result only, reads the text in the
   background and swaps in the result by card `src`, so `refineLater` must be
   called after the card is placed in state. `mergeBoxes` only ever adds
   coverage, since readings can be partial or wrong; `redactions` can therefore
   hold more than two boxes. `detect` becomes `ocr` only if both ends were read.
   Tesseract's confidence is ignored on purpose: it scores correct codes at 0
   for not being words. OCR needs a browser, so the checks do not cover it.

`manual` means the user moved a box: this drops the frame mask, and nothing
automatic may overwrite it. Stages 1 and 2 finish before a card is shown.
Thresholds err towards rejecting a match, because a wrong frame exposes the
code. They were calibrated on `test-cards/`; re-run the checks if you tune them.

**Public paths.** Anything fetched from `public/` by the generator goes through
`publicUrl()`, with its base set in `App.vue`. A bare `/file.png` breaks on
GitHub Pages. Never pass an object URL through it.

**Saving.** `chooseSave` must run straight from the click, before rendering,
or the browser's file picker refuses to open. Browsers without the picker get
an ordinary download.

## Conventions

- Pages and components are plain JS `<script setup>`; the composable and utils
  are TypeScript. Style: no semicolons, single quotes, 2-space indent.
- Comments explain *why*, in full sentences. Match that.
- Use the colour tokens in `main.css` (`canvas`, `surface`, `ink`, `accent`,
  `line`, `muted`, `danger`, `danger-soft`), not raw colours. Dark theme only.
- All text is scaled by `--text-scale` in `main.css` (now 2). Use the `text-*`
  classes, or multiply a one-off size by it, and give boxes around text
  `min-h`/`min-w` and padding rather than fixed sizes.
- Generator code uses **relative imports, not `~/`**, so it can be reused by
  another site. Keep it portable.
- Keep browser APIs out of module top level in `utils/cardgen/`: the checks
  import it under Node.
- Never hand-edit generated files (marked GENERATED above, plus
  `vs-default.svg`).

## Common tasks

- **Add a tool:** add `app/pages/<route>.vue` with
  `definePageMeta({ layout: 'tool' })`, wrap browser-only parts in
  `<ClientOnly>`, add it to `tools` in `index.vue`, and to the README table. Do
  not create a `public/` folder with the same name as a route; it shadows the
  page.
- **Add a frame:** put `frame-<name>.jpg` in `assets/cardgen/frames/`, run
  `build:frames`, look at the new mask over its template (the finder can pick
  the wrong patch and still score well; fix it in `BY_HAND` in
  `build-frames.py`), commit the three generated outputs, run the checks.
- **Add a test card:** put the PNG in `test-cards/` and its frame in
  `frames.json`.
- **Change a layout:** edit the constants in `presets.ts` and the expected
  numbers in `cardgen-check.ts`.

## Known issues

- **An unrecognised frame can still leave a code uncovered.** Tested on the first
  10 test cards with frame matching bypassed, scan plus OCR fully missed 2 of 20
  plates, where the scan boxed the wrong thing and the text was not read. The
  edit modal warns in red unless both ends were read. The real fix for a given
  card is to add its frame template.
- OCR downloads its worker and language data from the jsDelivr CDN on first
  use, so it needs a connection. The images themselves stay local.
- `layers/cardgen/` and `server/` hold only empty folders and are untracked; the
  live code is in `app/`.
