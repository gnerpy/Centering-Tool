# Design Review: Phase 5 - Words (copy)

## Rendered Evidence (Step 0)
- Screenshot: none (spec-only phase, markdown). Structure-level critique only; no pixel evidence. Copy length and fit claims in JOURNEY.md "Where the copy outgrows a component's room" were not verified by render.
- Surface reviewed: `JOURNEY.md` `## Page specs` (Words section, lines 310-381; Copy (Phase 5) blocks for Home 432, Scan 491, Unfinished scans 567, Measuring screen 1005, Library 1109, Phone connect 1174; "Words: checks and notes" 1195-1260) and `DESIGN.md` `## Voice` (line 979). DESIGN.md holds no copy beyond the pointer, so component-length checks were run against the JOURNEY.md copy strings.
- Doctrine read: `references/content-design/content-design.md` and `references/deceptive-patterns/deceptive-patterns.md` (plugin root `design-for-ai/4.2.0`). `pillar-taxonomy.md §5` resolved both paths.

## Assessment B — Deterministic Detector
- Command: not run. `detect.mjs` reads `.html` only and this phase has no rendered artifact.
- Exit: 3 N/A (no rendered artifact).
- Findings: N/A — no rendered artifact.
- Opened only after Assessment A findings were frozen: YES (N/A, nothing to synthesize).

## Triage
- Baseline (always-on): visual + usability. Visual baseline is not applicable to a markdown copy artifact beyond the distinctiveness note; usability applied to flows and labels.
- Dispatched: `content-design` (the surface is almost entirely microcopy: labels, errors, empty, success, verdict strings); `deceptive-patterns` (the DW-5.3 scan of miss and error copy, and the persuasion-adjacent Leave / Changed-card / Lovely toast surfaces).
- Not applicable: `data-viz` (no charts), `behavioral` (no conversion mechanics beyond the Confirm toast), `journey` (flows read only where copy depends on them).
- Deferred (if capped): none.

## Cross-Pillar Findings (ONE ranked report)
| Severity | Pillar | Problem | Principle | Fix |
|----------|--------|---------|-----------|-----|
| Critical | content-design / constraint "verdict never implies a whole-card grade" | Shipped copy writes PSA grades without the Centering qualifier in at least six places: Home `Everything's confirmed. Your 10s are in the Library.` (line 436) and `None are at PSA 10 yet.` (436); Library door `Your confirmed cards and your PSA 10s.` / `42 cards · 12 PSA 10s` (438, 1113); Measuring status chip `Confirmed · PSA 10` (1013); `The Library still shows PSA 10 (confirmed 14:02).` (358 Changed footnote, 1028 Changed-card body, 1041 Re-confirm error); Library filtered-empty `No confirmed cards at PSA 10.` (1124). The Library tile copy (1117) lists the ratio, pill and margin but not the `Centering` label that the verdict table (347) says is always present. | Words rule (line 337): "the grade is always written 'PSA 10 on centering' in sentences, so it never reads as a whole-card grade." Constraint: the verdict never implies a whole-card grade. | Qualify every sentence and count: "Your 10s on centering are in the Library", "12 PSA 10s on centering", "The Library still shows PSA 10 on centering (confirmed 14:02)", "No confirmed cards at PSA 10 on centering." Put the `Centering` label on the Library tile and the Measuring status chip. |
| Major | content-design (Yifrah: cause, why, fix) / DW-5.2 | `Couldn't copy. Select the address instead.` (1183, desktop) and `Couldn't copy. Press and hold the address to select it.` (1183, phone) state what happened and how to fix it, but not why. The why ("The browser blocked the clipboard") sits only in the error register (E21, line 1221) and never reaches the user. | Yifrah: an error says what happened, why, and how to fix it. DW-5.2. | `Couldn't copy: this browser blocked the clipboard. Select the address instead.` (desktop) and the same with "Press and hold" on phone. |
| Major | content-design / DW-5.1 | Three page-spec entries lack the success or empty copy the DW requires: Home success has no words (444, "no toast"); Scan phone success has no words (the door "shows the count"); Phone connect phone Empty is marked N/A (1172). The N/A rows are declared, not copied. | DW-5.1: every page-spec entry on desktop and phone carries its final labels, empty, error and success copy. | Add a one-line success string for Scan phone (for example `Added 5 scans.` under the door) or record in the Copy block that the state has no words by design. For Phone connect phone Empty, add a line or state the exception in the Copy block. Home success can carry the next-step line as its copy, stated explicitly. |
| Minor | content-design (one label per action, Words line 339) | Export is named four ways: `Export CSV` (1114, Library), `Export this scan` (master list, 381), `Export scan as CSV` / `Export scan as JSON` / `Export scan as report image` (1014, 1016, Measuring). | Words rule: one label per action; Nielsen #4 consistency. | Use `Export CSV` on Library and `Export CSV` in the scan menu; keep "scan" as the scope word in a footnote. |
| Minor | content-design (one status word per status) | The Measuring card-status chip reads `Changed` (1013); the Words verdict status reads `Changed since confirmed` (357) and the Library accessible name reads `Changed since confirmed` (1117). | Nielsen #4; Words rule "One word for each thing". | Use `Changed since confirmed` in the chip, or a shorter chip with the full phrase as its accessible name. |
| Minor | content-design (button length, Words line 380: ≤24 characters) | `Leave for Unfinished scans` is 26 characters (1029). | Words master-list rule. | Shorten to `Leave for Unfinished`, or mark it two-line by design. |
| Minor | content-design (plain voice, Words line 318) | `3 cards can 10 at PSA on centering.` (1031) uses "10" as a verb. | Plain voice: "Short words, the Bench's own labels". | `3 cards are PSA 10 on centering.` |
| Minor (accepted, not counted) | deceptive-patterns (Brignull: nagging / shaming a miss) | The Lovely toast and sparkle occur at a 10 only; a miss gets no equivalent. The spec documents this asymmetry as accepted (1232). | Miss-equal-size rule (Words, 329). | None required. I agree the miss is stated at equal size and weight, and the praise is of the result. |
| Note | deceptive-patterns (trick wording) | The whole-card grade wording in row 1 above is an ambiguous claim, not a stated falsehood. The spec's own honest-alternative test (qualify it "on centering") resolves it. | deceptive-patterns: trick wording / ambiguous claim; honest alternative in `honest-alternatives.md`. | Same fix as row 1. Severity Low-Medium by user harm (a collector could read "10s" as a whole-card grade). |

## Deceptive-patterns scan (independent pass over miss and error copy)
| Category | Where checked (my pass) | Result |
|----------|------------------------|--------|
| Confirmshaming | Leave step (1029), Changed-card step (1028), Withdraw, Dismiss, filtered-empty | Clear. Options name their action; none says "No thanks, I don't want...". |
| Shaming a miss | Confirm toast `Card 3 confirmed. PSA 9 on centering.` (1025); tile; sheet-complete `None are inside the PSA 10 line on this scan.` (1031) | Clear. Miss uses the same sentence shape; no "miss", "fail", "only", "just", "unfortunately" (banned-word grep on copy lines found no hits). Lovely asymmetry accepted (see table). |
| False urgency / scarcity | Connection banner, errors | Clear. No countdowns. The one time claim ("edits are held while this page stays open") is accurate. |
| Trick wording / hidden information | Verdict, other-companies line, Library counts | Finding: whole-card grade wording (Critical row). Other-companies line is clear: each approximate figure carries ¹ and a visible footnote. |
| Friction asymmetry | Withdraw, Dismiss, Leave | Clear. Undo or Stay has equal weight. |
| Nagging / forced action | Errors, banners | Clear. Layout stays; Back is never blocked; phone retries by itself and says so. |
| Obstruction of help | Errors | Clear, except the `Couldn't copy` message (Major row): it gives a fix but not the why. |
| Disguised ads, hidden costs | Whole app | Not applicable. |

## Plain copy checks run (for the record)
- Banned product-copy words (`error`, `failed`, `failure`, `wrong`, `bad`, `broken`, `crash`, `problem`, `oops`, `sorry`, `unfortunately`, `sadly`, `invalid`, `warning`, `critical`, `fatal`): no hits in backtick-quoted copy. The only "Error" strings are row labels in the structure tables, not product copy.
- Exclamation marks and em dashes in the copy range (432-1260): none. Mock-review finding 12 is resolved.
- `Retry` in copy: none. Every retry reads `Try again`.
- `sheet` in copy: only in structural names (`sheet-complete`, `Sheet menu`, `This sheet` row labels) and in the internal state name, not on screen.
- Grader names (BGS, CGC, SGC, TAG): every on-screen figure carries ¹, and the footnote appears with the line (354, 367). No un-marked grader grade found.

## Requirement Fulfillment
### DW-5.1 (page-spec entries carry final labels, empty, error and success copy, desktop and phone)
PREMISE:  Every page-spec entry carries its final labels, empty, error and success copy. (Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect; each on desktop and phone.)
EVIDENCE: Labels, empty and error copy are present on all six screens (e.g. Scan empty `Nothing waiting. Add new scans on your PC.` line 501; Library empty `No confirmed cards yet.` line 1123; Measuring error `This scan didn't open.` line 1035). Gaps: Home success has no words ("The counts and the next-step line are the feedback; no toast.", 444); Scan phone success has no words ("The door shows the count.", 486); Phone connect phone Empty is N/A (1172). Counted: 6 screens, 2 platforms = 12 entries; 3 with no copy string by design (Home success x2 platforms counted once, Scan phone success, Phone connect phone empty).
VERDICT:  PARTIAL

### DW-5.2 (every error message states what happened, why, and how to fix it)
PREMISE:  Every error message states what happened, why, and how to fix it.
EVIDENCE: 23 register rows (E1-E23, lines 1201-1223) each split into three parts. On-screen strings checked: pass for lines 503, 504, 582, 583, 1035, 1036, 1038-1041, 1120-1121, 1189-1192. Fail: `Couldn't copy. Select the address instead.` (1183) and `Couldn't copy. Press and hold the address to select it.` (1183) give what and how, not why. Weak: `Can't open this card. scan_0042.png isn't on this PC. Copy it into the scans folder.` (1122) implies the why.
VERDICT:  FAIL

### DW-5.3 (heuristic pass: no Critical findings; deceptive-patterns scan of miss and error copy; Major findings resolved or accepted with rationale)
PREMISE:  Design-review heuristic pass returns no Critical findings, with a deceptive-patterns scan of the miss and error copy; Major findings resolved or explicitly accepted with a rationale.
EVIDENCE: One Critical finding (whole-card grade wording, lines 358, 436, 438, 1013, 1028, 1041, 1117, 1124). Two Major findings: `Couldn't copy` why missing (1183); DW-5.1 success/empty gaps (444, 486, 1172). Deceptive-patterns scan above: no confirmshaming, no shaming of a miss, no urgency; the Lovely asymmetry is accepted with a rationale (1232). The builder's self-pass (1231-1238, 1257-1258) did not catch the whole-card wording and lists "run at build time, no hits" for the banned-word scan, which I confirm for banned words only.
VERDICT:  FAIL

### Constraint C-1 (A miss is never shamed)
PREMISE:  A miss is never shamed (no confirmshaming).
EVIDENCE: `Card 3 confirmed. PSA 9 on centering.` (1025); `None are inside the PSA 10 line on this scan.` (1031); miss styled in berry, no sparkle (DESIGN.md Expressive moments). No "only", "just", "unfortunately" in miss copy.
VERDICT:  PASS

### Constraint C-2 (the verdict never implies a whole-card grade; labelled "Centering")
PREMISE:  The verdict never implies a whole-card grade (it is labelled "Centering").
EVIDENCE: Verdict block labels `Centering` (347) and the Compare graders title (366) are correct. But see the Critical row: `Your 10s are in the Library.` (436), `12 PSA 10s` (438), `Confirmed · PSA 10` (1013), `The Library still shows PSA 10 (confirmed 14:02).` (358, 1028, 1041), `No confirmed cards at PSA 10.` (1124); Library tile (1117) lacks the Centering label.
VERDICT:  FAIL

### Constraint C-3 (errors carry no alarm words)
PREMISE:  Errors carry no alarm words.
EVIDENCE: Banned-word grep over backtick-quoted copy: no hits in error strings (503-504, 582-583, 1035-1041, 1120-1122, 1183, 1189-1192). "Can't" and "didn't" are allowed by the Words rule (line 340).
VERDICT:  PASS

### Constraint C-4 (grades from BGS, CGC, SGC and TAG read as approximate)
PREMISE:  Grades from BGS, CGC, SGC and TAG must read as approximate.
EVIDENCE: `BGS 9.5¹  CGC 10¹  SGC 10¹  TAG 10¹` (354); every item carries ¹; footnote `¹ Approximate. Only PSA's line is checked against PSA's own standard.` shown with the line, never a tooltip (355); accessible name `Other graders, approximate: BGS 9.5, CGC 10, SGC 10, TAG 10.` (354); Compare graders footnote `¹ Approximate` (367).
VERDICT:  PASS

### Edge E-1 (server unreachable from the phone)
PREMISE:  server unreachable from the phone
EVIDENCE: Connection banner `Can't reach your PC since 14:02. It may be asleep or off the Wi-Fi: wake it, then try again. Edits are held while this page stays open.` (287, 374); Phone connect takeover `Can't reach your PC. It may be asleep, off this Wi-Fi, or the Bench may have stopped. Work through the list, then try again.` (1189); Library `Your Library didn't load. Your PC isn't answering.` (1120).
VERDICT:  PASS

### Edge E-2 (card not detected)
PREMISE:  card not detected
EVIDENCE: `No cards found in this scan` with a cause, fix and `Re-detect scan` (1036); per-card `Can't be scored` with reason (1034 / verdict table 359).
VERDICT:  PASS

### Edge E-3 (scan won't load)
PREMISE:  scan won't load
EVIDENCE: `This scan didn't open` with cause and `Try again` / `Back` (1035); tile `Image won't load. The file may have moved. Try again, or check the folder.` (583).
VERDICT:  PASS

### Edge E-4 (Library empty)
PREMISE:  Library empty
EVIDENCE: `No confirmed cards yet.` / `Measure a card on a scan and press Confirm card. It lands here.` Primary `Go to Scan` (1123). Filtered-empty is separate (1124) and is not treated as an error.
VERDICT:  PASS

### Edge E-5 (everything confirmed)
PREMISE:  everything confirmed
EVIDENCE: Home `Everything's confirmed. Your 10s are in the Library.` (436); Unfinished `Everything's done.` / `No scans are waiting...` (584-585); Sheet complete `Scan complete` (1031). The state is handled. Its Home wording carries the Critical whole-card issue (C-2), noted there, not as a separate edge failure.
VERDICT:  PASS

**All requirements met:** NO

## Notes (non-blocking)
- No screenshot. Copy fit at phone width (pill `Below 7` at 375 pt, banner length, tile wrapping) is asserted in JOURNEY.md 1240-1250 and was not verified by render. Carry to the mock review.
- Edge E-5 is handled in structure, but its Home line is the same copy that trips C-2. Fixing C-2 closes both.
- Assessment B was not run because no `.html` exists. This is N/A, not a skipped detector.
- Minor items (Export label drift, `Changed` vs `Changed since confirmed`, 26-character button, `can 10`) are non-blocking. They are listed in the table for the next copy pass.

## Issues (if FAIL)
1. Whole-card grade wording in shipped copy (lines 358, 436, 438, 1013, 1028, 1041, 1117, 1124): add "on centering" to every sentence and count, and put the `Centering` label on the Library tile and the Measuring status chip. Severity Critical / content-design / Words rule line 337 and constraint C-2 / Fix as in the table.
2. `Couldn't copy` (line 1183, both devices) states no why on screen: add "this browser blocked the clipboard". Severity Major / content-design (Yifrah) / DW-5.2 / Fix as in the table.
3. DW-5.1 success and empty gaps (444 Home success, 486 Scan phone success, 1172 Phone connect phone empty): add the strings, or record an explicit by-design exception in each Copy block. Severity Major / content-design / DW-5.1 / Fix as in the table.

**Verdict: FAIL — blockers: DW-5.3 (Critical whole-card grade wording), DW-5.2 (`Couldn't copy` has no why), constraint C-2 (verdict never implies a whole-card grade), and DW-5.1 is PARTIAL.**
