# Discovery + Design: Phase 3 - Visual identity, fonts and colours

## Artifacts Found / Current State

- `DESIGN.md`: absent. This phase creates it (status `proposed - awaiting user lock`).
- `JOURNEY.md`: present, with `## Page specs` for all 6 screens on desktop and phone (Phase 2, commit be8d471). Read for the surfaces the tokens must serve: the measuring screen (card dominant, 8 guides, loupe, verdict block), the phone strip's small status labels (must meet 4.5:1, carried from the mock review), bottom sheets, toasts, the connection banner, Home doors.
- Research brief: settled visual decisions (user law) and taste signals, quoted in the plan's Phase 3 constraints.
- `mocks/`: Phase 0 greyscale wireframes only (`measuring-desktop.html`, `measuring-phone.html`). No `dna-preview` yet.
- Tools: `dealer.mjs` and `palette.mjs` (design-for-ai 4.2.0). The ledger `used-dna.json` next to the dealer held two prior projects (cardinal-dashboard, dexedge), so 10 cells were excluded.

## Gaps

1. **palette.mjs cannot express the pinned grounds on its own.** Its neutral ramp caps chroma at 0.018, so a single run gives near-white light grounds (`#fdfcfd`) and near-black dark grounds (`#131213`). That is neither "blush and cream" nor "deep plum", and `#131213` is the matte-black tool look the user rejected as "guy coded".
   Resolution: compose the token set from six palette.mjs runs (one per pinned colour family) and assign ramp steps by role. No hand-picked hex: every value is a palette.mjs ramp step.
2. **palette.mjs's error ramp is hue 25** (`#c56c65`, a muted red). The user's law says no red. Resolution: `--error-3/9/11` alias the berry family (hue 354).
3. **palette.mjs's contrast report only covers its own ramp pairs**, not the composed role pairs, rose gold or guides against card borders. Resolution: a companion script, `2026-11-17-centering-bench-phase-3-tokens.mjs`, loads palette.mjs's own source. It calls `ramp()`, `contrast()` and `srgbToOklch()` unchanged, so the maths stays palette.mjs's. It checks every role pair, the guides against the border samples, and the banned band, and it exits 2 on any failure (palette.mjs's convention).
4. **Silver border:** a silver-bordered card does exist in the user's own scans. The Prismatic Evolutions Jolteon in `C:\Users\gavin\Pictures\Cards\img20260913_17245949.png` (Flareon, Umbreon and Leafeon share the border) is silver. So is Team Rocket's Moltres ex in `samples/sheet-4-cards.jpg`. No stand-in or flag is needed. The silver is printed with a light-to-dark sheen (`#5b5f51` to `#b4baad`), so the guides are tested across that whole range, not just the median.

## Gate Status

- `JOURNEY.md` `## Page specs` exists. The Design-stage gate is satisfied.
- `DESIGN.md` is absent. This phase produces it as **proposed**; the orchestrator obtains the user's lock (DW-3.1).
- Prerequisites met.

## Pipeline record

### Ground → Dealer

`node dealer.mjs --project centering-bench --date 2026-11-17 --candidates 5 --pin hue=pink --pin chroma=muted --used ./used-dna.json`, exit 0.
Seed: `centering-bench|2026-11-17|0|pin:chroma=muted,hue=pink`. Cell space: 92 available after 6 banned and 10 excluded.

| # | Family (dealt) | Discipline (dealt) | Hue | Signature (dealt) |
|---|---|---|---|---|
| 1 | Editorial Minimalism | Frieze Bands (v4) | 332 pink | oversize-punctuation |
| 2 | Art Deco / Luxury | Poster Bleed (v8) | 336 pink | footnote-apparatus |
| 3 | Neo-Brutalist | Editorial Spread (v7) | 340 pink | marginalia-stamps |
| 4 | Swiss / International | Monolith Center (v1) | 344 pink | duotone-images |
| 5 | Playful Geometric | Ledger Grid (v2) | 348 pink | exposed-grid |

Archetype read: **Innocent** primary (soft light palettes, rounded gentle forms), with a **Ruler/Lover** inflection on one dimension only: the reserved metal as the reward. The pins ride every hand. Each candidate's dealt family supplies the axes the pins leave open: composition, motion character, layout rhythm, ornament and signature.

Pins applied to all five (user law): blush and cream light, deep plum dark, rounded shapes, a playful rounded heading face, soft shadow and no gloss, a bubbly shell around a crisp core, rose gold reserved for two moments, the guide spec, a sparkle on PSA 10 only, a berry miss, no red, tabular figures.

### Diverge: five candidates

Each seed was run as `palette.mjs --seed H --chroma muted --harmony mono`: all five exit 0, 12/12 PASS. Accent-9 swatches: 332 `#cd79c2`, 336 `#cb76b8`, 340 `#ca73ae`, 344 `#cb73a8`, 348 `#c971a0`. Grounding references: 10 distinct, none shared.

**1. Pressed Petal**
- **Grounding:** Persephone Books' plain dove-grey jackets with printed endpapers, plus a French patisserie box's ribbon stripes. Quiet outside, a sweet band inside.
- **Type:** Fraunces (SOFT 100) display over Hanken Grotesk (tabular). A soft serif: this is the set's structural inversion, serif against four rounded sans.
- **Colour:** seed 332 orchid-pink, muted. Cream paper, analogous.
- **Composition:** Frieze Bands. Home and Library are horizontal bands of alternating density.
- **Motion:** quiet 300 ms fades.
- **Signature:** the verdict's "/" set at display scale, as the structural divider of the ratio.

**2. Vanity Compact**
- **Grounding:** a 1950s Stratton powder compact (rose-gold lid, mirror inside), plus a Ladurée macaron box's pastel ground with one gilt line.
- **Type:** Fredoka (rounded) display over Figtree (tabular) body.
- **Colour:** seed 336 plum, muted. Blush ground, cream surfaces, plum night. Analogous run 336 → 354 → 12 → 30 → 75.
- **Composition:** Poster Bleed. The card scan is the ground: Home bleeds your latest 10, and the measuring stage is the card itself.
- **Motion:** deliberate 300/500 ms ease-out, nothing springy.
- **Signature:** footnote apparatus. The other-companies line carries superscript marks, and "approximate" is a real footnote.

**3. Sticker Zine**
- **Grounding:** Sanrio die-cut sticker sheets' fat rounded outlines, plus a risograph zine's two-ink flat overprint.
- **Type:** Bagel Fat One over Rubik (tabular).
- **Colour:** seed 340 pink, muted. Two-ink flats.
- **Composition:** Editorial Spread. Oversize display headings break the column.
- **Motion:** snappy 100–200 ms.
- **Signature:** card statuses as round rubber-stamp marks in the margins.

**4. Blush Monolith**
- **Grounding:** the Braun ET66 calculator's single accent key, plus Glossier's pink bubble pouch (one soft colour field).
- **Type:** Varela Round as a single family (Swiss one-family discipline).
- **Colour:** seed 344, muted. One blush field, mono.
- **Composition:** Monolith Center. The verdict is the single centred mass on a vast field.
- **Motion:** near-instant 100–150 ms.
- **Signature:** sheet thumbnails duotoned blush/plum.

**5. Candy Ledger**
- **Grounding:** a GIA diamond grading report's ruled certificate precision, plus a Hobonichi Techo planner's pastel ruled grid.
- **Type:** Baloo 2 (tabular) over Manrope (tabular).
- **Colour:** seed 348, muted. Pale ruled paper.
- **Composition:** Ledger Grid. The Library is a ruled ledger of cards, not a tile grid.
- **Motion:** state-only 150 ms.
- **Signature:** the ruling grid becomes visible at one moment, when "show me the 10s" applies.

Tabular figures were verified in headless Chrome by setting `1111` and `0000` with `tabular-nums` and comparing widths. Figtree, Hanken Grotesk, Rubik, Baloo 2, Manrope and Varela Round are TABULAR. Fredoka, Fraunces, Bagel Fat One, DM Sans and Albert Sans are proportional, so none of those may set a live number.

### Critique (all five, before any choice)

| # | Distinctiveness (nearest generic cluster) | Register fit | Tells scan | Verdict |
|---|---|---|---|---|
| 1 Pressed Petal | Close to the **cream + serif display** escape-hatch cluster (ai-tells, Medium, decaying). Fraunces is that cluster's signature face. | Editorial calm suits the core but under-delivers "girly pop / bubbly"; the soft serif is not the pinned *playful rounded* face. | cream+serif (Medium); Fraunces | Weak. Strongest element: the display-scale "/" in the ratio (synthesis material). |
| 2 Vanity Compact | Nearest: "luxury pastel e-commerce". The scan-as-ground composition and the footnote apparatus pull it off-centre. | Strong: the grounding *is* the user's own metaphor ("a rose-gold compact with a mirror inside"). The shell is the case; the core is the mirror; the metal appears only when it matters. Expressive at Home (bleed) and the PSA 10 moment (sparkle), both genuine emotional peaks. | Risks: identical rounded cards (mitigated: Library tiles are the scans themselves; shapes vary by role); sheen creeping into gradient text (banned); deco formality tipping into "hotel lobby" (Fredoka and pills keep it sweet). | **Strongest.** Weakest: the Home bleed needs a first-run fallback (no 10s yet). |
| 3 Sticker Zine | Nearest: "Y2K sticker bomb", which the user passed over. | Stamps make the four statuses glanceable. But neo-brutalist hard outlines and offset shadows fight "softness from roundness and gentle shadow"; Bagel Fat One fails below 20px. | Neo-brutalist hard-offset pull; loud | Weak for this user. Strongest element: status stamps. |
| 4 Blush Monolith | Nearest: "single-colour DTC landing page". | The verdict-as-monolith reads fastest. But duotone thumbnails destroy card recognition in Unfinished and Library (Nielsen #6), so the signature works against the content. Varela Round has one weight (400), so there is no weight hierarchy. | All-centred (Medium); single-weight family | Weak. Strongest element: one dominant verdict on a calm field. |
| 5 Candy Ledger | Nearest: "pastel admin dashboard". | The GIA-report precision is right for the crisp core, and the ledger Library dodges the identical-card tell. But high, even density fights the pinned generous padding of the bubbly shell. | Metric-dashboard drift (Medium) | Good second. Strongest element: the grading-report grounding and the ruled Library. |

No two candidates cluster on stance: 1 is serif against sans, 4 is sparse while 5 is dense, and 3 is loud while 2 is calm. No loop-back is needed.

### Converge (recommendation, pending the user)

**Recommend #2 Vanity Compact, as dealt.** It is the only hand whose grounding comes from the user's own words. Its family (Art Deco / Luxury) brings exactly the colour strategy the pins describe: a metal accent held back as an event, on a soft ground. Its dealt signature solves a real content problem: the unverified BGS/CGC/SGC/TAG thresholds must be labelled approximate, and a footnote is how a grading certificate does that.

Synthesis options to offer: Candy Ledger's ruled Library, or Pressed Petal's display-scale "/". The composition cell is not swappable at converge (it is a re-deal), so neither is applied without the user.

## DW Verification

| DW-ID | Done-When Item | Status | Evidence |
|-------|---------------|--------|----------|
| DW-3.1 | `DESIGN.md` locked: token block present and user-confirmed | COVERED (build part) | `DESIGN.md` written with full light + dark token block, `**Status:** proposed - awaiting user lock`. The lock itself is the orchestrator's step with the user. |
| DW-3.2 | All text/background pairs pass AA, light and dark, via palette.mjs | COVERED | Six palette.mjs CLI runs exit 0, 12/12 PASS each. The companion script (palette.mjs's own `contrast()`) reports 86 role pairs PASS across both modes, and exits 0. |
| DW-3.3 | Guide line + outline and active rose-gold guide ≥3:1 vs yellow, silver, dark border samples, both modes, sampled from the user's scans and recorded | COVERED | Samples (median, p5, p95) from `samples/sheet-4-cards.jpg` (Kyogre, yellow), `img20260913_17245949.png` (Jolteon, silver) and `uploads/img20261113_17453839.png` (Mega Rayquaza ex, dark). Plus the stage in each mode. 40/40 guide checks PASS. Rule: core vs outline ≥3 and max(core, outline) vs ground ≥3. Recorded in `DESIGN.md`. |
| DW-3.4 | Aliases resolved; `--text-xs`…`--text-4xl`; error/success/warning/info at 3/9/11; no token in banned band; warning checked | COVERED | Every alias resolves to a defined global (the script throws on an unresolved alias). The type scale has 8 steps. `--error-*` aliases berry. Band check: 0/50 tokens with hue 15–40 and C > 0.12. Highest is `--rose-gold-8` at C 0.092. Warning is hue 85, C ≤ 0.077, checked explicitly. |
| DW-3.5 | `## Never` lists the ai-tells at risk | COVERED | `DESIGN.md` `## Never` section, drawn from ai-tells.md (checklist + checkable signatures + the Fable fingerprint) and the plan's named risks. |

**All items COVERED:** YES (5/5; DW-3.1's user confirmation is outside this agent by design).

## Design Decisions

- **Six-run composition instead of one palette.mjs run** (Gap 1). Each pinned colour family gets its own run, and roles pick steps:
  - Plum: 336 muted, the dealt hue. Ink in light mode, night grounds in dark.
  - Berry: 354, inside the pinned 340–5 range. Text and deep steps from `balanced`, the solid from `muted`.
  - Blush: 12 muted.
  - Rose gold: 30 muted.
  - Cream: 75 muted.
  - Functional colours: palette.mjs FUNCTIONAL, muted.
  - The harmony is analogous: 336 → 354 → 12 → 30 → 75, one warm arc from plum to cream (ch09: analogous reads harmonious and peaceful).
- **Berry text uses `balanced`, against the dealer's `muted` pin, on that one family.** In a side-by-side render, muted berry-11 (`#845266`) read grey-mauve, nearly the same as the plum-tinted secondary text (`#805175`), so a miss would look like secondary text. The miss and errors must be recognisably berry (user law). The berry *solid* stays muted (`#c76e94`). Balanced berry-9 (`#e15397`) is hot pink, which the user ruled out ("not Barbie hot pink"), so it is excluded. This is flagged for the user.
- **Secondary text is the plum run's neutral (mist), not a plum tint.** A cool grey under warm plum ink is ch09's warm/cool hierarchy, and it keeps the berry miss distinct from secondary text in both modes.
- **Rose gold is never body text.** On cream it would fail (edge case), so it carries the PSA 10 as a *fill* with plum ink on it (5.84:1). In both modes it is the active guide core. The PSA 10 pill's sheen (rose-gold-6 → 8) is a background, never gradient text.
- **Guides are a two-ink line.** The near-white core and the deep-berry outline are 13.8:1 apart; the active rose-gold core and the outline are 7.78:1. One ink always carries ≥3:1 against any of the sampled borders. The berry outline being lost on plum, or on the dark border (1.09–1.44:1), is exactly the case the white core covers (10–20:1).
- **Fonts:** Fredoka (display; rounded, playful, sweet rather than childish at weight 500–600; proportional figures, so it never sets a live number) over Figtree (body; geometric-humanist, a structural match with Fredoka's geometry, tabular figures verified). Both are free on Google Fonts and should be self-hosted in `static/` for the offline local app.
- **Dark ground is plum, never neutral.** `--plum-3` (`#2b1d28`, C 0.029) rather than palette.mjs's neutral `#131213`, because of the "guy coded" signal.

## Recommendation

BUILD

## Addendum: review attempt 2 fix (after the user locked Vanity Compact)

- **Finding (Critical, DW-3.3).** The active guide (`#f1b1a6` core on a `#461e30` outline) was only 7.78:1 core to outline. That gives an analytic floor of √7.78 = 2.79:1. On mid-grey grounds (about `#636363`–`#6e6e6e`) neither ink reached 3:1. Re-sampling block by block put 10.8% of Jolteon silver blocks and 0.4% of Rayquaza blocks there. The median/p5/p95 rows hid it.
- **Fix, inside the locked families:**
  - Active core → `--rose-gold-6` `#f9c3ba`, the PSA 10 sheen tone.
  - Outline → new constant `--berry-ink` `#311923`. This is palette.mjs 354 balanced dark step 3: still hue 354, L 0.25.
  - Core : outline is now 10.47:1 (floor 3.235:1). Idle is 15.88:1 (floor 3.985:1).
- **Alternatives rejected.**
  - Core-only (rose-gold-6 on `#461e30`): floor 3.016:1, thin margin.
  - Outline-only: needs palette.mjs 354 dark step ≤ 2 (C ≈ 0.02, near-black, no longer berry).
  - The combined fix keeps the most margin with both inks still recognisably rose gold and berry.
- **Verification changed.**
  - `…-border-blocks.py` now keeps every ~0.25 mm block (1728 + 1920 + 932).
  - The token script checks every block (18,320 checks across both guides and modes) plus the analytic floor (√(core : outline) ≥ 3, so no ground of any luminance can fail).
  - Result: exit 0. The weakest real blocks are 3.24:1 (silver) and 3.25:1 (dark).
- **Major:** the preview status now reads "Locked", and DESIGN.md Open question 1 is marked resolved.
- **Minor:** the sparkle glints and the reduced-motion ✦ are documented as decorative (`aria-hidden`, never the only signal).
