# Design Review: Phase 1 - Journey and IA (centering-bench redesign)

## Rendered Evidence (Step 0)
- Screenshot: none. Spec-only phase (markdown, no rendered surface). Structure-level critique only; no pixel evidence exists or is expected.
- Surface: `C:\Users\gavin\Pictures\Cards\centering-bench\JOURNEY.md` (248 lines; sections Job, Journey, IA, Flows, Page specs).
- DESIGN.md: not present at the project root (expected at this phase). Not reviewed.

## Assessment B — Deterministic Detector
- Command: `node "C:\Users\gavin\.claude\plugins\cache\rtd\design-for-ai\4.2.0\scripts\detect.mjs"` (no input path)
- Exit: 3 (N/A, no rendered artifact). Status `na`, reason "no html artifact supplied".
- Findings: N/A — no rendered artifact.
- Opened only after Assessment A findings were frozen: YES in substance. The detector was run with no input and its N/A output (0 findings, status `na`) was printed during the run; it carries no evidence for a markdown spec, so it did not inform the findings below.

## Triage
- Baseline (always-on): visual + usability. Visual baseline is not applicable to a markdown spec with no visual design (JOURNEY.md states it "carries no visual design"); no visual findings are raised.
- Dispatched: `journey` (signal: JOURNEY.md, job story, IA sitemap, flows, page specs). `usability` (signal: multi-step flows, navigation, phone and desktop operation).
- Not applicable: `content-design` (labels are explicitly architecture, not copy; copy deferred to Phase 5), `data-viz` (no charts), `behavioral` / `deceptive-patterns` (no persuasion surface), `design-systems` (no tokens yet), `ai-native` (no agent UI).
- Deferred (if capped): none.
- Doctrine read: `references/journey/journey.md`, `skills/usability/SKILL.md`. Usability laws cited by the artifact were checked against the usability rule "cite the principle".

## Cross-Pillar Findings (ONE ranked report)
| Severity | Pillar | Problem | Principle | Fix |
|----------|--------|---------|-----------|-----|
| Major | usability / journey | DW-1.3 gap. Navigation choices with no cited law: (a) line 111 "search = none (YAGNI)" cites a development principle, not a usability law; (b) "contextual back ('Back to Scan' / 'Back to Library')" on both devices (lines 90-91) has no N-row; (c) "Measuring screen keeps the top bar" (line 90) has no N-row. | DW-1.3 ("each navigation choice citing its usability law"); usability rule "Cite the principle" | Add rows N13 (no search: Hick's law; Miller/Cowan for the filter-and-sort substitute) and N14 (contextual back and top bar kept on the measuring screen: Nielsen #3 user control and freedom; Jakob's law). |
| Major | usability | Mid-edit on the other device is handled only by a timestamp "Saved" stamp (line 117-118, 165). "Last save wins; nothing is merged" means a phone save can silently overwrite a PC edit made moments earlier. The explicit notice is deferred until a device marker exists. The stated anxiety "Will the phone lose my work?" (line 32) is therefore only partly answered. | Nielsen #1 visibility of system status; Nielsen #5 error prevention; usability "fix usability before polish" | Show "edited on PC at HH:MM" on open and require one confirm before a phone save over a newer PC save, or define the device marker as a Phase 2 must-have rather than deferred. |
| Minor | usability | Zeigarnik effect is cited as the basis for "2 of 4 done pulls the user back" (line 48). Its evidence is weak and conditional. | usability rule "Laws are tendencies, not physics" (cite conditions honestly) | Keep the progress-count recommendation; cite Nielsen #1 as the grounding and mark Zeigarnik as a tendency, not a basis. |
| Minor | journey | Phone intake is undefined. Flow 1 entry (line 138) lists "Choose from your gallery" with no device split; line 47 says phone upload "may not work yet". No phone loading or error state exists for intake. | Journey rule "Encode states: success, error, loading, empty"; Flow 1 spec | State whether phone Scan is read-only in v1, or define the phone upload states. |
| Minor | journey | Phone Library has no defined Export CSV behaviour. Flow 2 marks export "(PC)" (line 181), yet "Export CSV" is a primary label on both devices (line 112). | Journey rule "Encode states"; Nielsen #6 recognition over recall | Say whether Export is hidden on phone (with a reason) or disabled with a note. |
| Minor | usability | Unsaved phone edits during a PC outage: the spec does not say where the edit is held or what survives an app reload. "Saved without losing the position" (line 166) is undefined on the phone side. | Nielsen #5 error prevention; Nielsen #9 recovery from errors | Specify the phone's local buffer and its survival across reload. |
| Minor | journey | Visual vocabulary ("berry", "never red", "alarm colour", lines 129, 161, 191, 214) appears in a file that says it carries no visual design (line 3). | Journey rule "JOURNEY.md ... carries the spec that visual tokens alone can't encode", i.e. tokens belong in DESIGN.md | Move colour intent to DESIGN.md in Phase 3; keep JOURNEY.md to states. |
| Minor | journey | Swim-lane doctrine includes "touchpoints + channels". The phase table has "Where / device" but no explicit touchpoints or channels column. Page specs are a placeholder (line 247). Tree test is owed (line 123). | Journey doctrine, Procedure C.3; journey rule "Sitemap ≠ IA" | Add a touchpoints/channels column; treat Page specs and tree test as explicit Phase 2 / pre-Phase 3 gates (already partly stated). |

Notes on the strengths checked (not findings): the four flows each carry a complete Loading / Success / Error / Empty table; the Job uses one JTBD school (Moesta Switch) as the doctrine requires; the journey map names owner, research basis and cadence (line 8), which avoids the journey-map theater trap; the desktop and phone navigation models are both present (lines 88-91).

## Requirement Fulfillment
### DW-1.1
PREMISE:  `JOURNEY.md` exists with `## Job`, `## Journey`, `## IA` and `## Flows` filled.
EVIDENCE: File exists at the path above. `## Job` (line 12) carries a job story, a functional/emotional/social table, four forces and the one-question statement. `## Journey` (line 39) carries a six-phase table, emotion curve and loop placement. `## IA` (line 63) carries the scheme, sitemap, nav model, 12 navigation choices and cross-device rules. `## Flows` (line 127) carries four flows, each with a notation block and state table. All four sections are non-empty.
VERDICT:  PASS

### DW-1.2
PREMISE:  Each of the 4 named flows encodes success, error, loading and empty states. (Flows: scan-to-confirm loop; Library "show me the 10s"; phone connect via QR; reopen a saved card.)
EVIDENCE: Flow 1 "Scan-to-confirm loop" state table has Loading (line 158), Success (159), Error (160), Empty (161). Flow 2 "Library show me the 10s" has Loading (188), Success (189), Error (190), Empty (191) with empty-library and filtered-empty split. Flow 3 "Phone connect via QR" has Loading (212), Success (213), Error (214), Empty (215). Flow 4 "Reopen a saved card" has Loading (238), Success (239), Error (240), Empty (241).
VERDICT:  PASS

### DW-1.3
PREMISE:  The IA covers desktop and phone, with each navigation choice citing its usability law.
EVIDENCE: Device coverage is present: navigation model table (lines 88-91) gives Desktop (top bar) and Phone (bottom tab bar). Navigation choices N1-N12 (lines 97-108) each cite a law or heuristic. However, the following navigation choices have no cited law: "search = none (YAGNI)" (line 67, the cited basis is YAGNI, not a usability law); "contextual back ('Back to Scan' / 'Back to Library')" on both devices (line 90-91); "Measuring screen keeps the top bar" (line 90). These are navigation choices the IA sets and they are uncited.
VERDICT:  FAIL (narrow: the requirement says "each navigation choice citing its usability law", and at least three navigation choices do not. Fix is additive: add cited rows N13 and N14.)

## Edge cases — verify handling
- **Phone opens a sheet that is mid-edit on the PC:** HANDLED. Flow 1 edge case (line 165): opens the last saved state, shows the saved time, stamp and notice make staleness visible, last save wins. The explicit notice is deferred (line 118); the stamp alone is the current signal. See the Major finding on silent overwrite. Verdict: PASS (with note).
- **The PC server is unreachable from the phone:** HANDLED. Flow 1 Error (line 160), edge case (line 166), Flow 3 Error (line 214: "your PC did not answer; same Wi-Fi? PC awake? Bench still running? Try again."), Flow 4 Error (line 240). Verdict: PASS.
- **A sheet with a card that can't be scored:** HANDLED. Flow 1 decision "card scorable?" (lines 145-147), Error row (160), edge case (164): shown as "Can't be scored", excluded from "all done", never blocks Next scan. N10 covers the strip status (line 106). Verdict: PASS.
- **An empty Library:** HANDLED. Flow 2 decision (line 176) and Empty state (line 191): "no confirmed cards yet, with one clear route to Scan", and filtered-empty state. Verdict: PASS.
- **No unfinished scans:** HANDLED. Flow 1 Empty (line 161): the Unfinished list says everything is done and offers Choose from your gallery and Library. Flow 1 decision (line 153): Home when nothing is left. Verdict: PASS.

## Notes (non-blocking)
- Page specs are a placeholder (line 247, "Reserved for Phase 2"). Not a DW-1.1 item, but the journey doctrine lists page specs as a JOURNEY.md section.
- IA validation (owner tree test, lines 121-123) is owed, not done. The doctrine says validate before visual design; the artifact states this honestly.
- DESIGN.md does not exist yet. The doctrine asks JOURNEY.md to be linked from DESIGN.md and from CLAUDE.md `## Design Context`. Expected at this phase; not checked.
- No visual or distinctiveness review applies to this spec-only phase.
- Uncited-law choices outside DW-1.3 (for example Nielsen #3, #5, #7 cited correctly): the artifact's law citations are mostly accurate to the named sources (Hick 1952, Fitts 1954, Doherty 1982, Nielsen 1994 numbering, Kahneman 1993 peak-end).

## Issues (if FAIL)
1. DW-1.3 incomplete citations: navigation choices "search = none (YAGNI)", "contextual back" (both devices) and "measuring screen keeps the top bar" lack a cited usability law. Severity: Major. Pillar: usability / journey. Principle: DW-1.3; usability "Cite the principle". Fix: add N13 (no search: Hick's law, with Miller/Cowan for the filter-and-sort substitute) and N14 (contextual back and top bar kept: Nielsen #3 user control and freedom; Jakob's law) to the N-table at lines 97-108.

**Verdict: FAIL — blocker: DW-1.3 (uncited navigation choices). All other DW items PASS. All five listed edge cases are handled. Assessment B N/A, no detector failure.**
