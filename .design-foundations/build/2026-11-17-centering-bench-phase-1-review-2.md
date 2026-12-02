# Design Review: Phase 1 - Centering Bench JOURNEY.md (review 2)

## Rendered Evidence (Step 0)
- Screenshot: none. Spec-only phase (markdown, no rendered surface). Structure-level critique only; no pixel evidence applies.
- Surface: `C:\Users\gavin\Pictures\Cards\centering-bench\JOURNEY.md` (251 lines). Sections read: Job, Journey, IA (Sitemap, Navigation model, N1-N15, Labels, Cross-device rules, Validation owed), Flows 1-4 with state tables, Page specs (placeholder).
- DESIGN.md: not present at the project root (expected; locked in Phase 3). Not reviewed.

## Assessment B — Deterministic Detector
- Command: `node "C:\Users\gavin\.claude\plugins\cache\rtd\design-for-ai\4.2.0\scripts\detect.mjs"` (no artifact path supplied; no output file written)
- Exit: 3 (N/A). Output: `"status": "na"`, `"naReason": "no html artifact supplied — nothing rendered yet (research/plan-only phase?)"`, 0 findings.
- Findings: N/A — no rendered artifact.
- Opened only after Assessment A findings were frozen: YES (there was nothing to synthesize).

## Triage
- Baseline (always-on): visual + usability. Visual baseline does not apply to a markdown spec with no surface, so it is recorded as not applicable and no visual findings are made.
- Dispatched: `usability` (the document is an operability spec: navigation, Hick/Fitts/Nielsen citations, flow states, error handling); `journey` (the document is a JOURNEY.md: JTBD, journey map, IA, flows).
- Not applicable: `design-dna`/`checklists`/`color`/`fonts` (no rendered surface); `data-viz` (no charts or numbers encoded); `deceptive-patterns` and `behavioral` (no persuasion surface); `content-design` (labels are declared architecture, not copy; Phase 5 writes copy); `design-systems` and `ai-native` (out of phase).
- Deferred (if capped): none.
- Doctrine read: `references/journey/journey.md` (Rules, Procedure H), `skills/usability/SKILL.md` (Rules, Procedure A/B). Resolved through `docs/pillar-taxonomy.md §5`.

## Cross-Pillar Findings (ONE ranked report)
| Severity | Pillar | Problem | Principle | Fix |
|----------|--------|---------|-----------|-----|
| Minor | journey | Page specs section is a placeholder ("Reserved for Phase 2"). The journey doctrine's JOURNEY.md procedure (H.2) expects Page specs filled. Not required by DW-1.1, which names only Job, Journey, IA and Flows. | Journey doctrine, Procedure H.2 (fill each section) | Fill Page specs in Phase 2, as already planned. |
| Minor | journey / usability | IA has not been validated. Doctrine says a sitemap is not an IA until card sort or tree test is run. JOURNEY.md records this honestly under "Validation owed". The two tree-test questions are specified. | Journey doctrine rule "Sitemap ≠ IA" (Rosenfeld/Morville) | Run the owner-only tree test before Phase 3, as planned. |
| Minor | usability | Two navigation-level choices carry no cited law: "Dismiss" / "Show dismissed" on the Unfinished list (sitemap line 75), and the phone's desktop-only "Choose from your gallery" (Flow 1 line 141; Journey row 2). Every other navigation choice cites a law (N1-N15). | Usability doctrine, Rules: "Cite the principle" | Add a law citation to each (for example Nielsen #3 for Dismiss/Show dismissed, Nielsen #1 for the phone upload note). |
| Minor | journey | Wording mismatch on phone upload: Journey row 2 says the phone "shows Scan with upload marked as available on the PC"; Flow 1 line 141 says "desktop-only in v1; on phone a note says to add scans on the PC". The behaviour is the same, but the two lines should match. | Internal consistency (usability: Nielsen #4) | Use one wording in both places. |
| Minor | usability | Cross-device "last save wins" has no merge and no device marker yet. The mid-edit notice is flagged NEW but unbuilt. Until it exists, the only protection against an overwrite from a second device is the Saved stamp. This is stated honestly. | Nielsen #1 visibility of system status; Nielsen #5 error prevention | Track the device-marker dependency as a build item. Not a spec failure. |
| Minor | usability | Phone edits held while the PC is unreachable are lost if the page is reloaded or closed. The banner says so up front (Flow 1 Error), so this is disclosed, not hidden. | Nielsen #5 error prevention; Nielsen #9 recovery from errors | No change required for Phase 1. Revisit when the app is built. |
| Note | journey | DESIGN.md link and CLAUDE.md "Design Context" link (journey doctrine H.3) cannot be checked yet because DESIGN.md does not exist. | Journey doctrine, Procedure H.3 | Check at Phase 3. |

No Critical or Major findings. No finding breaks an experience at the spec level.

## Requirement Fulfillment

### DW-1.1
PREMISE:  `JOURNEY.md` exists with `## Job`, `## Journey`, `## IA` and `## Flows` filled.
EVIDENCE: The file exists at the artifact path. `## Job` (line 12) has a job story, a Functional/Emotional/Social table and a Switch four-forces table. `## Journey` (line 39) has a six-phase table with mindset, feeling and opportunity columns, an emotion curve and loop placement. `## IA` (line 63) has a sitemap, a navigation model, a choice table N1-N15, labels and cross-device rules. `## Flows` (line 130) has Flows 1-4, each with a notation block and a state table. All four are filled. `## Page specs` (line 248) is a deliberate placeholder and is not in this DW.
VERDICT:  PASS

### DW-1.2
PREMISE:  Each of the 4 named flows encodes success, error, loading and empty states. (Scan-to-confirm loop; Library "show me the 10s"; phone connect via QR; reopen a saved card.)
EVIDENCE:
- Flow 1 Scan-to-confirm loop (line 134): state table rows Loading (161), Success (162), Error (163), Empty (164).
- Flow 2 Library "show me the 10s" (line 172): state table rows Loading (191), Success (192), Error (193), Empty (194), with Empty split into Empty Library and Filtered-empty.
- Flow 3 Phone connect via QR (line 196): state table rows Loading (215), Success (216), Error (217), Empty (218).
- Flow 4 Reopen a saved card (line 220): state table rows Loading (241), Success (242), Error (243), Empty (244).
All 4 flows x 4 states = 16 rows, each with content.
VERDICT:  PASS

### DW-1.3
PREMISE:  The IA covers desktop and phone, with each navigation choice citing its usability law.
EVIDENCE:
- Desktop and phone are both covered: the "Navigation model" table (line 88) has Desktop (top bar) and Phone (bottom tab bar) rows, and the cross-device rules (line 117) cover the phone as a client of the PC.
- Choice table N1-N15 (lines 95-111). Each row names a law or heuristic: N1 Hick (1952); N2 Hick + Nielsen #1; N3 Fitts (1954) + Jakob (2000); N4 Jakob + Hick; N5 Fitts + Hick + Nielsen #3; N6 Fitts + Nielsen #5; N7 Nielsen #5 + #1; N8 Nielsen #6 + #1; N9 Hick + Nielsen #7; N10 Miller/Cowan + Nielsen #1; N11 Doherty (1982) + Nielsen #1; N12 Hick + Jakob; N13 Hick + Miller/Cowan; N14 Nielsen #3 + Jakob; N15 Nielsen #4 + Jakob + Fitts.
- Laws are used with their scope stated (N1 "Hick governs choice time, not memory"; N10 chunking applied to status, not menu count), which matches the usability doctrine's "laws are tendencies" rule.
- Gap, non-blocking: two navigation-level choices (Dismiss / Show dismissed; the phone's desktop-only upload) have no cited law. Recorded under Cross-Pillar Findings as Minor. The DW requirement is met for the IA as a whole.
VERDICT:  PASS

## Edge cases — verify handling

### EC-1: phone opens a sheet that is mid-edit on the PC
EVIDENCE: Flow 1, "Edge cases handled" (line 168): "it opens the last saved state and shows the saved time; the stamp and (once supported) the other-device notice make the staleness visible. Last save wins; nothing is merged." Cross-device rules (line 120) add the per-sheet "Saved" stamp.
VERDICT:  PASS (handled; the notice depends on an unbuilt device marker, recorded as a Minor finding)

### EC-2: the PC server is unreachable from the phone
EVIDENCE: Flow 3 Error (line 217): "your PC did not answer; same Wi-Fi? PC awake? Bench still running? Try again." Flow 1 Error (line 163): banner that edits since last Saved are not saved; screen stays readable; retry on return. Flow 1 edge (line 169): held edits saved when connection returns. Flow 2 Error (line 193) and Flow 4 Error (line 243) also cover it.
VERDICT:  PASS

### EC-3: a sheet with a card that can't be scored
EVIDENCE: Flow 1 decision (line 148-150): "no -> card shows 'Can't be scored'; it never blocks the sheet; go to next card." Flow 1 Error (line 163) gives a per-card message and a way to rotate or place guides by hand. Edge (line 165-167): excluded from "all done", never blocks Next scan.
VERDICT:  PASS

### EC-4: an empty Library
EVIDENCE: Flow 2 Empty (line 194): "Empty Library: no confirmed cards yet, with one clear route to Scan. Neither state is treated as an error." Flow 2 decision (line 179): "no -> empty state."
VERDICT:  PASS

### EC-5: no unfinished scans
EVIDENCE: Flow 1 Empty (line 164): "the Unfinished list says everything is done and offers Choose from your gallery and Library (the everything-confirmed state)." Flow 1 exit (line 156): "Home when nothing is left." Flow 3 Empty (line 218) gives Home a route to Scan when there are zero scans.
VERDICT:  PASS

**All requirements met:** YES

## Notes (non-blocking)
- No screenshot and no DESIGN.md: pixel-level and token-level checks are not applicable in this phase. The review is structure-level against the spec.
- Detector exit 3 (N/A) is the correct result for a markdown-only artifact. It is not a skipped detector.
- The "Validation owed" tree test and the un-filled Page specs are planned work, not Phase 1 defects.
- The journey-map theater check (owner, research basis, cadence) is present in the header (line 8). This is good practice under the journey doctrine.
- Remaining Minor findings in the table are wording and dependency items. None changes a verdict.
- Reviewer did not read the build agent's discovery or plan narrative. Review was on JOURNEY.md and the requirements only.

## Issues (if FAIL)
None.

**Verdict: PASS**
