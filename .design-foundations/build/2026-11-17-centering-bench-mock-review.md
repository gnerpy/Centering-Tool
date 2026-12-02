# Design Review: Mock checkpoint - Measuring screen (desktop + phone)

## Rendered Evidence (Step 0)
- Screenshots:
  - `C:\Users\gavin\Pictures\Cards\centering-bench\mocks\measuring-desktop.png` (1440 wide)
  - `C:\Users\gavin\Pictures\Cards\centering-bench\mocks\measuring-phone.png` (390x844 device frame, rendered 1:1 inside a 520-wide capture)
- Surface: Measuring screen, desktop and phone portrait. Fidelity: **wireframe**. Both files declare greyscale defaults because there is no DESIGN.md and no JOURNEY.md at the project root (confirmed: neither file exists there). DW-MOCK.2 is therefore judged on its wireframe branch ("wireframe structure is sound"). Contrast values are still measured and reported as carry-forward findings for the styled pass.
- Pixels were critiqued directly from both PNGs. HTML source was read for exact token values and SVG scaling.

## Assessment B: Deterministic Detector
- Command: `node C:\Users\gavin\.claude\plugins\cache\rtd\design-for-ai\4.2.0\scripts\detect.mjs <desktop.html> <phone.html> > <session scratchpad>\detect.json`. The output went to the scratchpad instead of the review dir because the dispatch said not to write project files other than this report.
- Exit: **0 (ran)**
- Findings: **2**. `nested-cards` (high, desktop line 226) and `em-dash-overuse` (medium, desktop).
- Opened only after Assessment A findings were frozen: **YES**

## Triage
- Baseline (always on): visual (design-dna + checklists + ai-tells CHECKER) and usability (Nielsen 10, UX laws, WCAG).
- Dispatched:
  - `content-design`: real microcopy is on the surface ("0.3 mm to spare", "Next scan", "Can't be scored", "approximate", "worse axis").
  - `journey` (light touch): the screen sits inside a sequence (Card 3 of 9, Next scan, Confirm card), so the route-through-time controls are reviewed.
- Not applicable:
  - `data-viz`: the verdict is numeric readouts, not charts.
  - `behavioral` / `deceptive-patterns`: there are no persuasion or conversion mechanics.
- Deferred: none.

## Cross-Pillar Findings (ONE ranked report)

| # | Severity | Pillar | Problem (in the rendered pixels) | Principle | Fix |
|---|----------|--------|----------------------------------|-----------|-----|
| 1 | Major | usability + content-design | **"Next scan →" is easy to confuse with "next card" and sits too close to other actions.** On phone it sits inside the card-number strip, right after thumbnail 5 and directly above Confirm card. On desktop it closes the card rail, which reads like "go to the next card in this list". The user is on Card 3 of 9, so "scan" vs "card" is ambiguous. Leaving the sheet by mistake abandons 6 unmeasured cards. | Nielsen #2 (match the user's words) and #4 (consistency); content-design: a label names the outcome; Gestalt proximity (an action grouped with card navigation reads as card navigation) | Rename it to say what happens (e.g. "New sheet" / "Scan another sheet"). Move it out of the card strip and rail into the header or overflow. Confirm before leaving if any cards are not checked. |
| 2 | Major | usability | **Phone card strip shows only cards 1–5 of 9.** `overflow: hidden` gives no scroll cue and no "+4" count. Per-card status (confirmed, Not checked, Can't be scored) is gone, though desktop shows it. Card 9's "Can't be scored" state can't be seen on phone. | Nielsen #1 (visibility of system status) and #6 (recognition over recall); Zeigarnik (unfinished items should stay visible) | Make the strip scroll with an edge fade or "+4" chip. Add a status glyph on each thumbnail (check / dot / warning). |
| 3 | Major | usability | **Reset (wipes manual guide work) has the same weight as, and sits right next to, Rotate 90°.** On desktop the pair is directly under Confirm card. On phone it is in the busiest thumb zone, next to the Fine/Coarse switch and the nudge pad. No undo is shown. One mis-tap can throw away up to 8 guides placed at 0.02 mm precision. | Nielsen #5 (error prevention) and #3 (user control and freedom); Fitts's law (a destructive target next to frequent targets) | Make Reset quieter (text style), move it away from the nudge cluster, and add undo (toast or Ctrl+Z) or a confirm step. |
| 4 | Major (carry forward to styled pass) | visual / a11y | **Phone strip card numbers fail text contrast.** They render at 10px (`0.625rem`) in `#616161` on the `#d6d6d6` placeholder: **4.27:1, below the 4.5:1 minimum for small text.** They also show default link underlines (visible in the PNG), which add noise to a 30px thumbnail. | WCAG 1.4.3 contrast (minimum); Ch 3: minimum legible size on screen | Use `#212121` text (about 12:1 on `#d6d6d6`) at 12px or larger, and remove the underline. Re-verify once DESIGN.md tokens exist. |
| 5 | Minor | usability / visual | **Phone stage takes about 42% of device height.** It runs about 357px of 844. The card renders at about 235x322 CSS px, because the verdict block (about 100px) and dock (about 260px) squeeze it. The task is precise visual alignment, and the content being aligned should dominate. The loupe and nudge pad partly make up for it. | Ch 7 hierarchy (dominance goes to the primary content); Fitts's law (target size for drag-to-place) | Shrink the verdict to one line (ratio + grade + spare). Fold Rotate/Reset into an overflow so the dock gives the card about 55% or more of the height. |
| 6 | Minor | visual | **SVG annotation text shrinks to about 9px on desktop.** The viewBox scale is about 0.73, so "cut edge (solid)", "print frame (dashed)" and "◀ ACTIVE · left print frame" are hard to read in the PNG. The solid/dashed legend is what makes the 8 guides readable. The panel readout repeats the active-guide label, which lowers the impact. | Ch 3: minimum legible size; the medium (screen pixels) controls the effective size | Put the legend and active label in HTML outside the SVG, or counter-scale the font size. |
| 7 | Minor | usability | **Phone drops the "← worse axis" note.** The headline 51.9 / 48.1 equals T/B, but nothing says which axis it is. Desktop marks it. | Nielsen #4 (consistency across platforms) and #6 (recognition over recall) | Bold the worse axis on the L/R · T/B line, or add a "T/B" prefix to the headline. |
| 8 | Minor | content-design | **"0.3 mm to spare" doesn't say what it is spare against** (the PSA 10 limit? on which axis?). Card statuses mix "PSA 10 · confirmed" with "Measuring…" while the verdict panel already asserts PSA 10, with no sign the verdict is live or provisional. | Content-design: be specific about the reference point; Nielsen #1 (system status) | "0.3 mm inside the PSA 10 limit (T/B)". Add a "live" or "provisional until confirmed" cue on the verdict. |
| 9 | Minor | visual (composition) | **Desktop right panel has about 330px of empty space** between the active-guide readout and the action stack, which separates the verdict from Confirm card. | Gestalt proximity; Ch 6 composition (unused space should be intentional) | Pin the action stack under the verdict, or fill the space with per-guide distances (the 8 guide offsets). |
| 10 | Minor | usability (inclusive) | **Phone nudge pad is right-thumb only.** Left-handed users reach across the Confirm card area. | Inclusive design (WCAG POUR, operable); Fitts's law | Add a handedness setting that mirrors the dock. |
| 11 | Minor (register-justified) | detector + visual | Detector `nested-cards` (high): evidence "`<span class="grade">` is a card inside a card ancestor" (desktop line 226). In the pixels this is a **PSA 10 grade pill/stamp inline with the ratio**, not a nested container. It encodes the outcome as a badge, much like a grading label, so the rule's concern (container-in-container hierarchy collapse) does not apply. | ai-tells.md (nested cards); register justification: a status badge, not a card | No change needed. When styling, keep it visibly a stamp or badge (no padding/shadow that reads as a panel). |
| 12 | Minor (mostly register-justified) | detector + content-design | Detector `em-dash-overuse` (medium): evidence "6 em-dashes in body copy". Most are in the wireframe gate flag and placeholder tags, which are annotation, not product copy. One is product copy: "TAG 10 — approximate". | ai-tells.md (em-dash overuse); content-design: plain punctuation | In product copy use "TAG 10 (approximate)". Leave the annotations alone, since they will be removed. |

## Requirement Fulfillment

### DW-MOCK.1
PREMISE:  "the mock renders a viewable surface for the named page(s)."
EVIDENCE: Both PNGs show a complete, readable Measuring screen. Desktop has a 3-column layout: card rail, a stage with card + 4 solid cut-edge guides + 4 dashed print-frame guides + active guide + offset loupe, and a verdict/actions panel. Phone (390x844) has a header, verdict, stage with thumb-occlusion indicator and offset loupe, and a thumb-zone dock with Fine/Coarse, D-pad, card strip and Confirm. Both .html files are self-contained and load with no external dependencies.
VERDICT:  PASS

### DW-MOCK.2
PREMISE:  "text/interactive contrast and applied tokens hold on the rendered pixels (styled), or wireframe structure is sound (wireframe)."
EVIDENCE: Wireframe mode applies (declared in both files; no DESIGN.md exists). The structure holds up:
- One primary action per screen (dark `#424242` Confirm card, white text 10.1:1) with secondary actions below it.
- Clear dominance: the 36px/28px bold ratio sits above the axes, which sit above the other companies' grades.
- Distinct regions with semantic landmarks (`main`, `aside` with labels, `nav`).
- Guide types encoded redundantly by stroke style (solid vs dashed), with white halos so they stay readable over any card art.
- The active guide is shown by weight + label + panel readout.
- The loupe sits away from the pointer or thumb so it is never covered.
- 44px touch minimum on phone controls.

Sampled core text contrast: `#212121` on white is 16.1:1; `#616161` on white / `#f5f5f5` / `#ebebeb` is 6.2 / 5.7 / 5.2:1. The structural defects found (findings 1–3) are Major, not experience-breaking, and fixable within the layout. The one contrast miss (finding 4, 4.27:1) is in greyscale placeholder styling, which the styled pass replaces.
VERDICT:  PASS

**All requirements met:** YES

## Notes (non-blocking)
- **Distinctiveness (ai-tells.md CHECKER):** the type and color criteria are N/A here because the mock is a deliberate greyscale wireframe (checklists.md Ch 2: "keep wireframes deliberately rough"). The layout criteria pass. Several choices are specific to this domain and would not come from a generic template:
  - solid vs dashed guide encoding with halos
  - a loupe offset from the pointer with a leader line
  - an explicit thumb-occlusion zone
  - a "worse axis" headline ratio
  - an "mm to spare" margin readout
  - a D-pad thumb dock with fine/coarse step

  The surface's aesthetic direction is still unnamed because no DESIGN.md exists. **The CHECKER must be re-run on the styled mock**, where the no-aesthetic-direction check becomes binding.
- Keyboard model is claimed but not built into the markup: the hint says "Tab next guide", but the SVG guides are not focusable, there are no `:focus-visible` styles, and the phone D-pad uses `<nav>` for buttons (it should be `role="group"`). This is acceptable for a wireframe and should be built in production.
- Secondary button borders `#bdbdbd` on white are 1.88:1. The text labels identify the buttons, so this is not a WCAG 1.4.11 failure, but give boundaries 3:1 or more in the styled pass.
- "[Card art placeholder]" is white on `#a8a8a8` (2.4:1). It is annotation only and will be removed.
- The desktop hint lists ↑↓ while the active guide is vertical (only ←→ apply). Consider showing only the arrows that apply to the active guide.
- This is a heuristic evaluation and finds *likely* problems, not real frequency. Test the phone dock with real thumbs.

## Issues (if FAIL)
None blocking. The Major findings (1–3; 4 carries forward to the styled pass) should be addressed before or during the build phase.

**Verdict: PASS**
