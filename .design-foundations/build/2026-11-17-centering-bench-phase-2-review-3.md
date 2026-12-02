# Design Review: Phase 2 - Page specs (review 3)

## Rendered Evidence (Step 0)
- Screenshot: none. Spec-only phase (markdown); structure-level critique of JOURNEY.md `## Page specs` (lines 251-977), read in full along with the earlier sections.
- Coverage gap noted: no pixels exist, so contrast, spacing and hierarchy are unverified. This is a noted gap, not a FAIL.

## Assessment B - Deterministic Detector
- Command: not run. No rendered `.html` exists in this phase.
- Exit: N/A (no rendered artifact). The detector reads only `.html`, so this is not a skipped detector.
- Findings: N/A
- Opened only after Assessment A findings were frozen: YES (nothing to open)

## Doctrine read
journey (references/journey/journey.md), usability (skills/usability/SKILL.md; `usability-principles.md` not opened, Nielsen/Fitts/Hick applied from the skill's rules), surface (references/visual/surfaces.md), interaction (references/visual/interaction.md), responsive (references/visual/responsive.md).

## Triage
- Baseline: visual + usability. Visual is N/A at pixel level (spec only). Usability applied through a Nielsen 10 pass.
- Dispatched: journey (page specs, flows), surface (phone thumb zone, targets, safe areas), interaction (8-state audit in 4d), responsive (breakpoints, landscape, pointer/hover).
- Not applicable: data-viz (no charts), content-design (copy is Phase 5), behavioral (no conversion surface).
- Deferred: none.

## Cross-Pillar Findings (one ranked report)
| Severity | Pillar | Problem | Principle | Fix |
|---|---|---|---|---|
| Major | interaction / DW-2.2 | The phone strip sheet (opened by the "N of M done" count and the landscape collapsed row) is an interactive surface: rows are listed as "full width x 48pt" (L709) and imply tap-to-open-card. It has no 4d row (rows, Close, scrim), so its 8 states are unspecified. | Interaction doctrine: 8-state audit of every interactive element; Nielsen #3 (exit) | Add a 4d row "Strip sheet: card row / Close / scrim" with all 8 states, and add Close and scrim to the phone controls table as the More sheet has. |
| Major | usability / DW-2.5 | Library phone has two primaries in one state. L903: once PSA 10 is selected the chip "stays the primary". L876 and L916: in filtered-empty, Show all "is the one primary". Filtered-empty is by definition a selected PSA 10 (or other ceiling), so both are visible. The spec's own rule (L272) says an old primary is hidden, not demoted. | One primary per screen (surface doctrine, phone); Hick's law (1952) | In filtered-empty, drop the chip's primary status (or the chip row's), and state that explicitly. Better, make the chips a non-primary control group and keep the primary slot to Show all, Go to Scan, or Export. |
| Major | usability / DW-2.1 | Phone connect has an Exit, "where the user was" (L940), but no control that performs it. The controls table (L962-966) has only Try again/Done, Copy and the tab bar. Reached from the measuring screen via the banner's Help, the user is still offline, so the primary is Try again, Done is absent, and the measuring screen's tab bar is not carried over. The held edits sit in page memory, so the only exit is a tab that leaves the sheet. | Nielsen #3 user control and freedom; page-spec "exit" element (journey doctrine F) | Add a Back control (44x44pt, naming its origin) to 6b, or let Done close the screen while offline. List it in the controls table. |
| Major | usability / DW-2.4 | Pressing the primary "Confirmed" button on an unchanged confirmed card withdraws the confirmation and removes it from the Library (L521, 4d Confirm row). The 4.0 rule says a card leaves the Library only when the user "knowingly chooses it", but the thumb-zone primary on a Library-entered card is a withdraw toggle. It has a 600 ms guard and a 6 s Undo toast, which mitigate but do not make it a knowing choice. The only rationale given is "as the app does today". | Nielsen #5 error prevention; Norman signifiers (a label that reads as state acts as command) | Make the Confirmed state non-pressable. Keep Withdraw only in More/sheet menu. If kept, record an explicit accepted-risk rationale like the offline-edits one. |
| Minor | surface / DW-2.5 | Sheets opened from phone controls, Sort (L913), Unfinished row more-menu (L443) and the strip sheet, list rows but not Close or scrim targets, unlike the More sheet (L701-702). | "Every phone control lists a target" (L265) | Add one shared "bottom sheet: Close / scrim" row in Shared phone controls. |
| Minor | surface | The Fine/Coarse segments are adjacent (60+60), with no 8pt gap. Row-inside-row targets (sheet row 72pt containing a 44pt more button; Library tile) are not shown as non-overlapping. | The spec's own rule: targets never overlap, 8pt between adjacent 44pt targets (L266); Fitts (1954) | State the segmented control as one 120x52 target with internal segments exempt, or the row's open target excluding the more button. |
| Minor | responsive | Landscape for shell screens is one line ("add grid columns", L274). Sticky Continue (52) plus tab bar (49) plus safe areas takes about 28% of a 360pt-tall landscape screen on Unfinished; Home and Phone connect have no landscape treatment. | Responsive doctrine: adapt, content-driven; surface: thumb reach | Add one rule for landscape shell screens (non-sticky Continue, or fold the tab bar into a rail). |
| Minor | interaction | Hover/N/A marking is uneven. Guide x8 and Confirm card hover cells do not say "N/A on phone" while sibling rows do. Step toggle's straighten variant (0.05/0.5) is not in its row. | Interaction doctrine (hover pointer-only); 4d own convention (L800) | Normalise cells. |
| Minor | usability | Desktop loupe docking for top/bottom guides ("below or above" the card, L583) has no clipping fallback when a height-limited card fills the stage. Phone edge clipping (L5, P9) is fully handled. | Fitts; the listed edge case "offset loupe would clip" | Add one fallback line (side placement or overlay in the margin). |
| Note | usability | Rotate on a confirmed Library card acts on the server at once while "the record stands". If the Library tile picture comes from the rotated cut, the tile changes before re-confirm. | Nielsen #5 | Confirm that the tile image is read from the snapshot. |

Nielsen 10 pass (Assessment A): #1 and #9 strong (stamps, banner, per-state errors). #3 strong except the Phone connect exit. #5 strong (leave step, changed-card step, guards, Reset set apart) except the withdraw toggle. #4 consistent (shared status vocabulary), #6 strong. #7 good. #8 the phone measuring screen is dense (13-item More sheet), though grouped and justified. No Critical findings. Distinctiveness is N/A for a spec with no visual layer.

## Requirement Fulfillment
### DW-2.1
PREMISE:  `JOURNEY.md` `## Page specs` has a complete entry for all 6 screens on desktop and phone (purpose, entry points, content blocks in priority order, states (empty, loading, error, success), primary action, exit).
EVIDENCE: All 6 screens (1 Home L310, 2 Scan L359, 3 Unfinished L403, 4 Measuring L463-866, 5 Library L870, 6 Phone connect L933), each with a Desktop/Phone header table for purpose, entry, primary and exit, ordered content blocks, and a 4-state table. Measuring states are in 4e (incl. Landscape and Can't be scored). Phone connect phone Empty is N/A with a stated reason. Gap: Phone connect's exit has no control (finding above).
VERDICT:  PARTIAL

### DW-2.2
PREMISE:  every interactive element on the measuring screen lists its 8 states, with hover desktop-only and any state that can't occur marked N/A with a stated reason.
EVIDENCE: 4d has about 33 rows x 8 columns with a reason on every N/A and hover declared desktop-only (L800); this is strong. Unlisted: the phone strip sheet rows/Close/scrim (L643, L709, L713). Hover/N-A phone marking uneven on 2 rows.
VERDICT:  PARTIAL

### DW-2.3
PREMISE:  the phone guide-picking and loupe-offset behaviour is specified, including the two-guides-within-a-thumb case.
EVIDENCE: 4c P1-P10 (four diagonal side regions, sticky line, the line switch as the sole line changer, 100 ms feedback, relative drag at 8pt, edge inset P9) and L1-L8 (C1 56pt thumb clearance, C2 16pt guide clearance, C3 stage inset, ordered candidates, hysteresis, landscape, pad nudging). Two guides within 44pt: P2, P3, chip switch cue, loupe shows both lines, H4 cue. Edge clipping: L5.
VERDICT:  PASS

### DW-2.4
PREMISE:  heuristic pass returns no Critical findings; Major findings resolved or explicitly accepted with a rationale.
EVIDENCE: My Nielsen 10 pass finds no Critical. It finds 4 Majors (strip sheet 8 states, Library double primary, Phone connect exit, Confirmed-as-withdraw). None is resolved or accepted with rationale in the document. The "heuristic self-pass" in the file was ignored as instructed.
VERDICT:  FAIL

### DW-2.5
PREMISE:  every phone page-spec control lists a touch target >=44pt, and each phone screen names exactly one primary action.
EVIDENCE: Most rows list width x height >=44 (tab bar 49, doors 88, Confirm 52, dock 64x52, strip 44x52, chip 44x44). Each screen names one primary: Home Scan door, Scan Unfinished door, Unfinished Continue, Measuring Confirm (with swaps stated), Phone connect Try again/Done. Defects: Library has two primaries in filtered-empty (L903 vs L876/L916); sheet Close/scrim controls for Sort, row menu and strip sheet are unlisted; Phone connect Back is missing.
VERDICT:  PARTIAL

**All requirements met:** NO

### Edge cases
- Two guides within a thumb-width: PASS (P2, P3, chip cue, desktop 24px band plus Tab).
- Card near screen edge where offset loupe would clip: PASS on phone (P9, L3-L5); desktop docked loupe has no clipping fallback (Minor).
- Landscape phone: PASS on the measuring screen (320pt side column, budgets, collapse rules); shell screens are thin (Minor).
- A sheet still analysing: PASS (tile Analysing, 4e Loading, Flow 1).
- A card that can't be scored: PASS (status, 4e row, Confirm disabled with reason, skipped by auto-advance, excluded from M).
- Next scan not reading as next card or sitting beside Confirm: PASS (sheet-level, carries sheet name and count, never in rail/strip, 500 ms guard, Leave step with unmeasured count).
- Strip shows all cards with status incl. Can't be scored: PASS (every card, +N chip, edge fade, status text in sheet), but the strip sheet's own states are unspecified (Major above).
- Reset not at the same weight, with undo: PASS (tertiary, 48px away, own column, Undo toast, Ctrl+Z).
- Confirmed card never silently leaves the Library on an accidental edit: PASS for edits (confirmed record stands, Changed-card step, snapshot). Residual risk via the Confirmed-button withdraw toggle (Major above).

## Notes (non-blocking)
- No pixel evidence: contrast, spacing, hierarchy unverified (Phase 3+).
- Tablet combination (desktop layout plus phone rules) is deferred to Phase 4 by the spec itself; not blocking.
- The spec is unusually rigorous; the failures are specific completeness and contradiction defects, each fixable with a few lines.

## Issues (if FAIL)
1. Library phone double primary in filtered-empty - Major / usability / one primary per screen, spec rule L272 - make the chip row non-primary there.
2. Strip sheet lacks 4d rows and Close/scrim targets - Major / interaction / 8-state audit - add rows and a shared bottom-sheet Close row.
3. Phone connect has no Back/exit control when offline - Major / usability / Nielsen #3 - add Back (44x44pt).
4. Confirmed button doubles as withdraw - Major / usability / Nielsen #5 - make it non-pressable or accept with a written rationale.

**Verdict: FAIL** - DW-2.1, 2.2, 2.4 and 2.5 are not fully evidenced (2.3 and all listed edge cases pass), because of the four Majors above. No Critical findings.
