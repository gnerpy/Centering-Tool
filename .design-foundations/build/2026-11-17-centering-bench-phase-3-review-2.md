# Design Review: Phase 3 - Vanity Compact DNA (review 2)

## Rendered Evidence (Step 0)
- Screenshots read: mocks/dna-preview-light.png, mocks/dna-preview-dark.png (1280x4600 each). Surface: DNA spec sheet (type, colour, guides on real borders, verdict, shell sample), both modes.

## Assessment B - Deterministic Detector
- Command: node detect.mjs mocks/dna-preview.html > %TEMP%/detect-p3r2.json. Exit 0 (ran). Findings: 3 (hero-eyebrow-chip, em-dash-overuse, numbered-section-markers).
- Opened only after Assessment A findings were frozen: YES (A's findings and my own contrast/band/resample checks were done first).

## Triage
- Baseline: visual + usability. Dispatched: color (palette), fonts (type pair), ai-tells, surface (phone/desktop deltas), design-dna/archetypes/foundations (DESIGN.md contract). Not applicable: data-viz, content-design (placeholder copy), journey, behavioral.

## Independent verification
- Re-ran tokens.mjs: exit 0, ALL PASS (86 pairs, 64 guide rows, 4 analytic floors, 18,320 block checks, 51 band checks).
- Recomputed 22 text/non-text pairs myself (WCAG luminance): all match DESIGN.md table (e.g. text/bg 12.18, secondary/accent-subtle 4.86, rose-gold ink on fill 5.84, dark onsolid 5.64, guide core/outline 15.88, active/outline 10.47).
- Recomputed OKLCH for all 44 hex values in the CSS block: 0 in hue 15-40 with C>0.12. Rose-gold-8 is hue 30.4, C 0.092; warning-9/11 hue 85. Berry-9 C 0.121 at hue 354 (outside band; hot pink #e15397 C 0.188 not used).
- Re-sampled scans (mean, not median): Rayquaza left border #232428 (doc: median #23252b), Kyogre top #d8b733 (doc #d8b633), Jolteon left #85897c (doc median #7f8376; gradient border, mean differs from median, consistent). Samples are genuinely from the user's scans.
- Mock CSS token values match DESIGN.md; pill sheen is a background-only linear-gradient; only easing is cubic-bezier(.22,.61,.36,1) (no overshoot); no backdrop-filter, no background-clip:text.

## Cross-Pillar Findings
| Severity | Pillar | Problem | Principle | Fix |
|---|---|---|---|---|
| Minor | color | `--error-9` on `--background` light is 3.01:1, no headroom; active guide on darkest silver blocks 3.24:1 (floor 3.235) | WCAG 1.4.11 margin | Already documented in DESIGN.md; keep error-9 for surface only |
| Minor | usability | Idle white vs active rose-gold guide is 1.52:1; colour alone cannot show active state | WCAG 1.4.1 | Documented as Phase 4 obligation (handle/loupe label) |
| Minor | detector/ai-tells | hero-eyebrow-chip: "Centering Bench - design DNA, locked" above h1. Register: this is a spec sheet header, not product UI | ai-tells hero eyebrow | Do not carry into product screens |
| Minor | detector/content | em-dash-overuse (8) in preview copy; DESIGN.md Never bans em-dash-heavy copy | ai-tells copy tell | Trim in preview or Phase 5 copy |
| Note | detector | numbered-section-markers: false positive, these are px values in the type-scale labels (49, 39, 31...) | n/a | none |
| Note | distinctiveness | Passes: nameable direction (rose-gold compact, Fredoka over Figtree, footnote apparatus, rose gold as an event); role-varied radii; plum dark | ai-tells CHECKER | none |

## Requirement Fulfillment
### DW-3.1
PREMISE: `DESIGN.md` locked - token block present and user-confirmed (Status line).
EVIDENCE: Status line reads "confirmed - locked by the user 2026-11-17"; full CSS token block (light, dark, shape, motion) present; mock header echoes the lock.
VERDICT: PASS
### DW-3.2
PREMISE: all text/background pairs pass WCAG AA, light and dark, verified via palette.mjs.
EVIDENCE: Script uses palette.mjs ramp()/contrast(); re-run exit 0; my independent recompute matches; lowest text pair 4.86:1 (secondary on accent-bg-subtle light); every pair held to 4.5:1.
VERDICT: PASS
### DW-3.3
PREMISE: guide line+outline and active rose-gold guide pass >=3:1 non-text against yellow, silver, dark (Rayquaza) borders from the user's scans, both modes, recorded in DESIGN.md.
EVIDENCE: Three samples recorded with file/region/stats; resampled and consistent. Per-block: 0 of 4,580 blocks under 3:1 for idle and active (weakest 3.24:1 silver, 3.25:1 dark active; 3.99:1 idle). Analytic floors 3.985 / 3.235 against any ground. Rendered crops show guides legible on all three in both stages.
VERDICT: PASS
### DW-3.4
PREMISE: aliases resolved; --text-xs..4xl present; error/success/warning/info at 3/9/11; no token in banned red band, warning checked.
EVIDENCE: All aliases resolve in both blocks; 8 scale tokens present; --error/success/warning/info 3/9/11 defined in both modes; 0 band hits of 44 hex (script says 51 tokens), warning hue 85 C<=0.077.
VERDICT: PASS
### DW-3.5
PREMISE: `## Never` lists ai-tells at risk.
EVIDENCE: Section lists identical rounded cards, nested cards, bounce/elastic, gradient text (rose-gold sheen), Inter/system-ui body, plus gloss/glass, hot pink, red, traffic lights, grey dark, indigo triplet, all-centred, metric hero, hover-only reveals.
VERDICT: PASS

**All requirements met:** YES

## Edge cases
- palette.mjs exit 2: all six runs logged exit 0 with stdout reports; earlier misses were fixed (berry balanced, guide ink fix) - handled.
- Rose gold as text on cream: forbidden in Never; used only as fill with plum ink 5.84:1 - handled.
- Berry outline lost on plum / dark border: outline 1.06:1 on dark border, white core carries 14.99:1; two-ink rule and analytic floor - handled.
- Yellow/silver/black borders: covered per-block - handled.
- Tells at risk: all four are in Never and absent in the mock - handled.

## Notes (non-blocking)
- DESIGN.md says 51 colour tokens; the CSS block contains 44 unique hexes (aliases and derived). Cosmetic.
- Small caps/footnote text in the mock is 12px; AA contrast passes.

**Verdict: PASS**
