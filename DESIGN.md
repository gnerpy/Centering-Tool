# Design: Vanity Compact
**Date:** 2026-11-17 · **Status:** confirmed — locked by the user 2026-11-17
**Archetype:** Innocent (primary), inflected by Ruler/Lover on one dimension only: the reserved metal as reward · **Register:** calm structure · expressive at: Home (the bleed), the PSA 10 verdict (rose gold + sparkle)
**Grounding:** a 1950s Stratton powder compact's rose-gold lid with a mirror inside + a Ladurée macaron box's pastel ground with a single gilt line
**DNA:** Art Deco / Luxury + type voice from Playful Geometric · **Dominant axis:** colour strategy (rose gold is an event, never a default)
**Composition:** Poster Bleed (dealer hand 2 of 5: family `art-deco-luxury`, discipline `poster-bleed`, variance 8, hue 336, signature `footnote-apparatus`; seed `centering-bench|2026-11-17|0|pin:chroma=muted,hue=pink`, `scripts/dealer.mjs`)
**Pins:** hue = pink band, chroma = muted (dealer pins). Plus the research doc's settled visual decisions (user law): blush & cream light, deep plum dark, rounded bubbly shapes, a playful rounded heading face, softness from roundness and gentle shadow (no gloss or chrome), a bubbly shell around a crisp core, rose gold reserved for the moved guide and a PSA 10, the guide spec, sparkle on PSA 10 only, a miss in berry with no sparkle, no red anywhere, tabular figures, plain-spoken labels. One flagged deviation: berry *text and deep* steps use palette.mjs `balanced`, not `muted` (see Colour).

## Direction

A rose-gold compact: a soft blush-and-cream case you're happy to open, and inside it a mirror that tells the truth to 0.02 mm. The shell (Home, Scan, Unfinished, Library, Phone connect) is round, sweet and roomy. The core (the card, the eight guides, the numbers) is crisp and still. Rose gold is the clasp: it appears only when something matters now, so the user learns to trust it. Deep plum carries the same character into the dark, never matte black.

## Signature move

**The footnote apparatus.** Secondary detail is set as real footnotes, never as tooltips or a second line of chrome:
- The other-companies line under the PSA verdict reads like a certificate: each company's figure that is unverified carries a superscript mark (¹), and the footnote under the line says those thresholds are approximate.
- The Home learning note ("tuned from N confirmed cards") is a sidenote whose **Details** disclosure opens the numbers.
- Library sort/filter notes ("sorted by worse axis") sit as one footnote under the ledger header.

How it is set:
- Markers are Figtree 600 at `--text-xs`, raised 0.4em, in `--accent-text`.
- Footnote text is `--text-xs` or `--text-sm`, `--text-secondary`, after a 24 px hairline rule in `--border`.
- Markers are never rose gold, and a footnote is never a hover-only reveal.

## Expressive moments

Everything not listed here holds the calm structure register.

1. **Home: the bleed (dial up to the family's committed end).**
   - The newest confirmed PSA 10 scan bleeds as the ground of the top half of Home. On phone, the doors are pinned to the lower edge in the thumb zone; on desktop, to the lower-left.
   - The scan sits under a `--background` → transparent scrim from the doors' edge, so door text never sits on the image.
   - First run, or no 10 yet: the bleed is an oversized Fredoka "10" letterform in `--border-subtle` on `--background`, cropped by the viewport edge. It is not a metric hero: it carries no label, number row or stats.
2. **The PSA 10 verdict (dial up, briefly).**
   - The grade sits on a rose-gold pill: `--verdict-10-fill`, with a soft sheen from `--verdict-10-sheen` (top-left) to `--verdict-10-fill` (bottom-right), and `--verdict-10-text` ink.
   - One brief sparkle plays around the pill (see Motion).
   - This is the only gradient in the product, and it is a *background*, never text.
3. **The guide being moved (functional, not celebratory).** The active guide's core turns `--guide-active` (rose gold) and keeps its berry outline. Nothing else on the stage changes colour.

**A miss** (PSA 9 and below) is set in `--verdict-miss` (berry) on the same pill shape, with an outline in place of the fill: no fill, no sparkle, no rose gold.

## Type

- **Display:** Fredoka, variable (`wght` 500–600, `wdth` 100). Stack: `"Fredoka", ui-rounded, "Arial Rounded MT Bold", sans-serif`. Used for headings, door labels, the grade word ("PSA 10") and the first-run "10".
  - Fredoka has **proportional** figures (verified), so it never sets a number that changes.
- **Body:** Figtree, variable (`wght` 400–700). Stack: `"Figtree", "Segoe UI", -apple-system, sans-serif`. Used for all UI text, labels, footnotes and **every number**.
  - Live numbers use `font-variant-numeric: tabular-nums lining-nums`. Tabular figures were verified in Chrome: "1111" and "0000" both set at 99.7 px.
  - The verdict ratio ("51.9 / 48.1"), both axes, mm margins, counts and the Library columns are all Figtree with `tabular-nums`, so no width ever jumps.
- **Pairing logic:** Fredoka's geometric-rounded skeleton over Figtree's geometric-humanist skeleton is a harmony pairing (matched structure, appendix A), not the uncanny middle. Figtree is not Inter/Roboto/Open Sans/system-ui.
- **Source:** Google Fonts. Self-host both in `static/fonts/` (woff2) for the offline local app; Google's CDN is acceptable in mocks only.
- **Deco touch:** small section labels (e.g. "Centering") are Figtree 600, uppercase, `letter-spacing: 0.08em`, `--text-xs`/`--text-sm`, `--text-secondary`.

**Scale:** base 16 px, major third (1.25) upward; two practical steps below base.

| Token | rem | px | Use |
|---|---|---|---|
| `--text-xs` | 0.75 | 12 | footnotes, footnote markers, caps labels (never body) |
| `--text-sm` | 0.875 | 14 | secondary labels, phone strip status, captions |
| `--text-base` | 1 | 16 | body, controls (phone minimum for body) |
| `--text-lg` | 1.25 | 20 | margin line, both axes, sheet titles |
| `--text-xl` | 1.5625 | 25 | page titles (phone), door labels |
| `--text-2xl` | 1.953 | 31.25 | page titles (desktop) |
| `--text-3xl` | 2.441 | 39.06 | verdict ratio (phone) |
| `--text-4xl` | 3.052 | 48.83 | verdict ratio (desktop), first-run "10" scales from here with `clamp()` |

**Leading:** display 1.1 · UI labels 1.3 · body 1.5.
**Weights:** Fredoka 500 (headings) and 600 (grade word, doors). Figtree 400 (body), 500 (controls), 600 (labels, footnote marks), 700 (the verdict ratio only).

## Colour tokens

**How these were made.** Every value is a `palette.mjs` ramp step. No hex was hand-picked. Six runs, one per pinned colour family, are composed by role. The arc is analogous: plum 336 → berry 354 → blush 12 → rose gold 30 → cream 75, one warm turn of the wheel.

| Run | Command | Exit | Report |
|---|---|---|---|
| plum (dealt hue) | `node palette.mjs --seed 336 --chroma muted --harmony mono` | 0 | 12/12 PASS |
| berry (text, deep) | `node palette.mjs --seed 354 --chroma balanced --harmony mono` | 0 | 12/12 PASS |
| berry (solid) | `node palette.mjs --seed 354 --chroma muted --harmony mono` | 0 | 12/12 PASS |
| blush | `node palette.mjs --seed 12 --chroma muted --harmony mono` | 0 | 12/12 PASS |
| rose gold | `node palette.mjs --seed 30 --chroma muted --harmony mono` | 0 | 12/12 PASS |
| cream + functional | `node palette.mjs --seed 75 --chroma muted --harmony mono` | 0 | 12/12 PASS |

**Not adopted from palette.mjs:**
- Its `--error-*` ramp (hue 25, a muted red). Errors are berry.
- Its neutral grounds (`#fdfcfd` / `#131213`). They are neither blush/cream nor plum, and `#131213` is the matte-black look the user rejected.

**Why berry is `balanced`.** Muted berry-11 (`#845266`) rendered grey-mauve, indistinguishable from secondary text, so a miss would read as a quiet label rather than a verdict. Balanced berry-9 (`#e15397`) is hot pink, which is ruled out, so the berry *solid* stays muted (`#c76e94`). Only the berry text and deep steps use balanced.

**Composition and verification:** `.design-foundations/build/2026-11-17-centering-bench-phase-3-tokens.mjs` loads palette.mjs's own `ramp()` and `contrast()` and emits this block.

```css
/* Light (default). Constants (no mode change) first, then the light ramps, then aliases. */
:root {
  /* constants: the same in both modes */
  --cream-1: #fffcf9;      /* 75 muted light 1 */
  --cream-2: #fcf8f3;      /* 75 muted light 2 */
  --cream-12: #f3e6d5;     /* 75 muted dark 12 */
  --blush-2: #fff6f7;      /* 12 muted light 2 */
  --blush-3: #ffebec;      /* 12 muted light 3 */
  --blush-4: #ffdfe1;      /* 12 muted light 4 */
  --blush-6: #f9c2c7;      /* 12 muted light 6 */
  --blush-10: #b05d69;     /* 12 muted light 10 */
  --rose-gold-6: #f9c3ba;  /* 30 muted light 6  - sheen highlight, active guide core */
  --rose-gold-7: #f1b1a6;  /* 30 muted light 7  - sparkle glints */
  --rose-gold-8: #df9588;  /* 30 muted light 8  - PSA 10 fill */
  --rose-gold-ink: #3d2437;/* 336 muted light 12 - ink on rose gold, both modes */
  --berry-12: #461e30;     /* 354 balanced light 12 - light accent hover */
  --berry-ink: #311923;    /* 354 balanced dark 3 - guide outline, both modes */

  /* light ramps */
  --plum-12: #3d2437;      /* 336 muted light 12 - plum ink */
  --mist-11: #676166;      /* 336 muted neutral light 11 */
  --berry-3: #ffeaf1;      /* 354 balanced light 3 */
  --berry-9: #c76e94;      /* 354 muted light 9 */
  --berry-10: #b15e82;     /* 354 muted light 10 */
  --berry-11: #934568;     /* 354 balanced light 11 */
  --berry-on-solid: #140a0e; /* 354 muted light on-solid */
  --success-3: #e6f6e6;  --success-9: #84cc86;  --success-11: #486e49;  /* FUNCTIONAL 145 muted */
  --warning-3: #f6f0e4;  --warning-9: #ceb47e;  --warning-11: #6f6144;  /* FUNCTIONAL 85 muted */
  --info-3: #e7f2fa;     --info-9: #7aabce;     --info-11: #4c677a;     /* FUNCTIONAL 240 muted */

  /* semantic aliases */
  --background: var(--blush-3);
  --surface: var(--cream-1);
  --surface-raised: var(--cream-1);
  --surface-hover: var(--blush-2);
  --stage: var(--cream-2);
  --border-subtle: var(--blush-4);
  --border: var(--blush-6);
  --border-strong: var(--blush-10);
  --text: var(--plum-12);
  --text-secondary: var(--mist-11);
  --accent-bg-subtle: var(--blush-4);
  --accent-solid: var(--berry-11);
  --accent-solid-hover: var(--berry-12);
  --accent-on-solid: var(--cream-1);
  --accent-text: var(--berry-11);
  --error-3: var(--berry-3);
  --error-9: var(--berry-9);
  --error-11: var(--berry-11);
  --verdict-miss: var(--berry-11);
  --verdict-10-fill: var(--rose-gold-8);
  --verdict-10-sheen: var(--rose-gold-6);
  --verdict-10-text: var(--rose-gold-ink);
  --guide-core: var(--cream-1);
  --guide-outline: var(--berry-ink);
  --guide-active: var(--rose-gold-6);
}

/* Dark: only what changes. Apply under :root[data-theme="dark"] AND
   @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } } */
:root[data-theme="dark"] {
  --plum-2: #1e171c;       /* 336 muted dark 2 - stage */
  --plum-3: #2b1d28;       /* 336 muted dark 3 - background */
  --plum-4: #382232;       /* 336 muted dark 4 - surface */
  --plum-5: #45263e;       /* 336 muted dark 5 - raised / hover */
  --plum-6: #542b4b;       /* 336 muted dark 6 - border */
  --plum-9: #cb76b8;       /* 336 muted dark 9 - control outline */
  --mist-11: #bcb5ba;      /* 336 muted neutral dark 11 */
  --berry-3: #311923;      /* 354 balanced dark 3 */
  --berry-9: #c76e94;      /* 354 muted dark 9 */
  --berry-10: #d982a6;     /* 354 muted dark 10 */
  --berry-11: #f099bc;     /* 354 balanced dark 11 */
  --berry-on-solid: #140a0e; /* 354 muted dark on-solid */
  --success-3: #1a261a;  --success-9: #84cc86;  --success-11: #9bc49b;
  --warning-3: #262219;  --warning-9: #ceb47e;  --warning-11: #c5b696;
  --info-3: #1b2329;     --info-9: #7aabce;     --info-11: #9fbcd1;

  --background: var(--plum-3);
  --surface: var(--plum-4);
  --surface-raised: var(--plum-5);
  --surface-hover: var(--plum-5);
  --stage: var(--plum-2);
  --border-subtle: var(--plum-5);
  --border: var(--plum-6);
  --border-strong: var(--plum-9);
  --text: var(--cream-12);
  --text-secondary: var(--mist-11);
  --accent-bg-subtle: var(--plum-5);
  --accent-solid: var(--berry-9);
  --accent-solid-hover: var(--berry-10);
  --accent-on-solid: var(--berry-on-solid);
  --accent-text: var(--berry-11);
  /* --error-*, --verdict-*, --guide-* aliases resolve exactly as in light. That works because
     this block sits on :root itself. If a theme is ever scoped to a sub-element (as in
     mocks/dna-preview.html), re-declare every alias inside that scope. */
}
```

**Colour roles (the rules the tokens encode):**
- **Everyday accents are blush and berry.** Blush is fills and selection (`--accent-bg-subtle`). Berry is the one primary pill per screen (`--accent-solid`), links and the miss (`--accent-text`, `--verdict-miss`).
- **Rose gold appears in exactly two places:** the active guide (`--guide-active`) and the PSA 10 verdict (`--verdict-10-*`). Nowhere else: not buttons, not nav, not the 10 count on Home, not the Library filter.
- **Rose gold is never text.** On cream it would fail AA. It is a fill carrying plum ink (5.84:1), or a line.
- **No traffic lights.** Success, warning and info exist for system states only: Saved, Changed (since confirmed), and the connection banner. They never encode a verdict or a grade. The verdict speaks only rose gold (10) or berry (everything else).
- **Errors are berry,** with plain words and an icon. There is no red anywhere: the banned band (OKLCH hue 15–40 with chroma > 0.12) holds 0 of the 51 colour tokens.

### Contrast (DW-3.2)

Run with `node .design-foundations/build/2026-11-17-centering-bench-phase-3-tokens.mjs`. It exits 0: ALL PASS, 86 text/non-text pairs, 64 guide summary rows, 4 analytic guide floors, 18,320 per-block guide checks, 51 band checks.

| Pair | Kind | Target | Light | Dark |
|---|---|---|---|---|
| `--text` on `--background` | text | 4.5:1 | 12.18:1 PASS | 13.06:1 PASS |
| `--text-secondary` on `--background` | text | 4.5:1 | 5.27:1 PASS | 7.99:1 PASS |
| `--accent-text` on `--background` | text | 4.5:1 | 5.57:1 PASS | 7.63:1 PASS |
| `--text` on `--surface` | text | 4.5:1 | 13.64:1 PASS | 11.84:1 PASS |
| `--text-secondary` on `--surface` | text | 4.5:1 | 5.91:1 PASS | 7.25:1 PASS |
| `--accent-text` on `--surface` | text | 4.5:1 | 6.24:1 PASS | 6.92:1 PASS |
| `--text` on `--surface-raised` | text | 4.5:1 | 13.64:1 PASS | 10.68:1 PASS |
| `--text-secondary` on `--surface-raised` | text | 4.5:1 | 5.91:1 PASS | 6.54:1 PASS |
| `--accent-text` on `--surface-raised` | text | 4.5:1 | 6.24:1 PASS | 6.24:1 PASS |
| `--text` on `--surface-hover` | text | 4.5:1 | 13.13:1 PASS | 10.68:1 PASS |
| `--text-secondary` on `--surface-hover` | text | 4.5:1 | 5.69:1 PASS | 6.54:1 PASS |
| `--accent-text` on `--surface-hover` | text | 4.5:1 | 6.01:1 PASS | 6.24:1 PASS |
| `--text` on `--stage` | text | 4.5:1 | 13.19:1 PASS | 14.31:1 PASS |
| `--text-secondary` on `--stage` | text | 4.5:1 | 5.71:1 PASS | 8.75:1 PASS |
| `--accent-text` on `--stage` | text | 4.5:1 | 6.03:1 PASS | 8.36:1 PASS |
| `--text` on `--accent-bg-subtle` | text | 4.5:1 | 11.22:1 PASS | 10.68:1 PASS |
| `--text-secondary` on `--accent-bg-subtle` | text | 4.5:1 | 4.86:1 PASS | 6.54:1 PASS |
| `--accent-text` on `--accent-bg-subtle` | text | 4.5:1 | 5.13:1 PASS | 6.24:1 PASS |
| `--accent-on-solid` on `--accent-solid` | text | 4.5:1 | 6.24:1 PASS | 5.64:1 PASS |
| `--accent-on-solid` on `--accent-solid-hover` | text | 4.5:1 | 13.8:1 PASS | 7.13:1 PASS |
| `--verdict-miss` on `--surface` | text | 4.5:1 | 6.24:1 PASS | 6.92:1 PASS |
| `--verdict-miss` on `--stage` | text | 4.5:1 | 6.03:1 PASS | 8.36:1 PASS |
| `--verdict-10-text` on `--verdict-10-fill` | text | 4.5:1 | 5.84:1 PASS | 5.84:1 PASS |
| `--verdict-10-text` on `--verdict-10-sheen` | text | 4.5:1 | 8.99:1 PASS | 8.99:1 PASS |
| `--verdict-10-text` on `--guide-active` | text | 4.5:1 | 8.99:1 PASS | 8.99:1 PASS |
| `--error-11` on `--error-3` | text | 4.5:1 | 5.56:1 PASS | 7.72:1 PASS |
| `--error-11` on `--surface` | text | 4.5:1 | 6.24:1 PASS | 6.92:1 PASS |
| `--error-11` on `--background` | text | 4.5:1 | 5.57:1 PASS | 7.63:1 PASS |
| `--success-11` on `--success-3` | text | 4.5:1 | 5.19:1 PASS | 8.06:1 PASS |
| `--success-11` on `--surface` | text | 4.5:1 | 5.7:1 PASS | 7.46:1 PASS |
| `--success-11` on `--background` | text | 4.5:1 | 5.09:1 PASS | 8.22:1 PASS |
| `--warning-11` on `--warning-3` | text | 4.5:1 | 5.33:1 PASS | 7.93:1 PASS |
| `--warning-11` on `--surface` | text | 4.5:1 | 5.92:1 PASS | 7.28:1 PASS |
| `--warning-11` on `--background` | text | 4.5:1 | 5.29:1 PASS | 8.03:1 PASS |
| `--info-11` on `--info-3` | text | 4.5:1 | 5.24:1 PASS | 8.03:1 PASS |
| `--info-11` on `--surface` | text | 4.5:1 | 5.82:1 PASS | 7.34:1 PASS |
| `--info-11` on `--background` | text | 4.5:1 | 5.2:1 PASS | 8.09:1 PASS |
| `--border-strong` on `--surface` | non-text | 3:1 | 4.45:1 PASS | 4.73:1 PASS |
| `--accent-solid` on `--surface` | non-text | 3:1 | 6.24:1 PASS | 4.22:1 PASS |
| `--error-9` on `--surface` | non-text | 3:1 | 3.38:1 PASS | 4.22:1 PASS |
| `--border-strong` on `--background` | non-text | 3:1 | 3.97:1 PASS | 5.21:1 PASS |
| `--accent-solid` on `--background` | non-text | 3:1 | 5.57:1 PASS | 4.65:1 PASS |
| `--error-9` on `--background` | non-text | 3:1 | 3.01:1 PASS | 4.65:1 PASS |

Every pair is held to the body-text target (4.5:1), including the ones that will only ever be large. The phone strip's small status labels (carried from the mock review) are `--text-secondary` or `--accent-text` at `--text-sm`; they clear 4.5:1 on every ground in both modes, at worst 4.86:1 on `--accent-bg-subtle`.
`--error-9` on `--background` (light) is 3.01:1, so it passes with no headroom. Use `--error-9` for icon fills on `--surface` (3.38:1), not on the blush ground.

## Guides (DW-3.3)

The guides sit on the scan, so they are mode-independent tokens. Only the stage around the card changes with the mode.

| Token | Value | Spec |
|---|---|---|
| `--guide-core` | `--cream-1` `#fffcf9` | the white line |
| `--guide-outline` | `--berry-ink` `#311923` | thin deep-berry outline, kept in every state |
| `--guide-active` | `--rose-gold-6` `#f9c3ba` | the core of the guide being dragged or nudged |
| `--guide-core-width` | 1.5px | the core, at the displayed scale |
| `--guide-outline-width` | 1px | each side, so 3.5px total |
| `--guide-dash` | `6px 4px` | dashed = print frame; solid = cut edge |

- Line caps are `butt`, never round: a rounded end would blur where the line stops.
- The guides never animate.

**Card-border samples, from the user's own scans.** Each region is cut into blocks of about 0.25 mm (12 px at 1200 dpi, 6 px at 600 dpi), so halftone dots blend as the eye sees them. Every block is kept and checked, not only the summary values. Sampler: `.design-foundations/build/2026-11-17-centering-bench-phase-3-border-blocks.py`. Every block's colour is in `…-border-blocks.json`.

| Border | Card and file | Region (px) | Blocks | Median | p5 | p95 | Darkest … lightest block |
|---|---|---|---|---|---|---|---|
| Yellow | Kyogre, top border. `samples/sheet-4-cards.jpg` | x 800–3400, y 4420–4516 | 1728 | `#d8b633` | `#d2b433` | `#dbbb36` | `#d1b22e` … `#ddc33c` |
| Silver | Jolteon (Prismatic Evolutions), left border; the printed silver runs light-to-dark. `C:\Users\gavin\Pictures\Cards\img20260913_17245949.png` (copy in `uploads/`) | x 330–402, y 4700–8550 | 1920 | `#7f8376` | `#5b5f51` | `#b4baad` | `#565448` … `#bec3b5` |
| Dark | Mega Rayquaza ex, left border. `uploads/img20261113_17453839.png` | x 503–527, y 4250–5650 | 932 | `#23252b` | `#060608` | `#433d4b` | `#020306` … `#b0b2b5` |

A real silver border exists in the scans, so no stand-in was needed. Team Rocket's Moltres ex in `samples/sheet-4-cards.jpg` is a second silver-bordered card.

**Pass rule.** WCAG 1.4.11 non-text, for a two-ink line:
- The core and the outline must be at least 3:1 apart.
- Against the ground, the better of the two inks must reach at least 3:1.

When one ink is lost, the other carries the line. On the dark border the berry outline is only 1.06:1, but the white core is 14.99:1.

**Why no border colour can fail (analytic floor).** A two-ink line has one worst possible ground luminance, Yg\*:
- Yg\* = √((Yc + 0.05)(Yo + 0.05)) − 0.05, where Yc and Yo are the core and outline luminances.
- At Yg\*, both inks contrast equally with the ground, at √(core : outline).
- So when core : outline is 9:1 or more, the floor is at least 3:1 against **any** colour.

Both guides clear that bar, so no border on any card can hide them.

| Guide | Core / outline | Core : outline | Worst possible ground (analytic) | Contrast there | Result |
|---|---|---|---|---|---|
| idle (white core) | `#fffcf9` / `#311923` | 15.88:1 | `#7e7e7e` (Y 0.2078) | 3.985:1 | PASS |
| active (rose gold core) | `#f9c3ba` / `#311923` | 10.47:1 | `#6f6f6f` (Y 0.1593) | 3.235:1 | PASS |

**Every block of the user's borders** (identical in light and dark: the scan does not change with the theme):

| Guide | Border | Blocks | Below 3:1 | Weakest block | Weakest contrast | Result |
|---|---|---|---|---|---|---|
| idle (white core) | yellow | 1728 | 0 | `#d3b130` | 7.81:1 | PASS |
| idle (white core) | silver | 1920 | 0 | `#7a8071` | 3.99:1 | PASS |
| idle (white core) | dark | 932 | 0 | `#807e83` | 4.04:1 | PASS |
| active (rose gold core) | yellow | 1728 | 0 | `#d3b130` | 7.81:1 | PASS |
| active (rose gold core) | silver | 1920 | 0 | `#6c7164` | 3.24:1 | PASS |
| active (rose gold core) | dark | 932 | 0 | `#6e6f70` | 3.25:1 | PASS |

**Summary grounds and the stage** (for reading at a glance):

| Guide | Ground (hex) | Core vs ground | Outline vs ground | Core vs outline | Result |
|---|---|---|---|---|---|
| idle (white core) | yellow median `#d8b633` | 1.93:1 | 8.24:1 | 15.88:1 | PASS |
| idle (white core) | yellow p5 `#d2b433` | 1.99:1 | 7.97:1 | 15.88:1 | PASS |
| idle (white core) | yellow p95 `#dbbb36` | 1.84:1 | 8.64:1 | 15.88:1 | PASS |
| idle (white core) | yellow darkest `#d1b22e` | 2.03:1 | 7.82:1 | 15.88:1 | PASS |
| idle (white core) | yellow lightest `#ddc33c` | 1.72:1 | 9.23:1 | 15.88:1 | PASS |
| idle (white core) | silver median `#7f8376` | 3.8:1 | 4.18:1 | 15.88:1 | PASS |
| idle (white core) | silver p5 `#5b5f51` | 6.42:1 | 2.47:1 | 15.88:1 | PASS |
| idle (white core) | silver p95 `#b4baad` | 1.94:1 | 8.17:1 | 15.88:1 | PASS |
| idle (white core) | silver darkest `#565448` | 7.45:1 | 2.13:1 | 15.88:1 | PASS |
| idle (white core) | silver lightest `#bec3b5` | 1.76:1 | 9.01:1 | 15.88:1 | PASS |
| idle (white core) | dark median `#23252b` | 14.99:1 | 1.06:1 | 15.88:1 | PASS |
| idle (white core) | dark p5 `#060608` | 19.81:1 | 1.25:1 | 15.88:1 | PASS |
| idle (white core) | dark p95 `#433d4b` | 10.23:1 | 1.55:1 | 15.88:1 | PASS |
| idle (white core) | dark darkest `#020306` | 20.18:1 | 1.27:1 | 15.88:1 | PASS |
| idle (white core) | dark lightest `#b0b2b5` | 2.08:1 | 7.64:1 | 15.88:1 | PASS |
| idle (white core) | stage (light) `#fcf8f3` | 1.03:1 | 15.35:1 | 15.88:1 | PASS |
| active (rose gold core) | yellow median `#d8b633` | 1.27:1 | 8.24:1 | 10.47:1 | PASS |
| active (rose gold core) | yellow p5 `#d2b433` | 1.31:1 | 7.97:1 | 10.47:1 | PASS |
| active (rose gold core) | yellow p95 `#dbbb36` | 1.21:1 | 8.64:1 | 10.47:1 | PASS |
| active (rose gold core) | yellow darkest `#d1b22e` | 1.34:1 | 7.82:1 | 10.47:1 | PASS |
| active (rose gold core) | yellow lightest `#ddc33c` | 1.13:1 | 9.23:1 | 10.47:1 | PASS |
| active (rose gold core) | silver median `#7f8376` | 2.5:1 | 4.18:1 | 10.47:1 | PASS |
| active (rose gold core) | silver p5 `#5b5f51` | 4.23:1 | 2.47:1 | 10.47:1 | PASS |
| active (rose gold core) | silver p95 `#b4baad` | 1.28:1 | 8.17:1 | 10.47:1 | PASS |
| active (rose gold core) | silver darkest `#565448` | 4.91:1 | 2.13:1 | 10.47:1 | PASS |
| active (rose gold core) | silver lightest `#bec3b5` | 1.16:1 | 9.01:1 | 10.47:1 | PASS |
| active (rose gold core) | dark median `#23252b` | 9.88:1 | 1.06:1 | 10.47:1 | PASS |
| active (rose gold core) | dark p5 `#060608` | 13.06:1 | 1.25:1 | 10.47:1 | PASS |
| active (rose gold core) | dark p95 `#433d4b` | 6.75:1 | 1.55:1 | 10.47:1 | PASS |
| active (rose gold core) | dark darkest `#020306` | 13.3:1 | 1.27:1 | 10.47:1 | PASS |
| active (rose gold core) | dark lightest `#b0b2b5` | 1.37:1 | 7.64:1 | 10.47:1 | PASS |
| active (rose gold core) | stage (light) `#fcf8f3` | 1.47:1 | 15.35:1 | 10.47:1 | PASS |
| idle (white core) | stage (dark) `#1e171c` | 17.2:1 | 1.08:1 | 15.88:1 | PASS |
| active (rose gold core) | stage (dark) `#1e171c` | 11.34:1 | 1.08:1 | 10.47:1 | PASS |

The verification script runs every check in both modes and exits 0:
- 4 analytic floors.
- 18,320 block checks.
- 64 summary rows.

**Review fix (2026-11-17, after lock).** The first version used a `--rose-gold-7` core (`#f1b1a6`) on a `--berry-12` outline (`#461e30`). That pair is only 7.78:1, so its floor was 2.79:1. Mid-grey grounds around `#636363`–`#6e6e6e` defeated both inks. That was 10.8% of the Jolteon silver blocks and 0.4% of the Rayquaza blocks; median, p5 and p95 hid it.

The fix stays inside the locked families:
- The active core moves one step lighter within rose gold, to `--rose-gold-6`. This is the PSA 10 sheen tone.
- The outline moves to a deeper berry, `--berry-ink` `#311923`. It is palette.mjs 354 balanced, dark step 3: still hue 354, now L 0.25 instead of L 0.30.

The pair is now 10.47:1, with a floor of 3.235:1. This combination keeps the most margin while keeping both inks recognisably rose gold and berry.
- Darkening only the outline would have needed a near-black (C ≈ 0.02), which is no longer berry.
- Lightening only the core gave a floor of just 3.016:1.

**For Phase 4.** Idle white against active rose gold is 1.52:1, so colour alone cannot say "this guide is active" (WCAG 1.4.1). The active state needs a second cue that keeps precision intact, such as a handle on the guide or a label in the loupe. Do not use a wider core: that blurs the edge being measured.

## Space, shape, depth

```css
:root {
  /* type */
  --font-display: "Fredoka", ui-rounded, "Arial Rounded MT Bold", sans-serif;
  --font-body: "Figtree", "Segoe UI", -apple-system, sans-serif;
  --text-xs: 0.75rem; --text-sm: 0.875rem; --text-base: 1rem; --text-lg: 1.25rem;
  --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem; --text-4xl: 3.052rem;
  --leading-display: 1.1; --leading-ui: 1.3; --leading-body: 1.5;

  /* space: 4px base */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px;

  /* shape: varies by role, never one radius for everything */
  --radius-pill: 999px;   /* buttons, chips, segmented controls, toasts, the verdict pill */
  --radius-door: 32px;    /* Home doors and Scan's drop zone: the big bubbly capsules */
  --radius-sheet: 28px;   /* bottom sheets (top corners), panels, the connection banner */
  --radius-tile: 18px;    /* Unfinished sheet tiles, Library rows on phone */
  --radius-card: 4.76% / 3.41%; /* card-shaped scan tiles: a real card's 3 mm corner on 63 × 88 mm, so the tile IS the card */
  --radius-field: 12px;   /* inputs, the phone arrow pad's keys */
  --radius-loupe: 50%;

  /* depth: plum-tinted, three distinct levels, never pure black */
  --shadow-1: 0 1px 2px rgb(61 36 55 / 0.08), 0 2px 8px rgb(61 36 55 / 0.06);    /* tiles, chips at rest */
  --shadow-2: 0 2px 6px rgb(61 36 55 / 0.08), 0 10px 28px rgb(61 36 55 / 0.12);  /* doors, panels, pills */
  --shadow-3: 0 8px 20px rgb(61 36 55 / 0.14), 0 28px 64px rgb(61 36 55 / 0.20); /* sheets, loupe, toast */

  /* motion */
  --dur-micro: 100ms; --dur-standard: 300ms; --dur-large: 500ms;
  --ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);   /* no overshoot */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* sheets entering and leaving */
}
:root[data-theme="dark"] {
  --shadow-1: 0 1px 2px rgb(20 10 14 / 0.40), 0 2px 8px rgb(20 10 14 / 0.30);
  --shadow-2: 0 2px 6px rgb(20 10 14 / 0.40), 0 10px 28px rgb(20 10 14 / 0.45);
  --shadow-3: 0 8px 20px rgb(20 10 14 / 0.50), 0 28px 64px rgb(20 10 14 / 0.60);
}
```

- **Shell is bubbly.**
  - Generous padding: `--space-5`/`--space-6` inside doors and panels, `--space-7` between groups, `--space-3` within a group. Spacing groups content; it is not one uniform gap.
  - Every button is a pill.
  - Softness comes from radius and `--shadow-*` only: no inner highlights, no glossy top-gradient, no glass blur, no glow.
- **Core is crisp.**
  - The stage has no radius and no shadow. The card scan carries only its own physical corners.
  - Guides are butt-capped.
  - The loupe gets `--shadow-3` because it floats, but its contents are unfiltered.
  - Nothing soft sits on, blurs, or tints the line being nudged.
- **Dark elevation is lightness first.** Surfaces step up `--plum-3` → `--plum-4` → `--plum-5`, and shadows add only a little.
- **No card inside a card.** A container never holds another bordered or shadowed container. Group inside a surface with spacing and a hairline `--border-subtle` rule instead.

**Surface deltas** (surfaces.md: phone and desktop)

| | Phone | Desktop |
|---|---|---|
| Base text | 16 px | 16 px (UI labels may use `--text-sm`) |
| Scale in use | up to `--text-3xl` | up to `--text-4xl` |
| Min target | 44 × 44 pt, 8 pt apart (JOURNEY.md) | 24 px min, 32–40 px typical |
| Density | low–medium: shell padding `--space-5` | higher: shell padding `--space-6`, stage gets the width |
| Motion | full, same budget | full + hover previews (`hover: hover` only) |

## Motion

**Timing:**
- `--dur-micro` 100 ms: press, toggle, chip select.
- `--dur-standard` 300 ms: sheets, toasts, banners, panel changes.
- `--dur-large` 500 ms: the Home bleed fading in, and each sparkle glint.

**Easing:**
- `--ease-out` for entrances and state changes.
- `--ease-in-out` for sheets.
- Deco discipline: deliberate, never springy. No curve overshoots 1.

**Allowed to move:** `transform` and `opacity` only.
- Sheets rise and fall.
- Toasts fade in with a 4 px rise.
- A pressed pill scales to 0.97.
- The Home bleed fades in once.
- The sparkle.

**The PSA 10 sparkle (the only celebration):**
- Five four-point glints in `--rose-gold-6` and `--rose-gold-7` sit around the verdict pill, never over the card, the guides or the loupe.
- The glints are **decorative**: `aria-hidden`, and never the only signal. The pill's text "PSA 10" carries the verdict at 5.84:1. On cream the glints are only about 1.5–1.8:1, which is fine for decoration (WCAG 1.4.11 does not apply) but means they must never be the cue.
- Each glint scales 0 → 1 → 0 with opacity over 500 ms, staggered 60 ms, so the whole effect lasts under 800 ms.
- It plays **once**, when a card's verdict *settles* at 10: on Confirm, or on opening a card already at 10, not on every nudge.
- A verdict that flips 10 ↔ 9 while the user is nudging must not re-trigger it. Phase 4 owns the settle rule.
- On repeat views the pill and sheen show with no sparkle.

**Never moves:**
- Numbers: no count-ups and no rolling digits. Values swap in place.
- Guides and the loupe's contents.
- The verdict text while a guide is being adjusted.
- The miss: no shake, no flash.
- No ambient or looping motion, and no scroll-triggered reveals.

**`prefers-reduced-motion: reduce`:**
- Every transition becomes an opacity change of 100 ms or less, or happens instantly.
- The sparkle is replaced by a static ✦ (U+2726) beside the pill in `--rose-gold-8`, with the same sheen. It is decorative, like the glints: `aria-hidden`, never the only signal. It is 2.34:1 on cream and 6.09:1 on plum.
- The Home bleed appears without fading.

## Never (this project's tells at risk)

- **Identical rounded cards everywhere.**
  - Radius follows role (pill, door, sheet, tile, the card's own corner, field).
  - Library tiles are the scans themselves, not white cards holding scans.
  - No grid of icon + heading + blurb.
- **Nested cards** (the measured #1 Fable default). No bordered or shadowed container inside another.
- **Bounce, elastic or spring overshoot easing.** Nothing everywhere fading in from below on the same timing. No hover effects on everything.
- **Gradient text,** including the rose-gold sheen. The sheen is a background on the PSA 10 pill only.
- **Rose gold anywhere but the moved guide and the PSA 10 verdict.** Not buttons, nav, counts, filters, borders or focus rings. No second metallic.
- **Gloss, chrome, glass or glow.** No glassmorphism, `backdrop-filter` blur panels, inner highlights, neon, Y2K bubbles or chrome type. Softness is radius and shadow only.
- **Hot pink.** No vivid berry (balanced berry-9 `#e15397` and anything at that chroma). No Barbie pink fields.
- **Red, anywhere.** No colour token with OKLCH hue 15–40 and chroma > 0.12. Errors are berry, and palette.mjs's hue-25 error ramp is not used.
- **Traffic lights.** Success, warning and info never encode a verdict or a grade.
- **Matte black or neutral grey darks.** No `#131213`-style dark grounds. Dark mode is plum. No pure `#000` or `#fff` grounds (the guide core is `#fffcf9`).
- **Inter, Roboto, Open Sans, Arial, system-ui or Space Grotesk as the body font.** System fonts are fallbacks only.
- **A monospace font as "precision" shorthand.** Precision is Figtree with tabular figures.
- **Proportional figures on any live number.** Fredoka never sets a number that changes.
- **A uniform shadow on everything.** Three distinct, plum-tinted levels; never one 0.08–0.12-alpha black shadow repeated.
- **The purple-indigo triplet** (`#6366F1`, `#8B5CF6`, `#A855F7`), or a purple-to-blue gradient.
- **All-centred layouts.**
  - Home's bleed is edge-anchored and the doors are pinned to an edge.
  - Body text is left-aligned.
  - Centring is reserved for the Phone connect QR and the first-run "10".
- **A metric-dashboard hero.** No big number + small label + stat row on Home. The first-run "10" is a letterform, not a KPI.
- **Hover-only reveals and tooltips.** Footnotes and disclosures instead.
- **Em-dash-heavy, aphoristic or buzzword copy** (Phase 5). Keep the Bench's plain voice.

## Open questions

1. **Lock: resolved.** The user locked Vanity Compact as dealt on 2026-11-17. A post-lock review fix changed only the guide inks, within the locked rose-gold and berry families (see Guides).
2. **Active guide's second cue.** Phase 4 must add a non-colour cue (handle or loupe label) because white vs rose gold is only 1.52:1.
3. **Statuses.** Phase 4 maps Confirmed, Changed, Needs guides and Can't be scored onto these tokens. Suggestion:
   - Changed → `--warning-*`.
   - Can't be scored → `--text-secondary` + icon.
   - Needs guides → `--accent-text`.
   - Never rose gold.
4. **Fonts offline.** Self-host Fredoka and Figtree woff2 in `static/fonts/` so the local app renders correctly without internet.
5. **Home bleed source.** Use the newest confirmed PSA 10 card, cropped from its sheet. That needs a crop endpoint, or a CSS `object-position` on the sheet scan; confirm at the mock.
