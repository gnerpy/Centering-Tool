# Design Review: Phase 3 - Vanity Compact DNA

## Rendered Evidence (Step 0)
- Screenshots: `mocks/dna-preview-light.png`, `mocks/dna-preview-dark.png` (read, 1280x4600 each). Source: `mocks/dna-preview.html`; contract: `DESIGN.md`.
- Surface: a DNA spec sheet (type, colour swatches light/dark, guides on three real card borders, verdict pills, shell sample). Not a product screen.
- Recomputed independently: a separate WCAG/OKLCH script (`C:\Users\gavin\AppData\Local\Temp\v.mjs`) parsed the `DESIGN.md` CSS block; the user's scans were re-sampled with PIL/numpy.

## Assessment B - Deterministic Detector
- Command: `node scripts/detect.mjs mocks/dna-preview.html > C:\Users\gavin\AppData\Local\Temp\detect-p3.json`
- Exit: 0 (ran)
- Findings: 3 (`hero-eyebrow-chip` high, `em-dash-overuse` medium, `numbered-section-markers` advisory)
- Opened only after Assessment A findings were frozen: YES

## Triage
- Baseline: visual + usability
- Dispatched: design-dna, archetypes, foundations, fonts, color, ai-tells, surface, applied as the prompt directed (a colour/type system with a motion spec).
- Not applicable: data-viz (the swatch grids are not data encodings), content-design, journey, behavioral, because the mock carries placeholder copy only.
- Deferred: none. Doctrine reading was capped to the full text of `ai-tells.md` plus the pillar-taxonomy resolver. The other six doctrine files were not read in full, so no finding relies on them.

## Cross-Pillar Findings (ONE ranked report)
| Severity | Pillar | Problem | Principle | Fix |
|----------|--------|---------|-----------|-----|
| Critical | color / accessibility | The active guide (rose-gold-7 `#f1b1a6` core, berry-12 `#461e30` outline) has a dead zone. For ground luminance Y of about 0.13 to 0.16 (mid-grey, roughly `#636363` to `#6e6e6e`), neither core (below 3:1) nor outline (below 3:1) reaches 3:1. The best case is 2.79:1 (core/outline is 7.78:1, so the crossover is sqrt(7.78)). The silver border runs light to dark through that zone. On the user's own Jolteon scan, 12 px blocks (about 0.25 mm at 1200 dpi) over x 330-402, y 4700-8550: 10.8% of 1920 blocks fall below 3:1 for the active guide, minimum 2.79:1. On the Rayquaza dark border, 0.4% of 932 blocks fall below (min 2.79). The doc's median/p5/p95 rows all pass, but the percentiles skip the interior of the gradient. | WCAG 1.4.11 non-text contrast (3:1); sampling bias (three summary stats cannot certify a gradient) | Lighten the active core to rose-gold-6 `#f9c3ba` (luminance 0.627, crossover 3.02:1), or darken the outline to about `#2a0f1c`. Re-verify on per-block minima, not p5/median/p95. The idle white core is safe: its crossover is 3.7:1 and the measured minimum is 3.72. |
| Major | usability / process | `DESIGN.md` Status is "confirmed - locked by the user", but the rendered mock still says "Proposed. Awaiting your OK before anything is styled." `DESIGN.md` Open question 1 still says "The user must confirm this DNA (DW-3.1)". The contract contradicts itself. | Nielsen #4 consistency; single source of truth | Regenerate the mock's status pill to "Locked" and mark Open question 1 resolved. |
| Minor | visual / ai-tells | The mock's own prose uses 8 em-dashes, which `DESIGN.md` `## Never` lists as a tell ("Em-dash-heavy copy"). Detector: `em-dash-overuse`, "8 em-dashes in body copy". Register justification: this is internal scaffolding, not product copy, so it is non-blocking. | ai-tells Copy/Content Tells | Replace with periods or colons. |
| Minor | visual | Detector `hero-eyebrow-chip`: "eyebrow 'Centering Bench · proposed design DNA' above h1 'Vanity Compact'". Register justification: a spec-sheet header, not the product. | ai-tells layout tell | Drop it or leave it. It does not ship. |
| Minor | detector | `numbered-section-markers`: "decorative sequence: 02, 05, 10, 11, 12". False positive. These are token names (`--text-2xl` and the like), not section numbers. | n/a | Ignore. |
| Minor | color | The reduced-motion static star (`--rose-gold-8` on a cream surface) is about 2.3:1. The sparkle glints in rose-gold-6/7 on cream are about 1.5:1. Both are decorative, and the pill already carries the "10" in text (5.84:1). In the light screenshot the frozen sparkle is barely visible. | 1.4.11 does not apply to purely decorative marks | Optional: use a darker rose for the static star. |
| Note | distinctiveness | The direction is nameable in specific words: "rose-gold compact", Art Deco / Luxury with a playful geometric type voice. The nameable direction is a Fredoka display over Figtree body pairing, with rose gold reserved as an event. The footnote-apparatus signature is the memorable element a generic system would not produce. A plum dark rather than matte black, and radius that varies by role, are further non-default choices. The Never list covers nested cards, bounce, gradient text and Inter. This passes the distinctiveness criterion. | ai-tells CHECKER mode | none |
| Note | surface | The mock nests rounded panels (theme panel containing shadowed verdict cards, and the Type card). This brushes against the DNA's own "no card inside a card". It is a spec sheet, so the risk is for Phase 4 to watch. | Fable nested-cards default | Keep the Phase 4 surfaces flat. |

## Requirement Fulfillment
### DW-3.1
PREMISE:  "`DESIGN.md` locked - token block present and user-confirmed. (Confirmation is recorded in DESIGN.md's Status line.)"
EVIDENCE: The Status line reads "confirmed - locked by the user 2026-11-17". The token block is present (light, dark, space/shape/depth). I cannot verify the user's actual confirmation, only the recorded line. The mock and Open question 1 are stale ("Proposed", "user must confirm"), recorded above as Major.
VERDICT:  PASS

### DW-3.2
PREMISE:  "all text/background pairs pass WCAG AA (>=4.5:1 body, >=3:1 large), light and dark, verified via `palette.mjs`."
EVIDENCE: I recomputed 52 text pairs per mode from the CSS block with my own code. All pass at 4.5:1 in both modes, with 0 failures. Spot values match the doc: light text/background 12.18, secondary/background 5.27, secondary/accent-bg 4.86; dark 13.06, 7.99, 6.54. The companion script re-run exits 0 with "ALL PASS - 86 pairs". The script loads palette.mjs's own `ramp()` and `contrast()`, and exits 2 on any failure.
VERDICT:  PASS

### DW-3.3
PREMISE:  "guide line + outline and the active rose-gold guide pass AA non-text (>=3:1) against three named card-border samples, both modes: a yellow border, a silver border, and a dark border (the Mega Rayquaza ex, `uploads/img20261113_17453839.png`), each sampled from the user's own scans and recorded in `DESIGN.md`."
EVIDENCE: Three samples are present and recorded: yellow `#d8b633`, silver `#7f8376`, dark `#23252b`. I re-sampled the scans: the yellow median reproduces as `#d8b734` and silver as `#85887a`. The dark median reproduces as `#1a1e23` per pixel, against `#23252b` as block-averaged, so I treat that as consistent. The idle guide passes everywhere (measured block minimum 3.72). The active rose-gold guide passes the doc's own p5/median/p95 rows. However, per-block analysis of the user's own silver border shows 10.8% of blocks where neither core nor outline reaches 3:1 (min 2.79:1), and 0.4% on the Rayquaza dark border. The requirement is violated on the real border, and the gradient dead zone is a structural property of the two-colour pair, not noise.
VERDICT:  FAIL

### DW-3.4
PREMISE:  "all semantic aliases resolved (`--background`, `--surface`, `--text`, `--accent-solid`); type scale `--text-xs`...`--text-4xl` present; `--error-*`, `--success-*`, `--warning-*`, `--info-*` defined at ramp levels 3/9/11; no colour token falls in the banned red band (OKLCH hue 15-40 AND chroma above 0.12), with `--warning-*` checked explicitly."
EVIDENCE: All four aliases resolve in light and dark (e.g. `--accent-solid` is berry-11 in light, berry-9 in dark). The scale xs to 4xl is present. error/success/warning/info all have 3/9/11 in both modes. My OKLCH pass over 114 resolved colours found no hue 15-40 with chroma above 0.12. The nearest are rose-gold-8 (C 0.092, H 30.4) and berry-9 (C 0.121, H 354, outside the band). The warning tokens are H 85, with chroma at most 0.077.
VERDICT:  PASS

### DW-3.5
PREMISE:  "`## Never` lists the ai-tells at risk for this DNA."
EVIDENCE: `## Never` lists identical rounded cards, nested cards, bounce/elastic easing, gradient text (including the rose-gold sheen), and Inter/Roboto/Open Sans/system-ui body fonts, plus more. The mock respects them: Figtree body, `cubic-bezier(.22,.61,.36,1)` with no overshoot, and the only gradient is on the pill background.
VERDICT:  PASS

**All requirements met:** NO

## Edge cases
- `palette.mjs` exit 2 / stdout read: handled. The companion script exits 2 on failure, and all runs exited 0. PASS.
- Rose gold as text on cream: handled by the rule "never text", and by the 5.84:1 plum ink on the fill. PASS.
- Berry outline lost on plum: handled by the white core (17.2:1 on the plum stage) and the rose-gold core (9.69:1). PASS.
- Guides on yellow, silver and black borders: **not fully handled for the active guide**, see DW-3.3. FAIL.
- Tells at risk (cards, bounce, gradient text, Inter): all listed. PASS.

## Notes (non-blocking)
- The screenshots were read directly. No console or detector findings other than those above.
- The Phase 4 second-cue note (white vs rose gold at about 1.1:1) is good and already documented.

## Issues (if FAIL)
1. Active-guide dead zone (see Critical row): Critical / color accessibility / WCAG 1.4.11. Lighten the active core to rose-gold-6, or darken the outline, then re-verify on per-block minima over the three scans.

**Verdict: FAIL - blocker: DW-3.3 (the active rose-gold guide drops below 3:1 on about 11% of the user's own silver border, min 2.79:1).**
