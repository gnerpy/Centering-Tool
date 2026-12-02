# Design Review: Phase 2 (attempt 4) - Page specs

## Rendered Evidence (Step 0)
- Screenshot: none. Spec-only phase (markdown); structure-level critique, no pixel evidence is applicable.
- Surface: `JOURNEY.md`, all 1110 lines read (Job, Journey, IA, Flows, Page specs 1-6, review tables, NEW list). No DESIGN.md present.

## Assessment B - Deterministic Detector
- Command: not run. `scripts/detect.mjs` reads only `.html`; there is no rendered artifact.
- Exit: N/A (no rendered artifact). This is the carve-out, not a skipped detector.
- Findings: N/A
- Assessment A was written before any detector output existed: YES

## Doctrine read
`references/journey/journey.md`, `skills/usability/SKILL.md`, `references/visual/surfaces.md`, `references/visual/interaction.md`, `references/visual/responsive.md` (all under the design-for-ai 4.2.0 plugin root, resolved via `docs/pillar-taxonomy.md` section 5). `usability-principles.md` was not opened; Nielsen and the UX laws are cited by name and year.

## Triage
- Baseline: usability (Nielsen 10 run over the specs). The visual baseline has nothing to judge on a spec-only phase.
- Dispatched: journey (page-spec format), usability, surface (phone: thumb zone, 44pt, no hover), interaction (8 states), responsive (breakpoints, landscape, no hidden function).
- Not applicable: data-viz, content-design (copy is explicitly Phase 5), behavioral and deceptive-patterns (no conversion surface).
- Deferred: none.

## Cross-Pillar Findings (one ranked report)

| Severity | Pillar | Problem | Principle | Fix |
|---|---|---|---|---|
| **Major** | usability / interaction | The sheet-complete state has no defined lifecycle. 4.0 says "When every scorable card is confirmed, the sheet-complete state appears", and 4e puts it in Success. Entry from the Library is only specced for auto-advance (4.0 item 4) and "Next scan..." (4d), not for this panel. Read literally, three things follow. (a) Reopening any card from a fully confirmed sheet in the Library, which is the usual Flow 4 case, shows the phone panel over the dock and Confirm with "Next scan" as primary and a 44x44 "Stay on this sheet" close. That blocks the "adjust" step of Flow 4, and it offers a sheet-level move the spec elsewhere hides from Library entries. (b) After Stay, or after opening another card from the strip, nothing says whether the panel returns. (c) Desktop: the sheet-complete banner has Next scan as primary. If the user then opens a confirmed card and edits it, that card's Confirm slot becomes Re-confirm (primary). Both are visible, which breaks the spec's own "exactly one primary visible" rule. | Nielsen #4 consistency and #5 error prevention (1994); the spec's own one-primary rule (Conventions) and Fitts's law (primary stays reachable); Flow 4 intent | State that sheet-complete is a transient event. It fires once, on the Confirm that completes the sheet, only when entered from Scan. It never shows on Library entry, and it does not re-appear after Stay or after navigating to another card. If the sheet-complete banner or panel is showing and a card becomes Changed, say which primary wins. Suggest Re-confirm, with the banner's Next scan demoted to hidden. |
| Minor | usability | Re-detect (sheet menu and More) is one tap with no Undo, unlike Reset, Rotate, Withdraw and Dismiss. The spec does not say that confirmed cards and their Library records survive a re-detect. Dismiss on a sheet that holds confirmed cards is likewise silent about the Library. This is the closest gap to the "confirmed card never silently leaves the Library" edge case. The Toast says "guides were kept", which implies the records are kept but never states it. | Nielsen #3 and #5; the spec's own 4.0 "record stands" rule | Add one line: confirmed records are untouched by Re-detect and Dismiss. Say what happens if re-detect changes the card count or numbering. |
| Minor | usability | Phone Library: the Export CSV row carries a note that the file is written on the PC, but not the note the desktop carries ("holds the whole Library, not just the current filter"). A user who filters to the 10s and exports from the phone will expect only the 10s. | Nielsen #2 match with the real world and #5 (the Flow 2 job is "the 10s list") | Repeat the whole-Library note in the phone More row. |
| Minor | responsive / usability | The phone Library chip row has 6 chips at >=64pt wide, about 384pt or more plus gaps, in a 343pt row. It "scrolls sideways if needed" with no edge fade or "+N" cue, although the strip got both. Chips such as "All" can sit off-screen with no signal. | Nielsen #1 and #6; responsive doctrine (adapt, don't hide); the spec's own N10 | Give the chip row the same edge-fade cue as the strip. |
| Minor | surface (DW-2.5 hygiene) | The 8pt-gap rule is stated for dock buttons and strip items. (1) Fine and Coarse are adjacent 60pt segments (60+60+3x64+3x8 = 336 means 0pt between segments). (2) Row targets contain a nested 44x44 "..." (Unfinished rows, 72pt). (3) The chip row, and the Sort button beside More, give no gap. Every target is still at least 44pt. | Fitts's law (1954); WCAG 2.5.8; the spec's "targets never overlap" | State the gap for chips and Sort/More, state that the row's open target excludes the "..." area, and either say segments are a joined control (one 120x52 target, two choices) or add the gap. |
| Minor | interaction | Flow 1 says a cut-off card's "guides can't be placed", while 4d/4e say the guides are "drawn but not movable". | Nielsen #4 (internal consistency) | Align the Flow 1 Error row with 4d/4e. |
| Minor | usability | Phone measuring: the toast sits "just above the dock", which is where the card strip sits. For 6 s or more it hides strip statuses (including the Changed or Can't-be-scored marks), and Undo or Go back targets sit near strip items. | Nielsen #1; Fitts (mis-tap near neighbours) | Place the toast above the strip, or say it overlays and pauses strip taps. |
| Minor | journey | Phone header is "44pt plus safe area" in the 4b list but 52pt in the height budget and in landscape. | Internal consistency | Pick one figure. |
| Note | interaction / usability | (1) A confirmed unchanged card has a non-pressable Confirm slot, so that view has no primary action. This is consistent with the user decision, but the spec could say so in the primary row. (2) The "Got it" button is full-width 48pt in a card over the stage, so it could read as a second primary; it should be explicitly secondary. (3) Phone Library's "primary" is a filter chip (a toggle that stays "primary" when selected). This is defensible under N9, but it is a stretched sense of "primary action". (4) Landscape placement of the sheet-complete panel and the hint card is not stated, though sheets are bounded to usable height minus 44pt. (5) Tablets (`pointer: coarse`, >=760px) get the desktop top bar, which is a poor thumb-reach fit; the spec already defers this to Phase 4. | Surface/interaction doctrine | None blocking. |

Distinctiveness: not applicable to a spec-only phase (the visual direction is Phase 3).

## Requirement Fulfillment

### DW-2.1
PREMISE:  "`JOURNEY.md` `## Page specs` has a complete entry for all 6 screens on desktop and phone ... purpose, entry points, content blocks in priority order, states (empty, loading, error, success), primary action, exit."
EVIDENCE: Sections 1 to 6 (Home, Scan, Unfinished scans, Measuring screen 4/4a-4e, Library, Phone connect). Each has a Desktop/Phone table with Purpose, Entry, Primary action and Exit. Each has desktop and phone content-block lists with a stated priority or order. Each has a States table covering Loading, Success, Error and Empty on both devices. Measuring uses 4e plus the extra Can't-be-scored and Landscape rows. Phone connect's phone Empty is "N/A: a phone that arrives connected lands on Home", with a stated reason. Every screen's phone primary is named, and desktop primaries are named too.
VERDICT:  PASS

### DW-2.2
PREMISE:  "every interactive element on the measuring screen lists its 8 states (default, hover, focus, active, disabled, loading, error, success), with hover marked desktop-only and any state that can't occur marked N/A with a stated reason."
EVIDENCE: 4d has 38 element rows with 8 columns each. These cover guides, the stage pick surface, line switch, nudge, step toggle, Confirm, rail and strip items, the strip count and "+N", Back, top-bar links, menus, sheet Close and scrim, How guides move, Got it, Rotate, Straighten, Reset, toast action, Flaw, e-Reader, Handedness, Re-detect, Export, Next scan..., Verdict expand, Other-companies, Compare Close, Saved stamp, Stage error, sheet-complete Next scan and secondary, Leave step, Changed-card step, Strip sheet row and Close, Undo/Withdraw, and the Connection banner. The hover rule is stated at the top of 4d, and every phone hover cell reads "N/A: touch has no hover". Every N/A I sampled carries a reason ("a local change", "closing can't fail", "hidden when it doesn't apply, so never shown disabled", and similar). The reasons are terse but present. I found no interactive element mentioned in 4a-4c that is missing from 4d.
VERDICT:  PASS

### DW-2.3
PREMISE:  "the phone guide-picking and loupe-offset behaviour is specified, including the two-guides-within-a-thumb case."
EVIDENCE: 4c P1 to P10 specify side regions by card diagonals (at least 100x100pt) and sticky line selection (P2). P3 makes the line switch the one control that settles the two-guides case, and P4 gives feedback within 100 ms. P6 gives the relative drag, and the chip carries the cue "whenever the two lines on that side sit within 44pt" (P2, H4). L1 to L8 give loupe timing, content, four constraints (C1 thumb clearance 56pt, C2 guide clearance 16pt, C3 inside the stage, C4 size), a five-step candidate order, hysteresis, and a card-near-edge rule (L5, P9). Desktop has the 24px hit band with a midpoint split (4a). Both axes of the case are covered.
VERDICT:  PASS

### DW-2.4
PREMISE:  "design-review-agent heuristic pass on the specs returns no Critical findings; Major findings resolved or explicitly accepted with a rationale."
EVIDENCE: Nielsen's 10 run over the specs by me. No Critical found. One new Major remains, on the sheet-complete lifecycle: it is unspecified for Library entry, for after Stay, and for the Changed-card case on desktop, and it yields two primaries and a blocked Flow 4 on phone. It is not covered by "Accepted trade-off" (which only covers the short-phone line 3) or by any review-attempt row. Seven Minors and one Note group are listed above. The Majors from reviews 1 to 3 are verifiably addressed in the spec body.
VERDICT:  FAIL (one unresolved Major, a one-line spec fix)

### DW-2.5
PREMISE:  "every phone page-spec control lists a touch target >=44pt, and each phone screen names exactly one primary action."
EVIDENCE: All phone control tables (Shared, Home, Scan, Unfinished, Measuring, Library, Phone connect) list width x height, and the smallest stated target is 44x44pt. Tab bar items are 1/3 width x 49pt. Primaries: Home = Scan door; Scan = Unfinished door, or Go to Library when empty; Unfinished = Continue, or Go to Library when empty; Measuring = Confirm, with swaps stated for sheet-complete, stage error and Changed (Re-confirm); Library = PSA 10 chip, with swaps to Go to Scan and Show all; Phone connect = Try again, or Done when connected. Minor target-gap items are in the findings table and do not drop any target below 44pt. The desktop two-primary risk belongs to the Major above, not to this phone-scoped item.
VERDICT:  PASS

**All requirements met:** NO (DW-2.4)

## Edge cases (same standing as DW items)
- Two guides within a thumb-width: handled (P2, P3, chip cue, desktop band split).
- Card near the screen edge where an offset loupe would clip: handled (P9, L3 C3, L4, L5).
- Landscape phone: handled (4b side column, 304pt dock, collapse below 330pt and 292pt). Panel placement of sheet-complete in landscape is a Note.
- A sheet still analysing: handled (Unfinished tile state, 4e Loading, controls disabled with a reason).
- A card that can't be scored: handled (status, 4e row, auto-advance skip, progress count).
- "Next scan" must not read as next card or sit beside Confirm: handled (4.0 sheet-complete, Leave step, never in rail or strip). The lifecycle Major above refines when it appears.
- Phone strip shows all cards with status, including Can't be scored: handled (4b strip, strip sheet, "+N" chip, 4d rows).
- Reset not at the same weight as Rotate or Confirm, with undo: handled (tertiary, far end or last in More, Undo toast and Ctrl+Z).
- A confirmed card never silently leaves the Library: handled for edit, Confirm tap and double-tap (Changed rule, non-pressable Confirmed, Withdraw only in menus with Undo). Re-detect and Dismiss are unspecified, which is a Minor, not an unhandled case, since they are deliberate menu actions and not an accidental edit or tap.

## Notes (non-blocking)
- No pixel evidence applies to a markdown spec. Contrast, spacing and the 59% and 52% stage shares are arithmetic checks only: I re-derived the 308pt budget, the 336pt and 304pt dock widths and the 300pt landscape budget, and they hold.
- The in-document "Heuristic self-pass" and "how each finding was resolved" tables were ignored as instructed. I verified the resolutions against the spec body instead.

## Issues (if FAIL)
1. Sheet-complete lifecycle undefined (Library entry, after Stay, Changed card with banner) - Major / usability, interaction / Nielsen #4 and #5, one-primary rule / Fix: make it a one-time event on the completing Confirm from Scan only, never on Library entry, and say which primary wins if a card then becomes Changed.

**Verdict: FAIL. Single blocker: DW-2.4 (one unresolved Major, above).** DW-2.1, 2.2, 2.3 and 2.5 pass, and all listed edge cases are handled.
