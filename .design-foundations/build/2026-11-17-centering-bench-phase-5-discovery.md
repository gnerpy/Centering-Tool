# Discovery + Design: Phase 5 - Words

## Artifacts Found / Current State
- JOURNEY.md `## Page specs`: six screens fully specified (structure, states, controls) with architecture placeholders for labels; verdict structure in 4.0 (Centering label, ratio + tag + grade, margin line, other-companies line, both axes, status, notes); 4d states for 40-odd controls; Phase 4 flagged variable wording as "Phase 5 writes it".
- DESIGN.md (locked): Voice register only as Never-list entries ("Em-dash-heavy, aphoristic or buzzword copy"); footnote apparatus (marker ¹ + footnote for unverified companies); component room rules (other-companies items `nowrap` and wrap as units; phone pill `nowrap` about 336 of 358 pt; banners, toasts, tiles, chips).
- static/index.html: the current Bench's voice and the existing Compare graders text and tier tables (BGS, CGC, TAG; no SGC).
- Research brief item 7: PSA verified; BGS, SGC, TAG unverified; CGC second-hand; line must say figures are approximate.
- No copy beyond placeholders exists in JOURNEY.md.

## Gaps
1. No voice, tone or word rules; Phase 2 mock review Minor 12 (em dash in product copy) is owed here.
2. Mixed vocabulary: "sheet" (internal) vs "scan" (user-facing) leaks into labels ("Stay on this sheet", "This sheet").
3. Mixed spelling (centred / centering) and mixed retry words (Retry / Try again).
4. The margin line has two example forms (DESIGN.md "0.42 mm inside the 10 line", research "0.3 mm to spare", brief here "before"/"past"); the within-rounding case is unwritten, though a ratio displaying 55.0 can be a 9.
5. Other-companies line has no item format, no below-tier form and no footnote text; SGC thresholds do not exist in the app.
6. No copy for empty, error or success states; no "what, why, fix" per error; no phone-connect words; the "everything confirmed" state has no wording.
7. Several error states are only described in structure (card not detected, scan won't load, server unreachable from the phone, scan missing).

## Gate Status
- DESIGN.md locked: YES (not changed; a short `## Voice` pointer is the only permitted addition).
- JOURNEY.md present with Phase 1 and 2 outputs: YES.
- Prerequisites met: YES. Surface constraints honoured: component lengths read from DESIGN.md (pill, other-companies line, banner, toast, tiles, chips).

## DW Verification
| DW-ID | Done-When Item | Status | Evidence |
|-------|---------------|--------|----------|
| DW-5.1 | Every page-spec entry carries its final labels, empty, error and success copy | COVERED | A **Copy (Phase 5)** block after each of the six screens' States, plus a shared section (verdict, Compare graders, notes, shared patterns, button master list). Presence check by grep (six blocks + shared) and a per-screen read-through for loading / success / error / empty rows. |
| DW-5.2 | Every error message states what happened, why, and how to fix it | COVERED | Error register in JOURNEY.md: one row per error string, three columns (what, why, fix). Read-through plus a banned-word grep over the Copy blocks. |
| DW-5.3 | design-review-agent heuristic pass: no Critical findings, deceptive-patterns scan of miss and error copy; Majors resolved or accepted with rationale | COVERED (self-pass delivered; formal pass is the REVIEW gate) | Builder's heuristic self-pass and a category-by-category deceptive-patterns scan written into JOURNEY.md; one Minor (10 praise vs miss) accepted with rationale. The formal design-review-agent run is the orchestrator's REVIEW gate. |

**All items COVERED:** YES (3 of 3 DW-IDs in the prompt, 3 in this table).

## Design Decisions
1. **Four voice attributes: Plain, Exact, Calm, Warm (lightly).** Podmajersky: voice constant, tone contextual. The look carries the sweetness (DESIGN.md), so the words stay plain; warmth is one soft word at a 10 and at "all done". Yifrah's formula for errors; Redish's front-loading for every line.
2. **A miss uses a 10's sentence shape.** "Card 3 confirmed. PSA 9 on centering." vs "Lovely. Card 3 is a PSA 10 on centering." No "miss/fail/only/just", no sorry-talk. Deceptive-patterns: confirmshaming. The asymmetry (a soft word only at a 10) is listed as a Minor and accepted.
3. **Grade never stands alone.** The pill is under the label Centering; sentences say "PSA 10 on centering"; the pill's accessible name is "Centering allows PSA 10". This meets the "never implies a whole-card grade" constraint.
4. **Margin line:** "0.30 mm before the 10 line" / "0.10 mm past the 10 line" (the brief's form wins over DESIGN.md's "inside"); two decimals, so a 0.02 mm nudge always changes the text. Within rounding: "Within 0.01 mm of the 10 line", which also explains a 55.0 that scores 9.
5. **Other companies:** every item (BGS, CGC, SGC, TAG) carries ¹; footnote says only PSA is checked against its own standard. Since all four are unverified (CGC second-hand), none is left bare. Drop a ¹ only when verified (a copy change, no layout change).
6. **"Scan", not "sheet"** on screen; **American spelling** (centering/centered, as PSA and the existing Bench); **"Try again"** for every retry (Nielsen #4).
7. **Alarm-free errors:** no "error/failed/invalid/warning". Banner and every error say what, why, fix; the first clause says whether work is safe.
8. **Within component rooms:** `Below 7` pill flagged for 375 pt phones with a `<7` fallback; connection banner is the longest string (about three lines) and is noted; footnote two lines.
9. **Existing tools:** no tokens or mocks this phase (words only); evidence is presence and read-through as the plan states.

## Recommendation
BUILD
