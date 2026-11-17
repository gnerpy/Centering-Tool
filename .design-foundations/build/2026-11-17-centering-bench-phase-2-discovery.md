# Discovery + Design: Phase 2 - Screen specs, desktop and phone

## Artifacts Found / Current State

- `JOURNEY.md` has `## Job`, `## Journey`, `## IA`, `## Flows` (Phase 1, commit 4573362). `## Page specs` is a one-line placeholder that names the six screens.
- `DESIGN.md` is absent. That is expected: it is locked in Phase 3. This phase is spec-only and uses no colour, type or final copy.
- The wireframe mocks `mocks/measuring-desktop.html` and `mocks/measuring-phone.html` were approved as direction. The mock review lists 4 Majors and 8 Minors to resolve.
- The current app (`static/index.html`) is the behaviour reference. The measuring screen has more controls than the mock shows, and every one of them needs a spec and states:
  - Re-detect (in the header crumb)
  - Straighten: all eight guides rotate together, ±0.05° / ±0.5°, capped at ±15°
  - Flaw overlay toggle
  - e-Reader toggle (pairs T+R / L+B)
  - Export report image, Export CSV and Export JSON (per sheet)
  - Compare graders (modal)
  - Loupe nudge buttons («‹›»)
  - Image-quality callout, and flag chips such as "Rebuilt edge"
- Behaviour facts that shape the specs:
  - Any edit un-confirms a card (`changed()`).
  - Confirm is a toggle: pressing it again un-confirms.
  - Reset guides drops the hand-placed guides, sets the straighten angle to 0 and un-confirms. It has **no undo**.
  - Rotate 90° also throws away the guides and un-confirms.
  - Confirm does **not** auto-advance today. Phase 1 decided it should.
  - A drag starts only after 4 px of movement, so a click only aims the loupe.
  - The tuning note is readable only on hover (a `title` tooltip). That is a hover-only control, which the plan forbids.
  - The server binds 127.0.0.1 by default, so a phone cannot reach it until the server listens on the LAN.
  - Library Export CSV writes the whole Library, not the filtered list, on the PC.
  - Card statuses in the code: Cut off, Confirmed, Needs guides, Rebuilt edge, Measured.

## Gaps

1. The phone measuring screen has no reliable way to pick one of two guides that sit within a thumb-width. The cut edge and print frame on one side are about 2–3 mm apart, which is roughly 10–15 pt on a phone-sized card.
2. The phone layout gives the card only about 42% of the height (mock-review Minor 5).
3. Reset and Rotate destroy hand-placed guides and have no undo.
4. Double-tapping Confirm once auto-advance exists would confirm the next card unseen. **Found in discovery; not in the mock review.**
5. The measuring screen's secondary controls (straighten, overlays, exports, re-detect) have no place on the phone.
6. Phone connect has no phone-side screen. When the very first load fails, the browser shows its own error page, which the app can't own.
7. The cross-device "Saved" stamp and the "phone connected" notice need server work. Both are flagged NEW.

## Gate Status

- DESIGN.md: not present, as expected (Phase 3 locks it). Nothing in this phase sets a token value.
- JOURNEY.md: present, with Phase 1 sections. The specs build on its IA (N1–N15) and Flows 1–4.
- Prerequisites are met: Phase 1 is committed.

## DW Verification

| DW-ID | Done-When Item | Status | Evidence |
|-------|---------------|--------|----------|
| DW-2.1 | `## Page specs` complete for 6 screens × desktop + phone | COVERED | Artifact presence: 12 entries (6 screens, each with a Desktop and a Phone entry). Each entry has purpose, entry, content blocks in priority order, states (loading / success / error / empty), primary action and exit. A heading count and a field-by-field read-through will confirm it. |
| DW-2.2 | Every measuring-screen interactive element lists its 8 states; hover marked desktop-only; N/A with a reason | COVERED | The measuring-screen state matrix: one row per interactive element and 8 state columns. The hover column header says it is desktop-only. Every N/A cell gives its reason. A read-through will check each row has 8 filled cells. |
| DW-2.3 | Phone guide-picking and loupe offset specified, including two guides within a thumb | COVERED | A "Phone: picking, moving and magnifying a guide" subsection covers side regions, the thumb zone, sticky selection, the line switch, relative drag, the loupe placement order and clipping, and landscape. The two-guides case is named explicitly. |
| DW-2.4 | design-review-agent heuristic pass: no Critical; Majors resolved or accepted | COVERED | A pre-review heuristic self-pass (Nielsen 10 walk, recorded in the specs' review notes) fixes the issues before review. The formal design-review-agent pass runs at the orchestrator's REVIEW gate on the artifact. |
| DW-2.5 | Every phone control lists a touch target ≥44pt; each phone screen names exactly one primary action | COVERED | Every Phone entry has a controls table with a Target column (all ≥44pt) and a single "Primary action" line. Where state changes the primary, the spec states that only one primary is visible at a time. A read-through will confirm it. |

**DW count:** 5 in the prompt, 5 in the table.
**All items COVERED:** YES

## Design Decisions

Each decision cites its principle; the doctrine is journey, usability, surface, interaction and responsive.

1. **The phone splits guide picking into side, then line.** Eight targets millimetres apart cannot each be a 44pt target (Fitts's law, 1954; WCAG 2.5.8).
   - The card's diagonals divide the stage into four side regions, each hundreds of points wide, so the side is never ambiguous.
   - Within a side there are only two lines. Touches outside their shared thumb zone pick the nearer line.
   - Inside the zone, selection is sticky: the active line stays active. A 44pt line switch (⇄) in the dock swaps between cut edge and print frame.
   - This lowers a hard 8-way pick to an easy 4-way pick plus a binary toggle (Hick's law, 1952).
   - "Tap again to cycle" was **rejected**: a second tap must stay free to re-aim the loupe along the guide, as current behaviour does.
2. **The phone drag is relative.** Touch-down picks a guide and never moves it. After 8pt of movement, the guide moves by the finger's change in position along its axis; it never jumps to the finger.
   - The thumb can rest away from the line, so the line is never under the thumb.
   - This extends the existing 4 px drag threshold, the fix for "a click un-confirmed a card", to touch.
3. **Loupe placement order on the phone:** above the touch point first, then the side away from the dominant hand, then the hand's side. It is never below the touch point and never over the verdict.
   - The loupe is clamped inside the stage.
   - It magnifies the point on the active guide level with the touch, and it does not take touches.
4. **Phone card area is at least 55% of the usable height** (mock-review Minor 5; surface: the card stays dominant).
   - The verdict shows 2 lines at rest (ratio + worse-axis tag + grade; margin line). The 3rd and 4th lines (other companies, both axes) open with a tap on the verdict, or show at rest when the height allows.
   - The dock is a single row: step toggle, −, ⇄, +.
   - Rotate, Straighten, Reset, the toggles and the exports move to a More sheet.
   - Priority order is preserved for DW-4.5.
5. **Only the two arrows that apply are shown, and their positions never change.** "Decrease" (left/up) is always the left button. The glyphs change with the guide's axis. Fixed positions keep muscle memory (Fitts); the glyphs carry the direction (Norman mapping). This also resolves the review note that ↑↓ were shown for a vertical guide.
6. **Handedness:** the dock mirrors, and the choice is saved per device. The default puts the arrows under the right thumb (mock-review Minor 10; inclusive design).
7. **Reset and Rotate both get a 6 s undo toast, plus Ctrl+Z on desktop.** Undo restores guides, angle and the confirmed flag (Nielsen #3 and #5; interaction doctrine: undo for reversible destructive actions). Reset is moved away from Confirm and Rotate and made tertiary weight.
8. **Confirm double-tap guard.** Auto-advance waits 800 ms after Confirm so the result is seen (the peak in the peak-end rule). Confirm is then disabled with a stated reason until 400 ms after the next card renders. The strip and a toast keep the success visible for at least 2 s (interaction doctrine).
9. **Next scan is a sheet-level action** (N7, mock-review Major 1).
   - It appears only in the sheet-complete panel: on desktop at the top of the stage, on phone in a sheet over the dock that hides Confirm. It is never in the card rail or strip.
   - The button carries the next sheet's name and card count, so it can't read as "next card".
   - Leaving early goes through a Leave step that states how many cards are unmeasured. That step is also the only way to skip to the next sheet mid-way.
10. **Verdict status is explicit.** The verdict is Live until Confirm, then Confirmed with a time; an edit after Confirm returns it to Live with a "changed since confirmed" note. The sparkle plays only at Confirm, never when the live grade flips (mock-review Minor 8; Phase 4 edge case).
11. **Export CSV on phone:** offered in the Library's More sheet, and it says the file is written on the PC.
    - This reverses Phase 1's "hidden on phone". The server writes the file, so it works from the phone with no new server work, and the responsive doctrine forbids hiding working functionality on mobile.
    - Phone upload stays unavailable. It is shown and explained rather than hidden, because uploading from a phone means phone photos, which are out of scope.
    - Flow 2 gets a one-line consistency fix.
12. **The tuning note moves from a hover tooltip to a disclosure on Home**, so nothing is hover-only.
13. **Breakpoints are content-driven.** Starting figures are about 1100 px and 760 px, to be confirmed by resize testing at the mock. `pointer: coarse` turns on the phone pick rules and 44pt targets at any width (responsive doctrine: input adaptation).

**Existing tools:** none apply this phase. `palette.mjs` belongs to Phase 3 and `prototype` to the mock.

## Recommendation

BUILD

## Revision: review attempt 1 (FAIL), attempt 2 fixes

The review (`2026-11-17-centering-bench-phase-2-review.md`) failed DW-2.2 and DW-2.4 and rated DW-2.5 PARTIAL. What changed in this pass:

- **Decision 1 revised.** Selection is now sticky to the whole active side, not only to the thumb zone. A touch anywhere in an active side keeps its line; only ⇄, or touching another side, changes it. This removes the conflict between P2 and P6.
- **Decision 3 revised.** Loupe placement is now constrained by both the thumb (56pt clearance, never below it) and the guide (the loupe lies wholly on one side of the active line, at least 16pt away). Candidates start beside the magnified point.
- **New: landscape side column.** 320pt wide, with a header row (Back, count with Saved stamp, More). The dock is sized to 304pt.
- **New: first-use hint H1–H4.** Shown on first use, dismissed by Got it or the first drag, recalled from More.
- **4d rewritten.** 34 rows; every N/A states its reason. Rows added: More Close / scrim, the stage-error Retry / Back, Got it, How guides move, and the collapsed strip row.
- **Smaller fixes:** shared phone controls table and 8pt target spacing; one named primary per empty state; the Back label names its real destination (IA N14 updated to match); an Analysing tile state; a 600 ms toggle guard on Confirm; Flow 1 aligned on can't-be-scored guides.
- The resolution table is in JOURNEY.md under "Review attempt 1".

## Revision: review attempt 2 (FAIL), attempt 3 fixes

- **New Decision 14: the confirmed record stands until the user decides.**
  - An edit makes a confirmed card Changed, but its Library entry, filter grade and calibration row stand. A snapshot of the confirmed state is saved with the sheet.
  - Leaving a Changed card by any route that can be paused, from any entry (Library included), asks: Re-confirm, Undo changes, or Stay.
  - Withdraw confirmation is the only way a card leaves the Library.
  - Applied to Flow 4, 4.0, 4d (two new rows) and the Library tile.
- **DW-2.5 fixes:** a target row for the other-companies line; width × height on every phone row; Scan's empty door hidden, not disabled.
- **Minors:** phone connect auto-return limited to the takeover and Try again; "Next scan…" hidden on a Library entry; "Go back" defined; 16pt gap above Confirm; status in text on the phone (header, plus the strip sheet as legend); More sheet grouped and scrollable; desktop hit band 24 px; offline-edit risk accepted with a rationale; content lists labelled with layout vs priority.

## Revision: review attempt 3 (FAIL), attempt 4 (user-approved; scoped to the 4 Majors)

- **User decisions, 2026-11-17:** Decision 14 (confirmed record stands) is approved as a deliberate exception to the frozen-behaviour constraint. The Confirmed button is not a toggle; Withdraw confirmation lives only in More / the sheet menu.
- **Library phone, filtered-empty:** the chip row is hidden and Show all is the one primary.
- **Strip sheet:** 4d rows for its card rows and Close / scrim; controls rows for them; a shared bottom-sheet Close / scrim row in Conventions.
- **Phone connect:** Back (≥44 × 44pt) whenever opened from somewhere; it works offline and keeps held edits; the takeover has no Back.
