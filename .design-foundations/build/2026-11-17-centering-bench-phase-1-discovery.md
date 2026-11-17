# Discovery + Design: Phase 1 - Journey, screen map and flows

## Artifacts Found / Current State
- `JOURNEY.md` and `DESIGN.md`: neither exists (plan confirms Discover entry).
- Inputs read: research brief (confirmed), plan, README ("Using it", "What gets saved, and where"), doctrine `journey` (`references/journey/journey.md`) and `usability` (`skills/usability/SKILL.md`).
- Not found: `references/journey/journey-stack.md` (the template the journey doctrine points to) is absent from plugin 4.2.0; I followed the template shape named in the doctrine's procedure H (Job, Journey, IA, Flows, Page specs) instead.
- `server.py` routes reviewed read-only to confirm what behaviour exists: `/api/inbox` (unfinished + done counts, dismissed list), `/api/sheet-state` (per-sheet save), `/api/dismiss`, `/api/library`, `/api/upload`, `/api/analyse`, `/api/progress`. No QR or phone endpoint exists.

## Gaps
1. **Phone connect is new.** No QR/phone-connect route exists. The brief puts it in scope as a screen; the flow is specified, but it needs small server support later (not this phase, not app code here).
2. **Mid-edit on two devices.** Saving is per-sheet JSON, last save wins, no device identity. The journey specifies a "last saved" stamp and a recommended banner, and flags the banner as needing a server-side device marker. Without it, the fallback is the stamp alone.
3. **Phone upload** may not work yet (brief item 5); the Scan screen on phone is specified regardless, with an honest "not available here yet" state.
4. **IA is not validated** by card sort or tree test (doctrine: sitemap is not IA). Marked as owed, with a 5-minute owner-only tree test proposed.
5. **Journey-map theater risk** flagged inside JOURNEY.md: owner, research basis, cadence named.

## Gate Status
- DESIGN.md: not present (not required; this phase precedes it). JOURNEY.md: produced by this phase. Prerequisites met (research doc confirmed, plan approved). No lock is overridden.

## DW Verification
| DW-ID | Done-When Item | Status | Evidence |
|-------|---------------|--------|----------|
| DW-1.1 | JOURNEY.md exists with Job, Journey, IA, Flows filled | COVERED | File presence + heading read-through (`## Job`, `## Journey`, `## IA`, `## Flows` each non-empty) |
| DW-1.2 | 4 named flows encode success, error, loading, empty | COVERED | Per-flow state table in JOURNEY.md for each of: scan-to-confirm loop, Library "show me the 10s", phone connect via QR, reopen a saved card; the plan's dirty case "PC unreachable" appears as an error state in all four |
| DW-1.3 | IA covers desktop and phone, each nav choice cites its usability law | COVERED | `## IA` nav-choice table with a Device column and a Law column; read-through confirms every row cites a law |

**All items COVERED:** YES (3 of 3 = 3 DW-IDs in the prompt).

## Design Decisions
- **JTBD school: Moesta Switch** (four forces), per plan. Job story separates functional, emotional, social.
- **Journey model:** a loop, not a funnel (McKinsey loyalty loop 2009 for the repeat inner loop; no AIDA). The inner loop is check, confirm, next; the outer payoff is the submit list.
- **IA structure: hub-and-spoke** (Rosenfeld/Morville) with Home as hub and exactly two spokes, Scan and Library. Organisation scheme is task-based. The measuring screen is a focused task screen below Scan and below Library, not a top-level section.
- **Desktop nav:** top bar with Home, Scan, Library (Jakob's law; Hick: three items). **Phone nav:** bottom tab bar, same three (Fitts: thumb zone; Jakob: iOS convention). On the phone's measuring screen the tab bar is replaced by the card strip and controls, with a back control at top-left (Hick, Fitts, Nielsen #3).
- **Carried Majors from the mock review that are architectural** are resolved here as flow rules: "Next scan" appears only at sheet level and never beside Confirm; leaving a sheet with unmeasured cards shows a count and a choice; Reset is a sheet-level secondary with undo. Card-level specs stay for Phase 2.
- Every error state uses plain words and berry (no red), per the brief; copy is left to Phase 5.

## Recommendation
BUILD
