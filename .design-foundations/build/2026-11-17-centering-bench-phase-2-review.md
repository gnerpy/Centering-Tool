# Design Review: Phase 2 - Page specs (JOURNEY.md)

## Rendered Evidence (Step 0)
- Screenshot: none. Spec-only phase (markdown); structure-level critique of `JOURNEY.md` lines 248-915 (`## Page specs`), checked for consistency with Job, Journey, IA and Flows (lines 1-246). No DESIGN.md present (not expected).
- Pixel-level checks (contrast, spacing, hierarchy) do not apply. This is a noted scope gap, not a failure.

## Assessment B - Deterministic Detector
- Command: not run. `detect.mjs` reads `.html` only and there is no rendered artifact.
- Exit: N/A (no rendered artifact), per the no-artifact carve-out. Not a failure.
- Findings: N/A.
- Opened only after Assessment A findings were frozen: N/A (nothing to open).

## Triage
- Baseline (always-on): visual + usability. The visual baseline is limited to structure, because there are no pixels.
- Dispatched: journey (entry/exit and flow consistency), usability (Nielsen 10 pass, requested by DW-2.4), surface and interaction (the 8-state table, disabled reasons, undo vs confirm), responsive (phone/desktop adaptation, landscape, touch targets).
- Not applicable: data-viz (no charts), behavioral and deceptive-patterns (no conversion surface), content-design (copy is explicitly deferred to Phase 5).
- Deferred: none.

## Cross-Pillar Findings (ONE ranked report)

No Critical findings. Several Majors are open and none is accepted with a rationale in the document. The self-pass records only one accepted trade-off.

| Severity | Pillar | Problem (in the spec) | Principle | Fix |
|----------|--------|-----------------------|-----------|-----|
| Major | interaction / surface | **4d state table: about 29 cells are a bare "N/A." with no reason.** Examples: Top-bar links (loading, error, success); Sheet menu (loading, error, success); Compare graders Close (disabled, loading, error, success); Sheet-complete Back/Stay (all four); Leave step (disabled, success); Next scan… (error, success); Verdict expand (error, success); Saved stamp (disabled). DW-2.2 requires N/A "with a stated reason". Other cells do give reasons ("N/A: local"), so the table is inconsistent. | Spec completeness for state coverage (interaction doctrine: every state decided or justified); Nielsen #4 (consistency inside the doc) | Replace every bare "N/A." with a reason, or collapse with a row-level note such as "navigation is instant, so no loading, error or success". |
| Major | usability / responsive | **4c P2 contradicts P6 in the two-guides case.** Sticky selection applies only inside the thumb zone (22pt outside the outer line to 22pt inside the inner line). A touch outside the zone "picks the nearer line", even when the side is already active. P6 says the thumb "can rest anywhere in the side region, clear of the line". A thumb resting well inside the card picks the inner (frame) line, so the user cannot drag the cut edge from a resting position without touching within about 22pt of the lines. That is the case the model was built to avoid. | Nielsen #4 and #5 (internal consistency, error prevention); Fitts's law (the stated aim is a thumb never on the line) | State that when the side is already active, the active line stays active for any touch in that side's whole region. Re-pick by ⇄ only, or by touching a different side. |
| Major | usability | **Loupe placement claim is false once the thumb rests away from the line.** L4 says the 56pt gap from the touch "guarantees" the loupe never covers the magnified point. The magnified point is on the guide, not at the touch. With relative drag (P6) the touch can be 60-150pt from the guide. Placement 1 (above the touch) then lands over a horizontal guide that sits above the thumb. Placements 2-3 (sideways, raised 24pt) land over a vertical guide that sits to the side. | Nielsen #1 (the thing being adjusted must stay visible); internal consistency | Compute the clearance from the magnified point as well as the touch (≥56pt from both), or place the loupe on the far side of the guide from the touch. Reword L4. |
| Major | responsive | **Landscape phone leaves the header controls unplaced (listed edge case).** 4b landscape puts verdict, strip, dock and Confirm in the side column and says the stage "fills the full height". Back, More (Rotate, Reset, Re-detect and Export are only reachable there), the "Card N of M" label and the Saved stamp have no location. The connection banner and the landscape widths for the dock are also unspecified. The dock's four groups need 312pt. | Responsive doctrine (adapt, don't amputate); Nielsen #3 (Back as emergency exit) | Add a landscape header spec. For example, a slim top strip or the first row of the side column holds Back, count, Saved stamp and More. State the side-column width and that the dock fits it. |
| Major | usability | **No teaching affordance for the new phone gesture model.** The side regions are invisible. A drag moves the guide by the change in finger position and never jumps to the finger. A line switch ⇄ exists. This overrides the common direct-manipulation expectation. The spec has P4 feedback after touch-down but no first-use hint, and the desktop keyboard hint has no phone counterpart. | Jakob's law; Nielsen #6 and #10 (recognition, help) | Add a one-time, dismissible first-run hint on the stage ("Drag anywhere beside the line; ⇄ switches line"). Alternatively accept the risk with a stated rationale and test it at the mock. |
| Major | usability | **Measuring-screen state table omits interactive elements.** Not listed: More sheet Close and scrim (listed in the 4b controls table), and the stage-error Retry (4e: "Retry and Back"). Re-detect, Rotate and Export retries are covered inside their own rows. DW-2.2 says "every interactive element". | Spec completeness | Add rows for More sheet Close/scrim and for the stage-error Retry, each with 8 states. |
| Minor | journey / usability | Label and destination mismatch. "Back to Scan" is the measuring screen's Back label, but the destination is Unfinished scans (4d: "Back goes to Unfinished scans"). The same label on the Unfinished phone header goes to Scan itself. The Leave step "names its destination", so the user may be told "Scan" and land on a sub-list. | Nielsen #2 and #4; N14 | Name the real destination ("Back to Unfinished scans"), or make the Back target Scan. |
| Minor | usability | Un-confirm by pressing Confirm again is a toggle on the primary button. The double-tap guard covers only the auto-advance path. From Library (no auto-advance) a double-tap confirms then un-confirms. Undo mitigates it. | Nielsen #5 | Extend the 400 ms guard to the confirm to un-confirm transition, or make un-confirm a separate secondary control. |
| Minor | usability | The Unfinished tile states (New, Started, "N of M done", Sample, Can't load) have no "Analysing". The phone Scan/Unfinished empty state disables the page's named primary (the door), with a Library route unnamed as primary. Phone connect lists both Done and "Go to Home" for the connected case. | Nielsen #1; DW-2.5 "exactly one primary" | Add the tile state. Name the Library route as primary when the door is disabled. Drop "Go to Home" or define its distinct case. |
| Minor | usability | Flow 1 says a can't-be-scored card offers "a way to rotate or place guides by hand". The 4d/4e spec leaves its guides not movable. | Nielsen #4 | Align Flow 1 with 4e. |
| Minor | responsive | Phone controls tables omit rows for Retry buttons (Unfinished list/tile, Library, Export toast), empty-state Library routes on Scan and Unfinished, and the connection banner on shell screens. The global rule (≥44pt, Conventions) covers them, but they are not listed per screen. No minimum spacing between adjacent 44pt targets (strip items) is stated. | Responsive doctrine, DW-2.5 | Add the missing rows, or one shared-controls table. Add a minimum gap. |
| Minor | surface | Desktop 4a "priority order" lists the stage, panel, rail, sheet header, tools row. The sheet header (Back, Saved stamp, menu) is item 4 although it sits at the top. | Hierarchy clarity | Renumber, or label the list "by importance, not position". |

### Nielsen's 10 (my own pass, independent of the document's self-pass)
1. Visibility of status: strong (Saved stamp, status vocabulary, banner). Gap: no Analysing tile state.
2. Match with the real world: mostly good. "Back to Scan" is mislabelled. ⇄ has no stated accessible name.
3. User control and freedom: strong (undo, Stay, return toast). Landscape drops Back (Major).
4. Consistency: mostly good. Bare N/A cells, the P2/P6 conflict and the Flow 1 can't-be-scored conflict break it.
5. Error prevention: strong (guard, sticky, separation). Confirm/un-confirm toggle (Minor).
6. Recognition over recall: good. The invisible regions and relative drag need a hint (Major).
7. Flexibility: good.
8. Minimalist: good (secondary tools in More).
9. Error recovery: good (every error gives a fix).
10. Help: the phone connect checklist is good. No first-use help for the phone gesture model (Major).

None of the Majors is currently accepted with a rationale. The document's only accepted trade-off (line 3 shown on demand on short phones) is reasonable and I accept it.

## Requirement Fulfillment

### DW-2.1
PREMISE:  `JOURNEY.md` `## Page specs` has a complete entry for all 6 screens on desktop and phone (purpose, entry points, content blocks in priority order, states, primary action, exit).
EVIDENCE: Screens 1-6 each have a header table with Purpose, Entry, Primary action and Exit for desktop and phone (lines 290-295, 338-343, 380-385, 436-441, 758-763, 817-822). Each has desktop and phone content blocks, and each has a states table with Loading, Success, Error and Empty columns (Home 325-332, Scan 366-374, Unfinished 423-430, Measuring 4e 743-752, Library 804-811, Phone connect 851-858). The only absent cells are the justified ones: phone drag-over "N/A: no drag and drop", and phone Phone connect Empty "N/A: a phone that arrives connected lands on Home". Minor tidy-ups (Findings above) do not remove any required element.
VERDICT:  PASS

### DW-2.2
PREMISE:  every interactive element on the measuring screen lists its 8 states (default, hover, focus, active, disabled, loading, error, success), with hover marked desktop-only and any state that can't occur marked N/A with a stated reason.
EVIDENCE: Table 4d (lines 697-727) has 8-state columns for about 30 elements, and hover is marked desktop-only globally (line 693) and per element ("N/A: touch", "phone only"). However, about 29 cells are a bare "N/A." with no reason. Examples: Top-bar links loading/error/success; Sheet menu loading/error/success; Compare graders Close disabled/loading/error/success; Sheet-complete Back/Stay all four states; Leave step disabled and success; Verdict expand, Next scan… and Back have bare cells. Also missing: More sheet Close/scrim, and the stage-error Retry. The "stated reason" clause is not met.
VERDICT:  FAIL

### DW-2.3
PREMISE:  the phone guide-picking and loupe-offset behaviour is specified, including the two-guides-within-a-thumb case.
EVIDENCE: 4c specifies the pick (P1 region by diagonals; P2 zone, sticky active line, nearer-line pick, switch cue; P3 ⇄; P4 feedback within 100 ms; P5 tap aims; P6 relative drag), the loupe (L1-L8: 56pt gap, placement order Above, Away-side, Hand-side, Corner fallback; never below the touch; never outside the stage; hysteresis) and edge clipping (L5, P9). The two-guides case is explicit (lines 636-641). The behaviour is specified, but it has two internal conflicts (P2 vs P6 outside the thumb zone; the L4 "never covers the magnified point" guarantee). See Findings (Major). Specified, with defects.
VERDICT:  PASS

### DW-2.4
PREMISE:  design-review-agent heuristic pass on the specs returns no Critical findings; Major findings resolved or explicitly accepted with a rationale.
EVIDENCE: My Nielsen-10 pass finds zero Critical issues, so the Critical half is met. It finds six Majors (bare N/A reasons; P2/P6 conflict; loupe-over-magnified-point claim; landscape header controls; no first-use hint for the gesture model; missing state-table rows). None is resolved in the document, and none is accepted with a rationale (the only accepted item is a different trade-off). The Major half is not met.
VERDICT:  FAIL

### DW-2.5
PREMISE:  every phone page-spec control lists a touch target ≥44pt, and each phone screen names exactly one primary action.
EVIDENCE: Every phone controls table lists targets of 44pt or more (Home 316-323; Scan 360-364; Unfinished 413-421; Measuring 602-622; Library 794-802; Phone connect 844-849). The conventions add a universal ≥44 rule (line 262). Each phone header row names one primary: Home Scan door; Scan Unfinished door; Unfinished Continue; Measuring Confirm (swapped for Next scan on sheet-complete, with the old one hidden); Library PSA 10 filter; Phone connect Try again/Done. Gaps: some controls named in state text have no row (Retry buttons, empty-state Library routes, the shell-screen connection banner), and the disabled-primary empty states and the Done/"Go to Home" pair are unclear (Minor findings).
VERDICT:  PARTIAL

**All requirements met:** NO

### Edge cases
| Edge case | Result |
|-----------|--------|
| Two guides within a thumb-width | Handled (4c P2, P3, chip cue), with the P2/P6 conflict (Major) |
| Card near the screen edge where an offset loupe would clip | Handled (P9, L3 fallbacks, L5 hysteresis). The "never covers the magnified point" claim is flawed (Major) |
| Landscape phone | Partly handled: stage/side-column layout exists, but Back, More, the Saved stamp and the count have no location (Major, unhandled) |
| A sheet still analysing | Handled (4e Loading: progress, controls disabled with reason, Back works). The Unfinished tile has no Analysing state (Minor) |
| A card that can't be scored | Handled (4e per-card state, strip status, auto-advance skip, Confirm disabled with reason). Flow 1 wording conflict (Minor) |
| "Next scan →" not read as next card or beside Confirm; leaving with unmeasured cards | Handled (4.0 sheet-complete, Leave step with count, Next scan never in rail/strip) |
| Phone card strip shows all cards or count plus scroll cue with status incl. "Can't be scored" | Handled (4b item 5) |
| Reset not same weight beside Rotate/Confirm, with undo or confirmation | Handled (tertiary, set apart, Undo toast and Ctrl+Z) |

## Notes (non-blocking)
- No pixels: visual hierarchy, contrast (mock-review Major 4 deferred to DW-3.2) and distinctiveness cannot be assessed on a spec. Distinctiveness is a Phase 3 matter.
- Strip item 44 x 52pt with a number plus a status shape is tight. Check at the mock that the six statuses stay distinguishable.
- Phone dock needs 312pt of control width. Check at 375pt portrait and in the landscape side column.
- The ⇄ and ⋯ controls need accessible names in the spec or Phase 5.

## Issues (FAIL blockers)
1. DW-2.2: bare "N/A." cells (about 29) and missing rows (More sheet Close/scrim, stage-error Retry) / Major / interaction, surface / spec completeness / give a reason for every N/A and add the rows.
2. DW-2.4: open Majors not resolved or accepted / Major / usability, responsive / Nielsen #4, #5, #1, #3, #6, #10 / fix the P2/P6 conflict, the loupe clearance, the landscape header, the first-use hint, or accept each with a stated rationale.
3. Edge case "landscape phone": header controls unplaced / Major / responsive / adapt, don't amputate; Nielsen #3 / add a landscape header spec.
4. DW-2.5 (PARTIAL, non-blocking by itself): list the missing phone control rows and name a primary for the disabled-door empty states.

**Verdict: FAIL.** Blockers: DW-2.2 (bare N/A reasons and missing elements), DW-2.4 (unresolved Majors), and the unhandled landscape header controls.
