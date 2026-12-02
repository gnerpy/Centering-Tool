# Design plan — Centering Bench redesign

- **Seed:** `.design-foundations/research/2026-11-17-centering-bench.md` (confirmed)
- **Track:** Full — a redesign across 6 screens × desktop + phone × light + dark, with a new identity from nothing
- **Entry stage:** Discover (neither `DESIGN.md` nor `JOURNEY.md` exists)
- **Status:** complete
- **Completed:** 2026-11-17 20:01
- **Started:** 2026-11-17 12:55
- **Current Phase:** done
- **Date:** 2026-11-17

## Context

**Problem:** Redesign the Centering Bench so every card answers one question at a glance — *will this 10 at PSA on centering, and by how much?* — in a soft & sweet, girly-pop look, on desktop and phone, in light and dark, while the measuring screen stays precise enough to place guides to 0.02 mm.

**Success criteria:**
- Every text and control pair passes WCAG AA in light and dark; the guides read on yellow, silver and dark card borders.
- The verdict and its margin read at a glance; a miss is calm, with no red.
- A thumb reliably picks one of 8 close guides on a phone-sized card, and the loupe is never under the thumb.
- Every screen works on desktop and phone, light and dark.
- Fonts and colours are locked in `DESIGN.md` before any screen is styled.

## Constraints

- **Platform:** a web app served locally from the user's Windows PC (Flask + one HTML file). The phone opens it over home Wi-Fi via a QR code. Phone screens must carry over to a later iOS app: safe areas, ≥44pt touch targets, no hover-only controls.
- **Behaviour is frozen:** detection, deskew, quarter-turn rotation, per-sheet saving and restore, learning from confirmations, Library filter/sort/CSV, desktop arrow-key nudges (0.02 mm, Shift 0.2 mm). This plan redesigns look, layout and wording only.
- **Verdict rules:** front only. PSA first, hard line at 55/45 judged on the unrounded worse axis, no "borderline" state. The margin line is always measured against the 10 line. BGS, CGC, SGC and TAG sit on one line underneath; their thresholds are unverified and must be labelled approximate until checked (research doc, open item 7).
- **Banned red band:** no colour token in `DESIGN.md` with OKLCH hue 15°–40° **and** chroma above 0.12. That band is red (pure #FF0000 is hue 29°, chroma 0.26). Rose gold and blush sit in or near those hues at low chroma (about 0.04–0.10) and are allowed; berry sits at hue 340°–5°.
- **Out of scope:** backs and any "back checked" toggle; grade reconciliation; the share image; a batch screen; phone photos; accounts and hosting.
- **Taste signals (dealer pins, verbatim from the research doc):**
  - Rose gold is welcome.
  - Not "guy coded": no matte black tool aesthetic, no industrial or engineered styling in the shell.
  - Numbers read steadily: tabular figures, no jumping widths.
  - Plain-spoken labels. The current Bench's voice ("Confirm card", "Next scan →") is fine.
- **Settled visual decisions (user law, not re-opened by the DNA step):**
  - "Soft & sweet": blush and cream (light), deep plum (dark); rounded bubbly shapes; a playful rounded heading face; softness from roundness and gentle shadow, not gloss or chrome. Not Y2K glossy, not Barbie hot pink.
  - Bubbly shell (Home, Scan, unfinished list, Library, phone connect) around a crisp core (card, guides, numbers).
  - Rose gold is reserved for two moments: the guide being moved, and a PSA 10 verdict. Everyday accents are blush and berry.
  - Guides: white line with a thin deep-berry outline; solid = cut edge, dashed = print frame; the active guide turns rose gold and keeps its outline.
  - A PSA 10 gets rose gold and a brief sparkle on the verdict only. A miss is set in berry, with no sparkle. No red anywhere, including errors.
  - Light and dark both designed now; the look stays the same when others use the app later.
  - The designer picks exact fonts and colour values.

## Chosen Approach

Discover first, because the redesign changes navigation and adds a phone: JOURNEY.md fixes the flows and every screen's spec on both devices before anything is styled. Then one DNA phase locks DESIGN.md with the pinned rose hue, both modes and the guide colours contrast-checked. Then components and words run in parallel off the locked DNA and the page specs. A mock (`/design-for-ai:mock`) follows this plan.

## Rejected Approaches

- **Skip Discover and restyle the current screens.** Rejected: phone screens, the phone connect flow and the new verdict hierarchy don't exist yet; styling first would bake in desktop-only layouts.
- **A separate data-viz phase.** Rejected (YAGNI): there are no charts. The verdict readout's encoding is handled inside Phase 4 with `data-viz` as doctrine.
- **Splitting fonts and colour from DNA into their own phase.** Rejected: DESIGN.md can't be locked without its token block, so they lock together.

## Phases

### Phase 1: Journey, screen map and flows
**Stage:** Discover
**Model:** sonnet
**Doctrine:** `journey`, `usability`
**Gate:** Standard

**Goal:** Map how the user moves through the Bench on PC and phone, so every screen has a reason and an entry point.

**Scope:**
- IN: Job story (one JTBD school: Moesta Switch), journey phases (scan → check → confirm → next → submit list), IA and navigation model for desktop and phone, flows: scan-to-confirm loop, Library "show me the 10s", phone connect via QR, reopen a saved card.
- OUT: visual design, wording beyond labels-as-architecture.

**Constraints:** Navigation stays two top-level sections (Scan, Library) plus Home — Hick's law (Hick–Hyman 1952). Phone navigation lives in the thumb zone (Fitts 1954).
**Edge cases:** phone opens a sheet that is mid-edit on the PC; the PC server is unreachable from the phone; a sheet with a card that can't be scored; an empty Library; no unfinished scans.

**Produces:** `JOURNEY.md` → `## Job`, `## Journey`, `## IA`, `## Flows`
**Depends on:** research doc | **Unlocks:** Phase 2

**Done when:**
- [ ] DW-1.1: `JOURNEY.md` exists with `## Job`, `## Journey`, `## IA` and `## Flows` filled.
- [ ] DW-1.2: each of the 4 named flows encodes success, error, loading and empty states.
- [ ] DW-1.3: the IA covers desktop and phone, with each navigation choice citing its usability law.

### Phase 2: Screen specs, desktop and phone
**Stage:** Discover
**Model:** fable
**Doctrine:** `journey`, `usability`, `surface`, `interaction`, `responsive`
**Gate:** Full

**Goal:** Specify every screen on both devices — purpose, entry, content blocks in priority order, states, primary action, exit.

**Scope:**
- IN: Home, Scan, unfinished-scans list, measuring screen, Library, phone connect — each on desktop and phone. The measuring screen's phone interaction: picking one of 8 guides by thumb, drag and arrow-pad nudge (fine and coarse steps), loupe attached to the touch point but offset clear of the thumb. Verdict block hierarchy: ratio + grade, margin line, other-companies line, both axes.
- OUT: colour, type, final copy.

**Constraints:** ≥44pt targets on phone even though guides sit millimetres apart; no hover-only control; one primary action per phone screen (surfaces: phone style). The card stays the visual dominant on the measuring screen.
**Edge cases:** two guides within a thumb-width; card near the screen edge where an offset loupe would clip; landscape phone; a sheet still analysing; a card that can't be scored.

**Carried from the mock review** (`.design-foundations/build/2026-11-17-centering-bench-mock-review.md`, wireframe approved 2026-11-17) — the specs must resolve these Majors:
- "Next scan →" must not read as "next card" or sit beside Confirm; leaving a sheet with unmeasured cards needs a clear distinction.
- The phone card strip must show all cards on the sheet (or a count and a scroll cue) with each card's status, including "Can't be scored".
- Reset must not sit at the same weight next to Rotate or Confirm, and needs undo or a confirmation.
- Small labels on the phone strip must meet 4.5:1 (resolved for real in Phase 3 tokens).
Minors to weigh: phone card area only ~42% of height; phone headline doesn't name the worse axis; "0.3 mm to spare" should say "before the 10 line" or similar; the verdict is provisional until Confirm; empty gap above Confirm on desktop; nudge pad suits only a right thumb.

**Produces:** `JOURNEY.md` → `## Page specs` (6 screens × 2 devices)
**Depends on:** Phase 1 | **Unlocks:** Phase 3

**Done when:**
- [ ] DW-2.1: `JOURNEY.md` `## Page specs` has a complete entry for all 6 screens on desktop and phone.
- [ ] DW-2.2: every interactive element on the measuring screen lists its 8 states (default, hover, focus, active, disabled, loading, error, success), with hover marked desktop-only and any state that can't occur marked N/A with a stated reason.
- [ ] DW-2.3: the phone guide-picking and loupe-offset behaviour is specified, including the two-guides-within-a-thumb case.
- [ ] DW-2.4: design-review-agent heuristic pass on the specs returns no Critical findings; Major findings resolved or explicitly accepted with a rationale.
- [ ] DW-2.5: every phone page-spec control lists a touch target ≥44pt, and each phone screen names exactly one primary action.

### Phase 3: Visual identity, fonts and colours
**Stage:** Design
**Model:** fable
**Doctrine:** `design-dna`, `archetypes`, `foundations`, `fonts`, `color`, `ai-tells`, `surface`
**Gate:** Full

**Goal:** Turn "soft & sweet, rose gold" into a locked DESIGN.md with type, both colour modes, shape, depth and motion budget.

**Scope:**
- IN: dealer run with pins (hue in the rose/pink band; chroma muted), five candidates → critique → converge; display and body fonts; tabular numerals; `palette.mjs` light and dark tokens; berry, blush, plum and a reserved rose-gold token; guide colours; radius, shadow, spacing; motion budget including the PSA 10 sparkle.
- OUT: components, copy.

**Constraints:** all settled visual decisions above are pins, not re-chosen. Register: calm structure, expressive at the PSA 10 moment and Home. No red: the error family is berry (OKLCH hue 340°–5°).
**Edge cases:** `palette.mjs` exits 2 on a missed contrast pair (read stdout anyway); rose gold too low-contrast to use as text on cream; berry outline lost on plum; guides on yellow, silver and black borders; tells at risk for this DNA: identical rounded cards everywhere, bounce/elastic easing, gradient text for the rose-gold sheen, Inter/system-ui as the body font.

**Produces:** `DESIGN.md` (locked: token block light + dark, type scale, guide tokens, motion budget)
**Depends on:** Phase 2 | **Unlocks:** Phases 4, 5

**Done when:**
- [ ] DW-3.1: `DESIGN.md` locked — token block present and user-confirmed.
- [ ] DW-3.2: all text/background pairs pass WCAG AA (≥4.5:1 body, ≥3:1 large), light and dark, verified via `palette.mjs`.
- [ ] DW-3.3: guide line + outline and the active rose-gold guide pass AA non-text (≥3:1) against three named card-border samples, both modes: a yellow border, a silver border, and a dark border (the Mega Rayquaza ex, `uploads/img20261113_17453839.png`), each sampled from the user's own scans and recorded in `DESIGN.md`.
- [ ] DW-3.4: all semantic aliases resolved (`--background`, `--surface`, `--text`, `--accent-solid`); type scale `--text-xs`…`--text-4xl` present; `--error-*`, `--success-*`, `--warning-*`, `--info-*` defined at ramp levels 3/9/11; no colour token in `DESIGN.md` falls in the banned red band (see Constraints), with `--warning-*` checked explicitly since amber warnings drift toward it.
- [ ] DW-3.5: `## Never` lists the ai-tells at risk for this DNA.

### Phase 4: Components and motion
**Stage:** Design
**Model:** fable
**Doctrine:** `design-systems`, `interaction`, `motion`, `data-viz`
**Gate:** Full

**Goal:** Build the parts every screen is assembled from, on top of the locked tokens.

**Scope:**
- IN: alias and component token tiers; atoms→organisms for pill buttons, nav, sheet tiles, Library card tile, verdict block (ratio + grade, margin line, other-companies line), guide states (all 8: default, hover, focus, active/dragging, disabled while a sheet loads, loading, error and success marked N/A or defined), loupe, phone arrow pad, QR panel, banners. The PSA 10 sparkle and all transitions.
- OUT: new global tokens. If one is needed, go back to Phase 3, re-run `palette.mjs` and re-lock `DESIGN.md`.

**Constraints:** the verdict's most important signal is most prominent (Few 2006; Knaflic 2015); numbers use tabular figures and never animate while being adjusted; motion animates only transform and opacity, 100/300/500 ms; `prefers-reduced-motion` replaces the sparkle with a static state.
**Edge cases:** a verdict that flips 10↔9 while nudging must not flicker the celebration; a long sheet name in a tile; 0 and 4-digit counts; the other-companies line sized for variable-length wording (Phase 5 writes it in parallel, including "approximate" labels).

**Produces:** component specs + alias/component token tiers in `DESIGN.md`
**Depends on:** Phase 3, Phase 2 page specs | **Unlocks:** mock

**Done when:**
- [ ] DW-4.1: alias and component tiers resolve to global tokens only; no hard-coded hex.
- [ ] DW-4.2: every interactive component specifies all 8 states (default, hover, focus, active, disabled, loading, error, success), marking any that can't occur as N/A with a stated reason.
- [ ] DW-4.6: the keyboard-focus ring is ≥2px and passes AA non-text (≥3:1) against its adjacent colour, light and dark.
- [ ] DW-4.3: reduced-motion behaviour is specified for every animated component.
- [ ] DW-4.4: design-review-agent heuristic pass returns no Critical findings; Major findings resolved or explicitly accepted with a rationale.
- [ ] DW-4.5: the verdict block's visual priority matches the Phase 2 spec order (ratio + grade, then margin line, then other companies).

### Phase 5: Words
**Stage:** Design
**Model:** sonnet
**Doctrine:** `content-design`, `deceptive-patterns`
**Gate:** Standard

**Goal:** Write the words for every screen in the Bench's plain voice, with tone that shifts for a 10, a miss and an error.

**Scope:**
- IN: voice attributes (3–5) and tone map; verdict, margin and other-companies wording; "approximate" labelling for unverified companies; empty states; errors in Yifrah's what/why/fix form; phone connect; button labels.
- OUT: visual styling.

**Constraints:** a miss is never shamed (no confirmshaming); the verdict never implies a whole-card grade ("Centering" label); errors carry no alarm words.
**Edge cases:** server unreachable from the phone; card not detected; scan won't load; Library empty; everything confirmed.

**Produces:** microcopy added to `JOURNEY.md` `## Page specs`
**Depends on:** Phase 3, Phase 2 page specs | **Unlocks:** mock

**Done when:**
- [ ] DW-5.1: every page-spec entry carries its final labels, empty, error and success copy.
- [ ] DW-5.2: every error message states what happened, why, and how to fix it.
- [ ] DW-5.3: design-review-agent heuristic pass returns no Critical findings, with a deceptive-patterns scan of the miss and error copy; Major findings resolved or explicitly accepted with a rationale.

## Gate order

`JOURNEY.md` `## Page specs` (Phase 2) exists before any Design phase. `DESIGN.md` is locked (Phase 3) before components (Phase 4), words (Phase 5) or any styled mock.

DAG: 1 → 2 → 3 → {4, 5}

## Verification plan

| DW | Check | Level |
|---|---|---|
| DW-1.1–1.3 | Artifact presence in `JOURNEY.md`; flows show 4 states each; IA cites laws | Artifact |
| DW-2.1–2.3 | 12 page-spec entries present; 8-state list per measuring-screen control; thumb-pick spec covers the tight-guide case | Artifact |
| DW-2.4, 4.4, 5.3 | design-review-agent: no Critical; Major resolved or accepted. These phases produce markdown only, so only Assessment A (cross-pillar critique) applies; Assessment B (`detect.mjs`) needs `.html` and runs at the mock | Heuristic |
| DW-3.1 | `DESIGN.md` token block present + user said "lock it" | Artifact |
| DW-3.2 | `palette.mjs` contrast report, both schemes | Contrast |
| DW-4.6 | Computed ratio of the focus ring against its adjacent colours, both modes | Contrast |
| DW-3.3 | Computed ratio of guide colours against sampled card-border colours, both modes | Contrast |
| DW-3.4, 4.1 | Token coverage: aliases resolved, type scale present, no hex outside the token block | Token |
| DW-2.5, 3.5, 4.2, 4.3, 4.5, 5.1, 5.2 | Section presence and per-item read-through | Artifact |

**Dirty cases:**
- Phase 1: a flow missing its "PC unreachable" error state → DW-1.2 fails.
- Phase 2: a Design phase starts with `## Page specs` incomplete → gate violation, stop.
- Phase 3: a rose-gold text pair below 4.5:1 → token rejected, rose gold restricted to large text or non-text.
- Phase 3: any colour token in `DESIGN.md` with OKLCH hue 15°–40° and chroma > 0.12 (often a warning amber) → DW-3.4 fails.
- Phase 4: the sparkle runs with reduced motion on → DW-4.3 fails.
- Phase 5: an error reading "Something went wrong" → DW-5.2 fails.

## Assumptions

- The phone and PC share a home network, and the browser on the phone can reach the PC's port.
- `palette.mjs` and `dealer.mjs` from the design-for-ai plugin are available to the build agents.
- The current Bench screens remain the functional reference for behaviour.
- Fable is currently out of usage credits. If that is still true at build time, Phases 2, 3 and 4 run on **opus** as an explicit override (the model ladder allows it when fable is unavailable).

## Decision Log

- 2026-11-17: Full track; entry at Discover (no DESIGN.md or JOURNEY.md).
- 2026-11-17: 5 phases approved by the user; no standalone data-viz phase.
- 2026-11-17: Plan review (opus, fable unavailable): heuristic DWs gained the Major-findings clause; "no red" made checkable as an OKLCH band; DW-4.2 reworded to design vocabulary; Phase 4 raised to Gate Full and fable; DW-2.5 and DW-4.5 added; `surface` added to Phase 3. Re-check: DW-4.6 split out as a contrast check; guide states listed in full with N/A allowed; Phase 4 may not re-run `palette.mjs` without re-locking; red-band scope unified.
- 2026-11-17: Wireframe mock of the measuring screen (desktop + phone) reviewed PASS with 4 Majors; user approved the direction; Majors carried into Phase 2.
- 2026-11-17: Taste signals and the research doc's settled visual decisions are carried as pins; the dealer deals only what is unpinned.

## Execution log

### Phase 1: Journey, screen map and flows (Gate: Standard)
- [x] BUILD: Discovery + design + production complete
- [x] REVIEW: PASS on attempt 2 (attempt 1 failed DW-1.3: three navigation choices lacked a cited law; fixed as N13–N15)
- [x] Committed
Commit: 4573362
Summary: JOURNEY.md now holds the job story, journey phases, a 15-choice IA for desktop (top bar) and phone (bottom tab bar, hidden on the measuring screen), and four flows with all states; "Next scan" is sheet-level and never beside Confirm, leaving a sheet with unmeasured cards asks first, and the phone strip shows all cards or a count with a scroll cue. Carried to Phase 2: Reset weight and undo, nudge-pad handedness, the phone-side connect screen (arrived-on-Home and can't-reach-PC states), the cross-device "Saved" stamp (device marker needs server work), and that phone upload and Export CSV are desktop-only.

### Phase 2: Screen specs, desktop and phone (Gate: Full)
- [x] BUILD: Discovery + design + production complete (4 attempts; the 4th approved by the user past the 3-attempt cap)
- [x] REVIEW: FAIL x4 with Majors narrowing each time (13 → 1). Final remaining Major accepted per the user's rule ("accept what's left and move on"): the sheet-complete banner lifecycle. **Must-fix in Phase 4:** sheet-complete shows once, on the Confirm that completes the sheet, only when entered from Scan; never on Library entry or after Stay; if a card then becomes Changed, Re-confirm is the one primary.
- [x] Committed
Commit: be8d471
Summary: JOURNEY.md `## Page specs` now specifies all 6 screens on desktop and phone with one primary each, a 38-row 8-state matrix for the measuring screen, the phone pick model and loupe placement rules, landscape, a first-use hint, and ≥44pt targets; user-approved exceptions: confirmed cards edited become "Changed" and stay in the Library until re-confirmed, undone or withdrawn, and Confirm is not a toggle (withdraw lives in More). A NEW app-work list (16 items, incl. phone access on the home network, undo, auto-advance with a double-tap guard, device marker on saves) is at the end of the specs. Open Minors from review 4: Re-detect undo, 8pt gaps on small segments, header height 44 vs 52pt, toast over the strip.

### Phase 3: Visual identity, fonts and colours (Gate: Full)
- [x] BUILD: Discovery + design + production complete; five candidates dealt (pins: pink hue band, muted chroma), user chose and locked #2 "Vanity Compact"
- [x] REVIEW: PASS on attempt 2 (attempt 1 failed DW-3.3: active-guide dead zone on mid-grey; fixed with rose-gold-6 core + berry-ink outline)
- [x] Committed
Commit: 73882b1
Summary: DESIGN.md is locked as "Vanity Compact": blush/cream light and deep plum dark, berry everyday accent and miss/error, rose gold reserved for the active guide and the PSA 10 pill (plum text on rose gold, never rose-gold text), Fredoka display over Figtree body with tabular figures for every live number, guide tokens verified on the user's yellow, silver and dark borders, motion budget with a once-only PSA 10 sparkle and a reduced-motion star. Carried to Phase 4 (DESIGN.md Open questions): a non-colour cue for the active guide (white vs rose gold is only 1.52:1), status mapping for Confirmed / Changed / Needs guides / Can't be scored, self-hosting the fonts in static/fonts/, the Home bleed crop source, the sparkle settle rule, and --error-9 only on surfaces (3.01:1 on background). Plus the Phase 2 must-fix: the sheet-complete banner lifecycle.

### Phase 4: Components and motion (Gate: Full)
- [x] BUILD: Discovery + design + production complete
- [x] REVIEW: PASS (first attempt); one Major accepted with rationale (phone verdict ~69pt vs 60pt budget)
- [x] Committed
Commit: ff7f489
Summary: DESIGN.md now carries the alias and component token tiers and 16 component specs with all 8 states, a 2px berry focus ring (≥5.13:1), shape-first card statuses, a rose-gold end handle as the active guide's non-colour cue, a motion catalogue (transform/opacity only, reduced-motion for each) and the sparkle settle rule; the sheet-complete banner fires once on the completing Confirm from Scan. mocks/components.html renders every component in light and dark. App work listed: self-host Fredoka and Figtree in static/fonts/, Home bleed via /api/card.jpg with a disk cache. Polish Minors open: missing-scan tile overflow, New chip width, Retry alignment, tight focus rings on two rows, sparkle glints over digits.

### Phase 5: Words (Gate: Standard)
- [x] BUILD: Discovery + design + production complete (3 attempts, then a user-approved text-only fix to DESIGN.md example strings)
- [x] REVIEW: FAIL x3 with findings narrowing (1 Critical → 5 Majors → 1 Major); the last Major (DESIGN.md example strings without "on centering") fixed after user approval and verified by grep and diff
- [x] Committed
Commit: b700be9
Summary: JOURNEY.md carries the voice (plain, exact, calm, warm lightly), a tone map, and final copy for all six screens on both devices; every grade says "on centering" or sits under a Centering label; 24 errors give what, why and fix; other companies are footnoted approximate and SGC reads n/a until NEW #17.

## Verification (whole design)
- Contrast: phase-3 tokens script exit 0 — 86 text/non-text pairs, 64 guide rows, 4 analytic floors, 18,320 border-block checks, 51 red-band checks (light + dark).
- Token coverage: phase-4 components script exit 0 on fresh Chrome DOM dumps — 180 tier tokens resolve to globals, 186 component pairs, 26 focus-ring grounds, no hex outside the token block.
- Render: mocks/dna-preview.html and mocks/components.html render in light and dark (screenshots committed); mocks/measuring-*.html are the greyscale wireframes from the mock checkpoint.
- Heuristic: no unresolved Critical. Majors accepted with rationale: sheet-complete lifecycle (resolved in Phase 4), phone verdict ~69pt vs 60pt budget.
- Artifact presence: DESIGN.md locked; JOURNEY.md page specs with copy; mocks present.
