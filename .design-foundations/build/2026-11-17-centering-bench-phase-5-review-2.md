# Design Review: Phase 5 - Words (review 2, independent)

## Rendered Evidence (Step 0)
- Screenshot: none — spec-only phase (markdown). Structure- and copy-level critique only; no pixel evidence exists for this phase.
- Surface reviewed:
  - `JOURNEY.md` `## Page specs`: the six `**Copy (Phase 5)**` blocks (Home L432, Scan L491, Unfinished scans L567, Measuring screen L1005, Library L1109, Phone connect L1174), the shared section `Words: voice, tone and shared copy` (L310–L383), and `Words: checks and notes` (L1196–L1251). The Flow and state tables (L130–L250) and the per-screen States tables were read for what each state must say.
  - `DESIGN.md` `## Voice` (L979–L981): a pointer to JOURNEY.md, no copy of its own.
- Coverage gaps: DESIGN.md component widths were not measured against copy length. The "room" claims at JOURNEY.md L1241–L1251 were checked only for internal consistency. The builder's self-pass and review-attempt tables (L1261–L1294, L1296–L1394) were deliberately not used as evidence.

## Assessment B — Deterministic Detector
- Command: not run. `scripts/detect.mjs` reads only `.html`; this phase has none.
- Exit: 3 (N/A, no rendered artifact).
- Findings: N/A — no rendered artifact.
- Opened only after Assessment A findings were frozen: N/A (nothing to open).

## Triage
- Baseline (always-on): visual + usability. Visual could not be applied (no pixels). Usability applied to the flows and state tables only.
- Dispatched:
  - `content-design`: real product copy is present (labels, empty, error, success, toasts, the verdict strings).
  - `deceptive-patterns`: miss, error, Leave step, Changed-card step and held-edit copy are persuasion-adjacent.
- Not applicable: `behavioral` (no conversion surface), `data-viz` (no charts), `journey` (flow and IA are not the review target here).
- Deferred: visual doctrine (`design-dna`, `checklists`) not applied, because no rendered surface exists. Coverage gap noted above.

## Cross-Pillar Findings (ONE ranked report)

| Severity | Pillar | Problem | Principle | Fix |
|---|---|---|---|---|
| Major | content-design | Saved-stamp error `Not saved · Try again` (JOURNEY.md L373) states no why. Offline form `Not saved · will retry` (L373) also states no why. Banner still-down `Still can't reach it at 14:05` (L375) states no fix. | DW-5.2; Yifrah cause + fix formula | Stamp: `Not saved. Your PC isn't answering. Try again.` Offline: `Not saved. You're offline. It will retry.` Still-down: `Still can't reach it at 14:05. Check the PC is on, then try again.` |
| Major | deceptive-patterns (omission) / content-design | The held-edit consequence is missing from the copy. Flow 1 Error (L163) says "the banner says so up front" that closing or reloading loses edits. The shared banner (L374) says only "Edits are held while this page stays open." The held-edits note (L1187) says "Keep this page open and they'll save." Neither states that the edits are lost if the page closes. | Words rule "state what is kept before what is lost" (L335, tone map); Nielsen #9 error recovery | Banner and held-edits note add: "Closing or reloading this page loses them." |
| Major | content-design (constraint) | The "Calm" sample at L320 reads `PSA 9. 0.10 mm past the 10 line.` This is a PSA grade in a sentence with no "on centering" and no Centering label. The Word rule at L337 says "the grade is always written 'PSA 10 on centering' in sentences". The spec's own model sentence violates its rule. | Constraint: any PSA grade in a sentence must say "on centering" | Change to `PSA 9 on centering. 0.10 mm past the 10 line.` |
| Major | content-design (state coverage) / data | The other-graders line (L354) and the Compare graders footnote show SGC tiers (`SGC 10¹`, `SGC under 9¹`). L1251 says the current Compare graders view does not have SGC thresholds (item 17). No missing-data state for SGC is specified, so the shipped line would show a tier with no source. The ¹ marker mitigates the display but not the sourcing. | DW-5.1 (every entry carries final copy, including states); constraint "must read as approximate" | Until item 17 lands, omit the SGC item or render `SGC not checked yet`. Spec that state's copy. |
| Major | content-design (edge case) | "card not detected" is handled only at scan level (E7, L1036 and L1208: "No cards found in this scan"). A single card the detector misses among others has no state or copy. The strip and count (`N of M done`, L636; L773) count only detected cards, so the missing card disappears silently from the count, and the user can think the scan is complete. | Edge case "card not detected"; Nielsen #1 visibility of system status | Add a state and copy, e.g. `Found 8 cards on this scan. One may be missing. Re-detect scan.` and show the count as expected vs found. |
| Minor | deceptive-patterns (nagging / friction asymmetry) | The Leave step (L689, L1029) has Stay as primary, default focus, and Esc. It asks every time unmeasured cards remain, yet its own copy says "Your progress is saved", so nothing is at risk. The step adds friction without a stake. | Nagging / forced action; friction asymmetry (deceptive-patterns Procedure C.3) | Drop the step when nothing is lost, or give Leave equal visual weight. Otherwise state the reason it exists. |
| Minor | deceptive-patterns | Accepted asymmetry (L1233): a 10 gets `Lovely.` and the sparkle; a miss does not. Rationale given: the miss has equal size and weight with its margin, and praise attaches to the result, not the owner. I accept it, on the condition that no praise or celebration is ever added to a miss in later copy. | Trick wording / praise that makes a miss feel smaller | Accepted with rationale (condition recorded). |
| Minor | content-design (constraint) | Compare graders dialog (L365–L367) specifies title, sub and footnote only. Its grader rows, which carry the grades, have no copy and no specified ¹ marking, so "must read as approximate" cannot be checked on the dialog body. | Constraint: grades from BGS, CGC, SGC, TAG must read as approximate | Spec each row's copy and its ¹ rule. |
| Minor | content-design (word rules) | "Only" appears in verdict-adjacent footnotes: `Only PSA's line is checked against PSA's own standard` (L354–L355 footnote) and `Front centering only.` (L367). The banned-word rule (L340) targets card results; these are grader footnotes, so this is borderline. | Word rule L340 | Reword without "only", e.g. `PSA's line is checked against PSA's standard. The other lines aren't yet.` |
| Minor | content-design (DW-5.1 sentence) | Wordless states without a stated reason: Unfinished scans Loading `Skeletons; no words` (L580), Home desktop loading (L427, counts as placeholders). Loading is outside the DW-5.1 list, but the stated-reason rule applies to any wordless state. | DW-5.1: "A state intentionally without words passes only if the document states the reason." | Add the reason to each, e.g. "No words while the list loads, so the layout holds." |
| Note | content-design | Two wordings for one empty state: Library empty `Measure a card on a scan and press Confirm card. It lands here.` (L1123) vs the Words tone sample `Measure a card and press Confirm card.` (L332). | One label per action (L339) | Pick one. |
| Note | content-design | Sheet-complete `None are inside the PSA 10 line on this scan.` (L1031; also scanned at L1233) has no grade word, so it passes. It reads clearly only if "PSA 10 line" is taken as the centering line. | Constraint wording | Optional: `None are inside the PSA 10 line on centering on this scan.` |
| Note | deceptive-patterns | The Changed-card step's primary is Re-confirm (L671, L974), which overwrites the Library record. Default focus stays on Stay, so no default push. | Friction and default review | Accepted; no change required. |

## Requirement Fulfillment

### DW-5.1
PREMISE:  "every page-spec entry carries its final labels, empty, error and success copy. (Page-spec entries: Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect — each on desktop and phone. A state intentionally without words passes only if the document states the reason.)"
EVIDENCE: All six screens have a Copy (Phase 5) block covering both devices: Home L432–L445, Scan L491–L505, Unfinished scans L567–L586, Measuring screen L1005–L1043, Library L1109–L1124, Phone connect L1174–L1194. Required states are present with words. Examples: Library empty `No confirmed cards yet.` (L1123); Library error `Your Library didn't load. Your PC isn't answering. Check it's running, then try again.` (L1120); Library success `Wrote results/library-centering.csv (42 cards)` (L1119); Scan error `Your scans weren't added. ...` (L504); Measuring error `This scan didn't open` (L1035). The wordless required states carry reasons: Home success, "There is no toast by design" (L444); Scan phone success, "No toast by design" (L502); Phone connect phone Empty, "No words, by design" (L1194). Measuring states reference the Words section for the verdict (L1007), which is a cross-reference, not a missing entry. Wordless loading states are not in the DW list (see Minor finding on loading reasons).
VERDICT:  PASS (Notes: Measuring Copy defers the verdict, notes and Can't-be-scored strings to the shared section, which is complete; see the loading-reason Minor.)

### DW-5.2
PREMISE:  "every error message states what happened, why, and how to fix it."
EVIDENCE: The register at L1200–L1223 (E1–E23) splits what / why / fix for each error, and most entries pass (for example E3 L1204, E6 L1207, E12 L1213, E17 L1218). Failures found in the copy itself:
  - Saved-stamp error `Not saved · Try again` (L373) states no why. Offline `Not saved · will retry` (L373) states no why.
  - Connection banner still-down `Still can't reach it at 14:05` (L375) states no fix.
  - Held-edit consequence: the Flow says the banner states the loss "up front" (L163), but the banner copy (L374) does not, and the held-edits note (L1187) does not.
VERDICT:  FAIL (the three error strings above do not meet the what / why / fix rule as written).

### DW-5.3
PREMISE:  "design-review-agent heuristic pass returns no Critical findings, with a deceptive-patterns scan of the miss and error copy; Major findings resolved or explicitly accepted with a rationale. (This is YOUR pass.)"
EVIDENCE:
  - Critical findings in this pass: none.
  - Deceptive-patterns scan of the miss and error copy, re-walked from the strings rather than the builder's table (L1228–L1239):
    - Confirmshaming: clear. Stay, Leave, Re-confirm, Undo changes and Withdraw confirmation name what they do.
    - Shaming a miss: clear for shipped copy. The "Lovely." asymmetry is accepted (see Minor).
    - False urgency: clear.
    - Trick wording / hidden information: not clear. The SGC item shows a tier with no source (Major 4). The held-edit loss is omitted (Major 2).
    - Friction asymmetry: partly clear. The Leave step defaults to Stay (Minor).
    - Nagging / forced action: clear for errors.
    - Obstruction of help: clear.
  - Open Majors (not resolved or accepted in the document): (1) the stamp and banner error strings lack why or fix; (2) the held-edit loss is not stated; (3) the "Calm" sample grade sentence at L320 breaks the on-centering rule; (4) the SGC item has no source or missing-data state; (5) a single undetected card has no state. The builder's own resolution tables (L1261–L1294) were not used as evidence.
VERDICT:  FAIL (no Critical findings, but Majors 1–5 are neither resolved nor accepted in the document).

**All requirements met:** NO

## Constraints the copy must meet (checked against the strings)
- **A miss is never shamed (no confirmshaming):** PASS. Evidence: L1232 scan re-walked; no shaming copy found in the miss strings (L329, L1025, L1028).
- **The verdict never implies a whole-card grade:** FAIL, on the doc's own example at L320 (`PSA 9. 0.10 mm past the 10 line.`). Shipped strings PASS: L436 `Your PSA 10s on centering`, L438 `12 PSA 10 on centering`, L1025 `Card 3 is a PSA 10 on centering`, L1028 `PSA 9 on centering`, L1031 `3 cards are PSA 10 on centering`, L1113–L1124 under the Centering label.
- **Errors carry no alarm words:** PASS for all error and miss strings. No error, failed, failure, invalid, warning, wrong, bad, broken, crashed, problem, fatal, critical, unfortunately, sadly, oops, uh-oh, miss, fail, reject, just, or exclamation marks. The only "only" is in grader footnotes (Minor).
- **Grades from BGS, CGC, SGC and TAG read as approximate:** PASS for the other-companies line (L354: ¹ on each, footnote L355 "¹ Approximate.") and the Compare graders footnote (L367). Caveats: SGC sourcing (Major 4) and the dialog's grader rows, which have no copy (Minor).

## Edge cases — verify handling
- **server unreachable from the phone:** PASS. Connection banner L374, E1 L1202, Phone connect unreachable L1189 and E17 L1218, Flow 3 error L217. Caveat: the held-edit loss is not stated (Major 2).
- **card not detected:** FAIL (partial). Whole-scan detection failure is handled (E7, L1036 and L1208). A single card the detector misses among others is not handled. The strip counts only detected cards (L636, L773), so the miss is silent (Major 5).
- **scan won't load:** PASS. This scan didn't open (L1035, E6 L1207); tile `Image won't load` (L583, E5 L1206); Library scan missing (L1037, E8 L1209, E16 L1217).
- **Library empty:** PASS. `No confirmed cards yet.` / `Measure a card on a scan and press Confirm card. It lands here.` with primary `Go to Scan` (L1123).
- **everything confirmed:** PASS. Home `Everything's confirmed. Your PSA 10s on centering are in the Library.` (L436); Unfinished `Everything's done.` (L584–L585); Sheet complete `All scans done` (L1031).

## Notes (non-blocking)
- No pixel evidence in this phase. Visual pillar not applicable; the review is structure- and copy-level only.
- The DESIGN.md component widths were not measured against copy lengths. The builder's "room" claims (L1241–L1251) were not verified.
- The Compare graders grader-row copy is absent (Minor), so the dialog body can't be verified.
- The builder's self-pass, review attempts and "NEW requirements" list (L1296 onward) were not used as evidence, per the dispatch.

## Issues (blockers, FAIL)
1. **Stamp and banner errors lack why or fix** (L373, L375). Severity Major. Pillar content-design. Principle DW-5.2; Yifrah cause + fix. Fix: add the why to the stamp's error and offline forms; add the fix to the still-down banner line.
2. **Held-edit loss is not stated** (L374, L1187 vs L163). Severity Major. Pillar deceptive-patterns (omission) / content-design. Principle Words rule "state what is kept before what is lost"; Nielsen #9. Fix: add "Closing or reloading this page loses them." to the banner and held-edits note.
3. **Spec's own grade sentence breaks the on-centering rule** (L320). Severity Major. Pillar content-design. Principle constraint "on centering". Fix: `PSA 9 on centering. 0.10 mm past the 10 line.`
4. **SGC tier shown with no source and no missing-data state** (L354, L367, L1251). Severity Major. Pillar content-design / data. Principle DW-5.1 states; constraint "approximate". Fix: omit or mark `SGC not checked yet` until item 17 lands; spec that copy.
5. **A single undetected card has no state; the count hides it** (L636, L773; E7 L1208). Severity Major. Pillar content-design / usability. Principle edge case "card not detected"; Nielsen #1. Fix: add a found-vs-expected state and copy with a Re-detect action.

Minor items (not blockers, recommended before merge): Leave-step default-to-Stay nag (L689, L1029); grader-row copy missing (L365–L367); "only" in footnotes (L354–L355, L367); loading states without reasons (L427, L580); empty-Library wording mismatch (L332 vs L1123). Accepted: "Lovely." asymmetry for a 10 (L1233), with the condition that no praise attaches to a miss.

**Verdict: FAIL — blockers: Major 1 (DW-5.2 stamp and banner), Major 2 (held-edit loss omitted), Major 3 (grade sentence at L320 breaks the on-centering rule), Major 4 (SGC without source), Major 5 (undetected card, edge case).**

DESIGN-REVIEW FAIL. Report written to C:\Users\gavin\Pictures\Cards\centering-bench\.design-foundations\build\2026-11-17-centering-bench-phase-5-review-2.md
