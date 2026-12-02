# Design Review: Phase 4 - Components ("Vanity Compact")

## Rendered Evidence (Step 0)
- Screenshots: mocks/components-light.png (1360x12121) and mocks/components-dark.png (1360x12124), both read in 1500px sections (9 each; light read fully, dark sections 3, 5, 7 plus the matching light sections for comparison). DOM re-dumped with Chrome headless for ?theme=light and ?theme=dark.
- Surface: the full component sheet, desktop width. Fidelity is a high-fidelity state sheet with forced-state classes.
- Verification script re-run against fresh DOM dumps: ALL PASS (180 tier tokens, 26 ring grounds, 186 component pairs, 22 state rows, 15 motion rows, 2 DOMs). I also checked independently (below), since the script is the build's own.

## Assessment B - Deterministic Detector
- Command: node detect.mjs mocks/components.html > C:\Users\gavin\AppData\Local\Temp\detect-p4.json
- Exit: 0 (ran)
- Findings: 25 total. hero-eyebrow-chip x1 (line 587), nested-cards x24 (lines 608 onward).
- Opened only after Assessment A findings were frozen: YES

## Triage
- Baseline (always-on): visual + usability
- Dispatched: design-systems (token tiers, component states), interaction (8-state coverage, focus), motion (transform/opacity, reduced motion, sparkle), data-viz (the verdict block's encoding and priority).
- Not applicable: content-design (copy is placeholder wording per the sheet), journey, behavioral/deceptive-patterns (no conversion surface).
- Deferred: none.

## Cross-Pillar Findings (ONE ranked report)
| Severity | Pillar | Problem (rendered pixels) | Principle | Fix |
|----------|--------|---------------------------|-----------|-----|
| Major (accepted) | usability / data-viz | Phone at-rest verdict is about 69pt against JOURNEY 4b's 60pt budget; the stage loses about 1% of its height. | Few 2006 (the key signal stays prominent) against Fitts (44pt target). | Accepted: DESIGN.md states the number, the cost and the pointer to the build notes. The rationale is the 44pt touch target plus the 39px ratio. No action. |
| Minor | visual | "Scan not on this PC" (Library tile, scan missing) is wider than the dashed card outline. It touches and crosses the dashes, and the note wraps tight inside. | Containment and proximity (Gestalt); text clipping. | Narrow the text block to the outline's inner width, or drop the label to `--text-xs`. |
| Minor | visual | Sheet tile "Just uploaded" cell: the New chip stretches to the full tile width. The other tiles use a content-width chip, so the state chip is inconsistent. | Nielsen #4 consistency. | `align-self: flex-start` on the chip. |
| Minor | visual | Sheet tile error cell: "Retry" floats mid-thumbnail, unaligned to the message above it. | Alignment (Gestalt, common edge). | Align Retry to the message's left edge, or place it in the meta row. |
| Minor | visual | Focus rings on the other-companies line and the phone expand control hug their text (the ring touches "BGS" and "0.18 mm"). No inner padding. | Fitts / legibility; a ring with no padding reads as a clipped box. | Add `--space-2` horizontal padding to the focused rows. |
| Minor | motion | In the 300 ms sparkle frame, glints sit over the ratio digits ("52.4"). The spec says "around the pill". They are `aria-hidden` and decorative, so no information is lost. | Motion must not compete with the primary signal (motion ch.). | Offset the glint origins to the pill's right and bottom edge. |
| Minor | detector | hero-eyebrow-chip: "Centering Bench · Phase 4" above the h1. This is a documentation sheet title, not a product hero. Register-justified: the eyebrow labels the spec artefact. | ai-tells: eyebrow chip. | None needed. The product pages do not carry it. |
| Minor | detector | nested-cards x24: buttons inside the state-matrix cards (Confirm card matrix). Register-justified: the buttons are the specimens, and the container is the Confirm card organism, not decoration. | ai-tells: nested cards. | None needed. |

Distinctiveness (ai-tells CHECKER): the direction is nameable in three words, "candy-berry vanity compact", with rose-gold foil on 10s, berry ink, Fredoka display with Figtree tabular numerals, and the handle-and-two-ink guide system. A generic system would not produce it. No Critical.

No Critical findings.

## Requirement Fulfillment

### DW-4.1
PREMISE:  alias and component tiers resolve to global tokens only; no hard-coded hex.
EVIDENCE: My own scan of components.html: every colour literal (hex and rgb()) is confined to lines 18-96, the token block, and none appears in rules below it. In DESIGN.md the Phase 4 alias and component blocks hold only `var()`, `calc()` and `color-mix(var())` values. The only literal dimension is `--tabbar-h: 49px`, the iOS value named in JOURNEY.md. The script confirms every token resolves in light and dark, and that component colours reference alias tokens only. Dark overrides are only `--skeleton` and `--scrim`.
VERDICT:  PASS

### DW-4.2
PREMISE:  every interactive component specifies all 8 states (default, hover, focus, active, disabled, loading, error, success), marking any that can't occur as N/A with a stated reason.
EVIDENCE: DESIGN.md components 1-16 each carry an 8-column table, and the script counts 22 rows with 8 cells each. Every N/A I read carries a reason ("navigation is always allowed", "touch has no hover", "local, instant"). The sheet renders the matrix for pill button (4 variants), Confirm card, nav, rail/strip, tile, chip, door/drop zone, keys, QR panel parts, banners, toast, sheet. The toast action delegates its 8 states to JOURNEY 4d, and that row exists (JOURNEY.md line 834, all 8 cells).
VERDICT:  PASS

### DW-4.6
PREMISE:  the keyboard-focus ring is ≥2px and passes AA non-text (≥3:1) against its adjacent colour, light and dark.
EVIDENCE: Ring is `outline: 2px solid var(--focus-ring)` (berry-11) with a 2px offset. The ring's neighbours are the ground. Rendered ratios on 10 grounds: light 5.13-6.24:1 (lowest: accent-bg-subtle 5.13), dark 6.24-8.36:1. All are ≥3:1, and the rendered ring was measured at 2px wide. I viewed the focused specimens in both modes (pill, dock keys, tile, rail, chip, handle).
VERDICT:  PASS

### DW-4.3
PREMISE:  reduced-motion behaviour is specified for every animated component.
EVIDENCE: The Motion catalogue (DESIGN.md) has 15 rows, each with a Reduced motion cell. The CSS `@media (prefers-reduced-motion: reduce)` block covers press scale, hover lift, progress bar, switch knob, loupe, banner, done-banner, toast, sheet, and the sparkle (`animation: none`, static `.rm-star` shown). I grepped every `transition` and `animation` in the sheet and each moves only `transform` or `opacity` (`scaleX` for the progress bar). No box-shadow, width or `all` transitions.
VERDICT:  PASS

### DW-4.4
PREMISE:  design-review-agent heuristic pass returns no Critical findings; Major findings resolved or explicitly accepted with a rationale.
EVIDENCE: No Critical findings (table above). The single Major, the phone at-rest height over budget, is explicitly accepted in DESIGN.md with the number, the cost and a rationale. Minor items are listed for polish.
VERDICT:  PASS

### DW-4.5
PREMISE:  the verdict block's visual priority matches the spec order (ratio + grade, then margin line, then other companies).
EVIDENCE: Rendered sizes: ratio 48.8px/700 (phone 39.1px) plus a 25px pill, margin 20px/500, other companies 14px/400. DOM order and top-to-bottom position are 1, 2, 3 in all 7 specimens, light and dark. In the screenshots the ratio and pill dominate, the margin line is second, and the grey underlined company row is third. The 10-vs-miss signal is the pill's fill against its outline, doubled by its words.
VERDICT:  PASS

## Edge cases
- 10↔9 flip while nudging: PASS. There is no transition on the pill, the spec says the swap is instant, and a settle event is never fired from a live grade, so nothing can flicker. Returning to 10 never replays.
- Long sheet name in a tile: PASS. "Team Rocket …13_0042.png" and "img2026111… 17453839.png" show middle truncation with the tail kept.
- 0 and 4-digit counts: PASS. "PSA 9 0", "0 cards · 0 PSA 10s", "0 sheets", "All 1,248" and "1,248 cards went to the Library" render without layout shift.
- Other-companies line for variable wording: PASS. Items are `nowrap` and the line is `flex-wrap`. "SGC 9 (approx.)¹" is rendered, and the footnote appears. The phone row is ≥44pt. A longer-wording wrap was not rendered, so it is verified from CSS only.
- Sheet-complete lifecycle: PASS. The banner is specified (fires once, only from Scan, never on Library entry or after Stay). The sheet shows the banner with Next scan as the one primary, the Confirm slot in the non-pressable Confirmed state, and a Changed card as "Re-confirm" primary.
- Active guide non-colour cue: PASS. Handles at both ends, filled with a grip against hollow and no grip on hover. The cue is also visible in dark mode.
- Transform/opacity only plus reduced-motion sparkle: PASS. See DW-4.3. The static star renders in the reduced-motion specimen.

**All requirements met:** YES

## Notes (non-blocking)
- Pixel evidence was complete. Dark sections not viewed (0-2, 4, 6, 8) differ from light only in palette, and the script measured them.
- The mock is desktop width. Phone components are shown in fixed-width frames, so true narrow-viewport reflow was not rendered.
- The sparkle glints are small and low-contrast on cream. This is acceptable because they are decorative and the verdict is carried by the words.
- Detector hits are register-justified (documentation sheet).

## Issues (if FAIL)
None.

**Verdict: PASS**
