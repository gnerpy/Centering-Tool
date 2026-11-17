# Design Review: Phase 2 - Page specs (review 2)

## Rendered Evidence (Step 0)
- Screenshot: none. Spec-only phase (markdown, no rendered surface). Structure-level critique of JOURNEY.md; pixel-level contrast, spacing and hierarchy are out of scope and unverified.
- Surface: `JOURNEY.md` (all 991 lines read; focus on `## Page specs`, lines 248-990). The document's own "Heuristic self-pass" and "Review attempt 1" tables were ignored as evidence.

## Assessment B - Deterministic Detector
- Command: not run. `detect.mjs` only reads `.html`, and there is no rendered artifact.
- Exit: N/A (no rendered artifact). This is the no-artifact carve-out, not a skipped detector.
- Findings: N/A (no rendered artifact)
- Opened only after Assessment A findings were frozen: YES (nothing to open)

## Doctrine read
Read under `C:\Users\gavin\.claude\plugins\cache\rtd\design-for-ai\4.2.0\`:
- `references/journey/journey.md` (whole file)
- `skills/usability/SKILL.md` (whole file; I did not open `usability-principles.md`, so Nielsen's heuristics and the severity scale are applied from the skill's own summary)
- `references/visual/interaction.md` (lines 1-120: definitions, review criteria, red flags)
- `references/visual/surfaces.md` (lines 1-100)
- `references/visual/responsive.md` (lines 1-100)

## Triage
- Baseline (always-on): visual and usability. There is no rendered visual, so the visual audit is limited to the structure and token-free spec.
- Dispatched: journey (page specs and flows), usability (Nielsen 10), interaction (8 states, undo, targets), surface (phone and desktop), responsive (landscape, breakpoints).
- Not applicable: data-viz (no charts), behavioral and deceptive-patterns (no conversion surface), content-design (copy is Phase 5).
- Deferred: none.

## Cross-Pillar Findings (one ranked report)
| Severity | Pillar | Problem | Principle | Fix |
|---|---|---|---|---|
| **Major** | usability / journey | **A Library-entered card can silently drop out of the submission list.** 4.0 says an edit to a confirmed card un-confirms it (line 475; e-Reader toggle says the same, line 766). Flow 4 assumes the user then re-confirms (line 234). But the Leave step "only asks when the sheet was entered from Scan" and "Leaving to the Library after reviewing one card never asks" (line 518). Back is "N/A disabled: an unsaved change is stated in the Leave step" (line 755). Individual nudges have no Undo (Undo covers only Reset, Rotate, un-confirm, Dismiss, line 525; Ctrl+Z is "until the next edit"). A nudge followed by Back therefore leaves the card "Changed since confirmed" and removes it from the 10s list the whole job exists to build, with no warning. | Nielsen #5 error prevention; #3 user control and freedom; #1 visibility of status (1994) | Add a Library-path exit rule. If the card is "Changed since confirmed" when the user presses Back, ask Stay or Leave and state "this card will leave your Library until re-confirmed". Or re-confirm automatically on Back. Or give the implicit un-confirm an Undo toast. Either way, state the decision. |
| Minor | usability | **Phone connect contradicts itself.** Phone Success says it "returns after about 1 s to where the user was" (line 909). Entry also includes Home's connection row, and the primary slot "reads Done" when connected (line 875). A user who opens the screen while already connected is bounced after 1 s, so Done is unreachable. | Nielsen #4 consistency; #3 control (auto-dismiss without consent) | Auto-return only when the screen was reached by the takeover or Try again. Opened by the user: stay, with Done. |
| Minor | surface / interaction | **Other-companies line has no phone touch target.** 4d makes it interactive on phone (opens a sheet, line 772). It sits inside the verdict disclosure, which is itself a tap target (4b item 3). No phone controls row sizes it. The Compare graders item in More (row 6) is a second route. Nested interactive regions with unstated targets. | Fitts (1954); WCAG 2.5.8; interaction doctrine (44px touch targets) | Add a row: "Other-companies line, full width x >=44pt, separate from the verdict toggle". State that the expand toggle covers lines 1-2 only. |
| Minor | usability | **Library to Back to Next scan path is undefined.** "Next scan..." is "Shown while scorable cards remain unconfirmed" (line 770), but a Library-entered sheet "never asks" at the Leave step. It is unclear what the item does from a Library entry. | Nielsen #4; #5 | Hide "Next scan..." when the entry was the Library, or route it through the Leave step. |
| Minor | usability | **Phone Scan empty state breaks the spec's own primary rule.** Conventions: "the old one is hidden, not demoted beside the new one" (line 267). Scan phone Empty leaves the door "disabled with its reason" and visible beside Go to Library (lines 354, 387). Unfinished phone hides Continue instead. | Nielsen #4 consistency | Hide the disabled door in the empty state, or say why Scan is the exception. |
| Minor | surface | **Portrait gap between dock and Confirm is unstated.** The 8pt gap rule is stated, and the landscape budget includes the gaps. The portrait budget (header 44, verdict >=60, strip 52, dock 52, Confirm 52) does not. A mis-tap on Confirm while repeatedly tapping + auto-advances the card. Undo and Go back soften it, but the target is unspecified. Go back is also not defined (does it re-open the card still confirmed?). | Fitts (1954); Nielsen #5 | Specify a >=8pt (preferably 16pt) gap, and define what Go back does. |
| Minor | responsive | **Landscape gaps.** (a) The 11-row More sheet (about 528pt of rows) cannot fit a 360pt-high landscape screen and keep a 44pt scrim above it. Scrolling is unspecified. (b) The expanded verdict (+2 lines) in the 300pt side column, and heights below about 292pt after the strip collapses, are not budgeted. The main landscape layout itself is sound. | Responsive doctrine (no hidden or unreachable function); surface (constraints before composition) | State that the More sheet scrolls with a max height, and give the behaviour below about 292pt. |
| Minor | usability | **Card-status shapes have no visible text or legend on phone.** The "shape plus text" rule is met only by the accessible name on phone (lines 486, 591). Five status shapes need learning, including "Can't be scored". Not colour-alone, so it is not an accessibility failure. | Nielsen #6 recognition over recall | Phase 4: a one-line legend or a visible text label on the current and "Can't be scored" items. |
| Minor | usability | **More sheet is an 11-row mixed list** (tools, settings, navigation, help, destructive). The Reset divider is the only grouping. | Hick (1952); Gestalt common region; Nielsen #8 | Group with dividers: Tools / Settings / Sheet / Help / Reset. |
| Minor | interaction | **Desktop guide hit band is 16px**, under the spec's own 24px pointer-target rule (lines 569 vs 274). It shrinks further where two guides are close. Keyboard and the nudge buttons are the alternative. | WCAG 2.5.8; interaction doctrine | Widen the band to 24px where guides allow, or note the exception. |
| Minor | usability | Edits held while offline live in page memory only (line 163). On iOS, leaving the browser to fix Wi-Fi (the checklist's own advice) can reload the page and lose them. The loss is disclosed up front, but there is no rationale for not persisting them. This sits against the Phase 1 anxiety "Will the phone lose my work?". | Nielsen #5, #9 | Persist held edits in localStorage, or record the accepted-risk rationale. |
| Minor | journey | Phone measuring, Unfinished and Library content blocks are in layout order (top to bottom), not stated priority order. Desktop 4a states importance explicitly. The Home phone list is labelled "priority order". P2 also says "only [the switch] changes the line" and then "Touching a different side and then coming back also works", which is a small wording contradiction. | Journey doctrine (page spec: content blocks in order) | Add one priority line for phone measuring (stage, verdict, Confirm, dock, strip). Reword P2. |
| Note | surface | The tablet (`pointer: coarse` at 760px and wider) gets touch rules and desktop layout. Which loupe and nudge model applies is unspecified. Out of scope for DW-2, but an iOS-ready flag. | Surface doctrine (kind vs degree) | Decide in Phase 4. |
| Note | usability | Library phone: a filter chip is named the "one primary". After PSA 10 is selected, nothing says what the primary is. The loupe existence argument (L3) uses a 140-200pt room figure that is tight against 96pt + 56pt clearance, but the fallback L4.5 and the stage size make a spot likely. | Nielsen #4 | Clarify in Phase 4. |

**Distinctiveness and visual baseline:** N/A for a spec-only artifact (no aesthetic is rendered). Not scored as a generic-design failure.

**No Critical findings.**

## Requirement Fulfillment

### DW-2.1
PREMISE:  "`JOURNEY.md` `## Page specs` has a complete entry for all 6 screens on desktop and phone." (purpose, entry points, content blocks in priority order, states (empty, loading, error, success), primary action, exit)
EVIDENCE: Sections 1 to 6 (Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect) each open with a Desktop / Phone table giving Purpose, Entry, Primary action and Exit, then content blocks per device. Home, Scan, Unfinished, Library and Phone connect each carry a States table with Loading / Success / Error / Empty for both devices. Measuring has 4e with the same four plus Can't be scored and Landscape. The only empty cells carry reasons (Phone connect phone Empty: "N/A: a phone that arrives connected lands on Home"; Scan Drag-over phone: "N/A: no drag and drop on a phone"). Weakness: the phone content-block lists for measuring, Unfinished and Library are in layout order rather than stated priority (Minor above).
VERDICT:  PASS

### DW-2.2
PREMISE:  "every interactive element on the measuring screen lists its 8 states (default, hover, focus, active, disabled, loading, error, success), with hover marked desktop-only and any state that can't occur marked N/A with a stated reason."
EVIDENCE: 4d is a 9-column table with 37 rows: guides, phone pick surface, ⇄, nudge, step toggle, Confirm, rail/strip item, collapsed strip row, +N chip, Back, top-bar links, menu/More, More Close/scrim, How guides move, Got it, Rotate, Straighten, Reset, toast action, Flaw, e-Reader, handedness, Re-detect, Export, Next scan..., verdict expand, Compare graders and its Close, Saved stamp/Retry, stage error, sheet-complete Next scan and secondary, Leave step, connection banner. Every phone Hover cell reads "N/A: touch has no hover", and desktop hover is "Emphasis". I cross-checked 4a and 4b controls against 4d and found no uncovered interactive element. Every N/A carries a reason (e.g. Back Disabled "N/A: leaving is always allowed, even while busy (Nielsen #3)"). Minor: the other-companies line, "Open on your phone" and the More-sheet Straighten entry are folded into sibling rows.
VERDICT:  PASS

### DW-2.3
PREMISE:  "the phone guide-picking and loupe-offset behaviour is specified, including the two-guides-within-a-thumb case."
EVIDENCE: 4c specifies P1-P10 and L1-L8. P1 picks a side by region (diagonals, each region deeper than 44pt). P2 picks the line within the side and is sticky to the active side. P3 gives ⇄ as the only line switch, and the chip shows the ⇄ cue "whenever the two lines on that side sit within 44pt". P4 gives feedback within 100 ms. P6 is relative drag. L3 sets four constraints anchored on both thumb and magnified point (56pt from the thumb, 16pt from the line, inside the stage with an 8pt inset). L4 gives an ordered candidate list, and L5 gives edge-clipping behaviour with 24pt hysteresis. H1-H4 teach the model. The dock widths add up (2x60 + 3x64 + 3x8 = 336pt, within 343pt).
VERDICT:  PASS

### DW-2.4
PREMISE:  "design-review-agent heuristic pass on the specs returns no Critical findings; Major findings resolved or explicitly accepted with a rationale." (my own pass over Nielsen's 10)
EVIDENCE: Critical findings: none. Major: one, the silent loss of a confirmed card from the Library after an edit (Nielsen #5, #3, #1). It is neither resolved nor accepted. Line 518 explicitly excludes Library entry from the Leave step, and the self-pass and review-attempt tables do not mention it. The other findings are Minor or Note. Heuristic coverage: #1 saved stamp, status, progress (strong); #2 sheet vs card (strong); #3 undo, Back, Stay (strong except the Major); #4 mostly consistent, with the small contradictions above; #5 guards present, but the Major gap; #6 thumbnails, chip (status legend Minor); #7 shortcuts, auto-advance; #8 More sheet density (Minor); #9 plain errors with fixes; #10 checklist and first-use hint.
VERDICT:  FAIL (one unresolved Major)

### DW-2.5
PREMISE:  "every phone page-spec control lists a touch target >=44pt, and each phone screen names exactly one primary action."
EVIDENCE: Every phone controls table states dimensions at or above 44pt (Tab bar 49pt; doors >=88pt; Continue >=52pt; Confirm 52pt; dock 52pt tall x 60 or 64pt; strip 44 x 52pt; +N chip 44 x 44pt; More sheet rows 48pt; chips >=44 x 64pt). The 8pt gap rule is in Conventions. One primary per phone screen: Home = Scan door; Scan = Unfinished door (Go to Library when empty); Unfinished = Continue (Go to Library when empty); Measuring = Confirm (Next scan in the sheet-complete state, Retry in the stage error state); Library = PSA 10 chip (Go to Scan or Show all when empty); Phone connect = Try again or Done. Gaps: the other-companies line (interactive on phone per 4d) has no listed target; "Saved stamp Retry", "List Retry" and the banner buttons list only a height in the per-screen rows (the shared table gives widths); phone connect lists "Copy address" but its content blocks have no such control. Scan phone Empty keeps a disabled door visible beside the new primary (rule inconsistency).
VERDICT:  PARTIAL

**All requirements met:** NO

## Edge cases (same standing as DW items)
| Edge case | Handled? | Evidence |
|---|---|---|
| Two guides within a thumb-width | Yes | P1-P3, P6 and the chip ⇄ cue in 4c |
| Card near the screen edge where an offset loupe would clip | Yes | P9; L3 C3 and L4 order; L5 clipping and hysteresis |
| Landscape phone | Yes, with Minor gaps | 4b landscape: 320pt side column, 300pt height budget, collapsed strip below about 330pt. The More sheet height and sub-292pt behaviour are unspecified (Minor) |
| A sheet still analysing | Yes | Unfinished tile "Analysing", 4e Loading, 4d "Busy" disables card controls with the reason, Flow 1 loading |
| A card that can't be scored | Yes | 4.0 statuses, 4e per-card state, Confirm disabled with reason, Rotate offered, auto-advance skips it, excluded from "done" |
| "Next scan" not "next card", not beside Confirm; leaving with unmeasured cards is distinct | Yes | 4.0 Sheet complete (names the next sheet, never in rail or strip or beside Confirm, 500 ms guard) and Leave step (states the unmeasured count; Stay is primary) |
| Phone card strip shows all cards or count plus scroll cue, with status incl. "Can't be scored" | Yes | 4b item 5: every card, the "+N" chip, edge fade, and the accessible status. Visible text and legend are a Minor |
| Reset not at the same weight beside Rotate or Confirm; has undo or confirmation | Yes | Tools row end at tertiary weight, 48px away and in a different column from Confirm (desktop); last separated item in More (phone); Undo toast of 6 s and Ctrl+Z |

## Notes (non-blocking)
- No screenshot or render exists in this phase. Pixel evidence (contrast, spacing, focus ring, stage 55% budget on real phones with browser chrome) is unverified and belongs to Phase 3 and the mock.
- The stage 50-55% budget depends on how the "usable height" is measured. With iOS Safari's own toolbars it may come out lower. Confirm at the mock.
- The accepted trade-off (verdict lines 3-4 one tap away on short phones) has a stated rationale. I accept it.

## Issues (if FAIL)
1. **Confirmed card silently leaves the Library after an edit and Back** - Major / usability + journey / Nielsen #5, #3, #1 / add a Library-path exit rule (Stay or Leave naming the consequence), auto re-confirm, or an Undo for the implicit un-confirm, and update Flow 4 and the Back row in 4d. Blocks DW-2.4.
2. **Other-companies line has no phone touch target** (and nested inside the verdict disclosure) - Minor / surface / Fitts + WCAG 2.5.8 / add the row. Blocks full DW-2.5.
3. Contradictions to tidy in the same pass (Minor): Phone connect 1 s auto-return vs Done; Scan phone empty-state primary vs "hidden, not demoted"; "Next scan..." from a Library entry; phone connect "Copy address" row with no matching block; undefined "Go back"; portrait dock-to-Confirm gap.

**Verdict: FAIL. Blockers: DW-2.4 (one unresolved Major, silent un-confirm on Library exit) and DW-2.5 (PARTIAL: the other-companies line has no listed phone target). No Critical findings; the other findings are Minor and can be fixed in the same revision.**
