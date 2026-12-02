# Design Review: Phase 5 - Words and copy (spec-only)

## Rendered Evidence (Step 0)
- Screenshot: none - spec-only phase (markdown). Critique is structure and copy level only. Pixel-level checks (fit, contrast, wrapping of the copy inside components) were not performed; JOURNEY.md's own "Where the copy outgrows a component's room" section flags those for the mock. Coverage gap noted.
- Surface: `C:\Users\gavin\Pictures\Cards\centering-bench\JOURNEY.md` - the "Words" section, the six **Copy (Phase 5)** blocks (Home 433, Scan 492, Unfinished scans 568, Measuring screen 1006, Library 1112, Phone connect 1177), "Words: checks and notes" with the error register E1-E24 (1199-1228), and Compare graders (365-368). Also `C:\Users\gavin\Pictures\Cards\centering-bench\DESIGN.md` - component specs (where example copy appears) and `## Voice` (979-981).
- Self-assessment tables inside JOURNEY.md (the "Review attempt" and "Heuristic self-pass" sections, 1265-1372) were not relied on. Their claims were tested against the copy. One claim failed that test (Issue 1).

## Assessment B - Deterministic Detector
- Command: `node "C:\Users\gavin\.claude\plugins\cache\rtd\design-for-ai\4.2.0\scripts\detect.mjs"` (no HTML supplied)
- Exit: 3 (N/A). Output: `"status": "na"`, `"naReason": "no html artifact supplied - nothing rendered yet"`.
- Findings: N/A - no rendered artifact. Not a skipped detector.
- Opened only after Assessment A findings were drafted: YES

## Triage
- Baseline (always-on): visual and usability. No rendered surface, so the visual and usability doctrine was not applied beyond the structure-level copy review. Noted as a coverage gap.
- Dispatched doctrine (per prompt): `content-design`, `deceptive-patterns`.
- Not applicable: `data-viz` (no charts or numbers encoded), `behavioral` (no persuasion surface beyond the Confirm and 10 moment, which the copy handles by the voice rules).
- Deferred: none.

## Cross-Pillar Findings (ONE ranked report)
| # | Severity | Pillar | Problem | Principle | Fix |
|---|----------|--------|---------|-----------|-----|
| 1 | Major | content-design | DESIGN.md shows PSA grades with no "on centering" and no visible "Centering" label: rail/strip status `"Confirmed · PSA 10"` (line 763) and `"Confirmed · PSA 9"` (771); rail item `"Confirmed · PSA 10"` (800); Library door `"1,248 cards · 312 PSA 10s"` (830); sheet-complete summary `"3 PSA 10s"` (898). The Changed footnote at line 853 still reads `"Library still shows PSA 10 (confirmed 14:02)"`. JOURNEY line 358 says DESIGN's example "gains 'on centering'". It does not. | Copy constraint: the verdict never implies a whole-card grade; JOURNEY word rule (line 337) | Replace with the JOURNEY finals: `Confirmed · Centering PSA 10` (rail, strip); `312 PSA 10 on centering` (door); `3 PSA 10 on centering` (sheet complete); `Library still shows PSA 10 on centering (confirmed 14:02)` (Changed footnote). Then make the JOURNEY line 358 claim true. |
| 2 | Minor | content-design | Compare graders rows read `{grade} {tier label}` and "the tier's one-sentence note from the app" (line 367). No tier label or note is written for any grader. PSA rows carry no "on centering"; the only centering wording is the lowercase dialog title "Front centering across graders". | DW-5.1 final labels; grade constraint | Write the tier label set for each grader. Qualify PSA rows ("PSA 10 on centering") or give the group head a visible "Centering" label. |
| 3 | Minor | content-design | British spelling in on-screen copy: `Analysing` (Unfinished tile chip, line 575), `Analysing the scan…` (377, 1027), `Analysing the scan: found 6 cards` (1037). | Word rule: American spelling (line 338) | `Analyzing`, throughout. |
| 4 | Minor | content-design | "Re-detect scan" and "Re-detect" are button and toast copy (1015, 1017, 1036, 1039, 1042). The Voice lists "detect" as jargon. | Voice "Plain" attribute (line 318) | Reword, for example "Find the cards again", and keep one verb. |
| 5 | Minor | content-design | Phone connect error: `Back to Home` (1192) is hard-coded. The Exit rule (1138) says Back names its origin, and the origin may be the measuring screen or the Library. | Nielsen #3, #4; the Exit rule | `Back to {origin}`. |
| 6 | Minor | deceptive-patterns (trick wording / hidden information) | The other-company approximation appears as a superscript ¹ on each item (354) and in a footnote at `--text-xs` (355). DESIGN line 843 uses `SGC 10 (approx.)` as the in-item example, so the two specs disagree. | Grade constraint: "must read as approximate"; Brignull hidden information | Pick one. Put "approx." in the item text, or set the footnote to `--text-sm`. |
| 7 | Minor | deceptive-patterns | The scan at line 1240 calls friction asymmetry "Clear" because each action takes "the same number of taps as the action itself". Withdraw confirmation is More, then Withdraw (two taps plus a toast). Confirm is one tap. | Accuracy of the review's own claims | Restate the claim. Describe the non-toggle as the user decision it is. |
| 8 | Minor | content-design (edge case: one card missed) | On the phone, "Missing a card?" is visible only in the strip sheet (behind the count tap) and under the sheet-complete summary (1015, 1034). Mid-sheet, nothing hints that a card may be missing. | Nielsen #1 visibility of status | Add a cue to the phone strip count, or accept the sheet-complete placement with a written rationale. |
| 9 | Minor | content-design (DW-5.2) | E8 scan-missing: the user string says the state ("isn't on this PC"; "Its result is saved, but the picture isn't") but not the cause. The cause ("the result came over before the picture did") is only in the internal register (1212). | Yifrah: cause plus fix | Put the cause into the user-facing string. |
| 10 | Minor | content-design (DW-5.2 / final labels) | E20 fix: `Restart it with phone access turned on` (1195) refers to a control whose name is not set (JOURNEY 1255; NEW item 8, line 1400). | DW-5.1 final labels | Name the control before ship, or write the fix without naming it. |
| 11 | Note | content-design | E9 Confirm didn't save (1029): the string has no action. The action is the stamp's "Try again" (1029). | Yifrah: fix | Acceptable as written. Consider adding "Try again" to the string. |
| 12 | Note | content-design | E22 Home counts: "Can't read your counts right now." (437) has no why or fix on the line. The shared banner carries both at the same time. | DW-5.2 compact-form rule | Acceptable only while the banner always shows with it. |
| 13 | Note | content-design | `Back online · edits saved` (376) states a save result two seconds after reconnect. If the save fails inside that window, the copy is false. | Calm, accurate state | Show `Back online · saving edits` until the save returns. |
| 14 | Note | content-design | Scan loading `Count placeholder` (486) has no words and no stated reason. Loading is outside DW-5.1's list. | Spec rule on wordless states | Add the reason, as Home and Unfinished do. |
| 15 | Note (accepted by builder) | deceptive-patterns | `Lovely.` at a 10, and nothing at a miss (1028, 1237). The builder recorded the condition that no praise is ever added to a miss (1292). | Warm, lightly (line 321) | Accepted, on the recorded condition. |
| 16 | Note | deceptive-patterns | Leave step and Changed-card step default focus on Stay (672, 690). Leave has equal weight and the copy says what is kept. | Nagging / forced action | Not a dark pattern. Acceptable. |

## Requirement Fulfillment

### DW-5.1
PREMISE:  "every page-spec entry carries its final labels, empty, error and success copy. (Page-spec entries: Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect - each on desktop and phone. A state intentionally without words passes only if the document states the reason.)"
EVIDENCE: Six of six entries have a Copy block with labels, empty, error and success rows, or a stated exemption.
- Home (433-447): empty "Add a scan to measure your first card." (437); error via shared banner (444); success exemption "There is no toast by design" (445); phone "Connecting…" (442).
- Scan (492-506): empty "Nothing waiting. Add new scans on your PC." (502); error "2 files weren't added because they aren't images…" (504); success exemption "No toast by design: the phone adds no scans in v1" (503).
- Unfinished scans (568-587): empty "Everything's done." (585-586); error "Your scans didn't load. Your PC isn't answering…" (583); loading exemption "no words by design … a status line would only flash" (581).
- Measuring screen (1006-1046): empty (1045-1046); errors (1038-1044); success "Lovely. Card 3 is a PSA 10 on centering." (1028), sheet complete (1034).
- Library (1112-1127): empty "No confirmed cards yet…" (1126); error "Your Library didn't load…" (1123); success export toast (1122); filtered-empty (1127).
- Phone connect (1177-1197): desktop empty (1196); phone empty exemption "No words, by design" (1197); error "Can't reach your PC…" (1192); success "Connected." (1191).
Notes: Compare graders tier labels not written (367); Scan loading has no reason (486); "Back to Home" hard-coded (1192).
VERDICT:  PASS (with Notes)

### DW-5.2
PREMISE:  "every error message states what happened, why, and how to fix it. (Where a component is too small, a short form plus an accompanying note/accessible description that shows at the same time and carries the why and fix counts.)"
EVIDENCE: Error register E1-E24 (1203-1228), with copy strings checked.
- PASS sample, E6 (1038): "This scan didn't open" / "The image couldn't be read. It may be damaged, or no longer in its folder." / "Try again, or go back and pick another scan."
- PASS sample, Scan (504): "2 files weren't added because they aren't images. The other 3 were. Pick image files (JPG, PNG or TIFF) for the rest."
- PASS sample, E21 (1186): "Couldn't copy: this browser blocked the clipboard. Select the address instead."
- Compact forms: the stamp `Not saved · Try again` is paired with the note under the header (374) and the connection banner (375), which carry the why and fix at the same time.
- Weak spots (Minor or Note, see findings 9, 11, 12): E8 (cause only in the register), E9 (no action in the string), E22 (no why or fix on the line; banner carries it).
VERDICT:  PASS (with Notes)

### DW-5.3
PREMISE:  "design-review-agent heuristic pass returns no Critical findings, with a deceptive-patterns scan of the miss and error copy; Major findings resolved or explicitly accepted with a rationale. (This is YOUR pass.)"
EVIDENCE:
- Heuristic pass: no Critical finding. One Major, open and not accepted in the document: finding 1 (DESIGN.md PSA grade strings, lines 763, 771, 800, 830, 898, and 853).
- Deceptive-patterns scan of the miss and error copy, each category walked against the copy:

| Category | Where checked | Result |
|---|---|---|
| Confirmshaming | Leave step (690, 1032), Changed-card step (672, 1031), Withdraw, Dismiss | Clear. No "No thanks" wording. Options name what they do. |
| Shaming a miss | 1028, 1029, 1034, 1237 | Clear. A miss uses the same sentence shape as a 10. Asymmetry at 10 accepted (finding 15). |
| False urgency or scarcity | 375, 1029, 1190 | Clear. The only time claim (edits held while the page stays open) is true per the spec. |
| Trick wording, hidden information | 354-355, 1239 | Minor (finding 6). Approximation sits in the smallest text on the line. |
| Friction asymmetry | 1240 | Minor (finding 7). The copy's own claim is overstated for Withdraw. |
| Nagging, forced action | 672, 690 | Note (finding 16). Stay is default; Leave has equal weight. |
| Obstruction of help | 1136, 1243 | Clear. Help opens the checklist and is reachable from every banner. |
| Disguised ads, hidden costs | whole app | N/A. No sales, no accounts. |

- Majors: one open (finding 1). The document's claim that DESIGN.md's example "gains 'on centering'" (JOURNEY 358) is not true of the file.
VERDICT:  FAIL - blocker: finding 1 (open Major). Clears when DESIGN.md matches JOURNEY, or when the user accepts the Major in writing with a rationale (for example: JOURNEY copy governs and DESIGN strings are non-binding examples).

### Edge cases

| Edge case | Handling in the artifact | VERDICT |
|---|---|---|
| server unreachable from the phone | Connection banner, 375 ("Can't reach your PC since 14:02. It may be asleep or off the Wi-Fi: wake it, then try again. Edits are held…"). Phone connect takeover, 1190-1192, with the held-edits note and Try again. | PASS |
| card not detected: whole scan | "No cards found in this scan" with the cause and a fix, Re-detect scan or rescan (1039). | PASS |
| card not detected: one card missed among others | "Found 9 cards on this scan. Missing one? … Rescan with space around each card, or try Re-detect scan." (1015; E24 at 1227). Shown at the rail foot, the strip sheet, and under the sheet-complete summary. Mid-sheet phone discoverability is weak (finding 8). | PASS (with Note) |
| scan won't load | "This scan didn't open" (1038); tile "Image won't load. The file may have moved. Try again, or check the folder." (584). | PASS |
| Library empty | "No confirmed cards yet. Measure a card on a scan and press Confirm card. It lands here." Primary "Go to Scan". Export disabled with "Nothing to export yet" (1126). | PASS |
| everything confirmed | Home "Everything's confirmed. Your PSA 10s on centering are in the Library." (437); Unfinished "Everything's done." (585-586); sheet complete (1034). | PASS |

### Constraints the copy must meet

| Constraint | Evidence | VERDICT |
|---|---|---|
| A miss is never shamed | "Card 3 confirmed. PSA 9 on centering." (1028); miss rows in the verdict (354-355 and 1237). | PASS (with Note 15) |
| The verdict never implies a whole-card grade | JOURNEY copy passes: 358, 1028, 1031, 1034, 1116, 1118, 1126, 1127 all say "on centering" or sit under the visible "Centering" label. DESIGN.md examples fail at 763, 771, 800, 830, 898. Line 853 sits under the verdict block's visible "CENTERING" label and is arguably covered, but the copy still omits the phrase. Compare rows (367) are unqualified (finding 2). | FAIL (DESIGN.md examples; finding 1) |
| Errors carry no alarm words | Searched JOURNEY copy lines 310-1260 for: error, failed, failure, invalid, warning, wrong, bad, broken, problem, fatal, critical, unfortunately, sadly, oops. No hits in product copy; the "Error:" hits are the internal element column of the tables. No exclamation marks and no em dashes in that range. DESIGN.md examples were read and contain none. | PASS |
| Grades from BGS, CGC, SGC and TAG read as approximate | Each item carries ¹ (354); footnote says "¹ Approximate." (355); SGC reads "n/a" with a stated reason (354-355, 367). The in-item word is absent (finding 6). | PASS (with Note) |

## Notes (non-blocking)
- Coverage gap: spec-only phase. No pixels were available. Copy fit, wrapping and contrast of the copy inside components are unverified and are flagged for the mock by JOURNEY 1245-1255.
- Assessment B: N/A (exit 3). No detector finding exists to synthesize.
- Doctrine applied: `content-design` and `deceptive-patterns`, as dispatched. The visual and usability baselines were not applied (no rendered surface).
- The FAIL is narrow. Five of six DW-5.1 entries, all five edge cases, and all DW-5.2 error strings pass with Notes. The blocker is one open Major in DESIGN.md's example strings.

## Issues (if FAIL)
1. DESIGN.md example copy shows PSA grades with no "on centering" and no visible "Centering" label, and the JOURNEY claim that it was fixed is false. Lines: 763 `"Confirmed · PSA 10"`; 771 `"Confirmed · PSA 9"`; 800 `"Confirmed · PSA 10"`; 830 `"312 PSA 10s"`; 898 `"3 PSA 10s"`; 853 `"Library still shows PSA 10 (confirmed 14:02)"`. Severity: Major. Pillar: content-design. Principle: the verdict never implies a whole-card grade (constraint); JOURNEY word rule line 337. Fix: replace with the JOURNEY finals (`Confirmed · Centering PSA 10`; `312 PSA 10 on centering`; `3 PSA 10 on centering`; `Library still shows PSA 10 on centering (confirmed 14:02)`). Then make JOURNEY line 358 true. Alternatively the user can accept this Major in writing, with the rationale that JOURNEY copy governs and DESIGN strings are non-binding examples. Either route clears DW-5.3.

**Verdict: FAIL - blocker: DW-5.3 (open Major, issue 1: DESIGN.md PSA grade strings without "on centering").**
