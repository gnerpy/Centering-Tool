# Discovery + Design: Phase 4 - Components and motion

**Plan:** `.design-foundations/plans/2026-11-17-centering-bench.md` · **Gate:** Full · **Doctrine loaded:** `design-systems` (+ its `design-systems-foundations.md`), `interaction`, `motion`, `data-viz`

## Artifacts Found / Current State

| Artifact | State |
|---|---|
| `DESIGN.md` | Locked ("Vanity Compact"). Has the global tier (palette.mjs ramps), a first alias set (`--background` … `--guide-active`), type/space/shape/depth/motion scales, guide tokens, motion budget, and 5 open questions handed to Phase 4. No component tier, no component specs. |
| `JOURNEY.md` `## Page specs` | Complete. 4.0 fixes the verdict order (ratio + grade → margin → other companies → both axes → status → notes), the card statuses, Confirm/auto-advance/Changed rules, sheet-complete, Leave step; 4d has the 38-row 8-state matrix for the measuring screen; 4c the phone pick + loupe rules. |
| `mocks/` | `dna-preview.html` (Phase 3 DNA preview, glint keyframes, guide drawing), two wireframe mocks. No component sheet. |
| Phase 3 verification | `…-phase-3-tokens.mjs` (loads palette.mjs `contrast()`); exits 0. |
| App | `server.py` already serves `GET /api/card.jpg?path&index&w` (upright, deskewed, rotated crop at a requested width, 100–2400 px) and `/api/library/thumb` (360 px crop saved at Confirm). `static/` has no fonts. |

## Gaps

1. No alias/component tiers beyond the Phase 3 semantic aliases; no component tokens at all.
2. No component inventory or per-component 8-state specs outside the measuring-screen matrix (nav, sheet tiles, Library tile, QR panel, banners, toast, bottom sheet, dialog are unspecified as components).
3. Focus ring (DW-4.6) unspecified.
4. Must-fix items 1–7 (sheet-complete lifecycle; active-guide non-colour cue; status mapping; fonts offline; Home bleed source; sparkle settle rule; `--error-9` surfaces only).
5. Motion is budgeted in DESIGN.md but not catalogued per component with a reduced-motion line each (DW-4.3).

## Gate Status

- DESIGN.md: **locked** (law). This phase only ADDS an alias-tier extension, a component tier and component specs. No global value changes; no new global token is needed (checked below).
- JOURNEY.md: present, page specs complete. Not modified.
- Prerequisites (Phase 2 specs, Phase 3 lock): met.

**New-global check.** Every colour the components need already exists as a global: the focus ring (`--berry-11`), statuses (`--warning-*`, `--success-*`, `--info-*`, `--mist-11`, `--berry-11`), celebration (`--rose-gold-6/7/8`), QR (`--plum-12` on `--cream-1`), scrim (`color-mix` of `--rose-gold-ink` / `--berry-on-solid` with transparent), skeleton (`--blush-4` / `--plum-5`). Dimensions resolve to `--space-*`, `--radius-*`, `--text-*`, `--dur-*`, `--guide-*`. → No UPDATE_PLAN.

## DW Verification

| DW-ID | Done-When Item | Status | Evidence |
|-------|---------------|--------|----------|
| DW-4.1 | Alias and component tiers resolve to global tokens only; no hard-coded hex | COVERED | Token evidence: `phase-4-components.mjs` parses DESIGN.md's CSS blocks, resolves every alias and component token through `var()` chains to a global, fails on any hex/`rgb()` literal in those tiers, fails if a component colour token skips the alias tier; and scans `mocks/components.html` for any hex or colour literal outside the `TOKENS:BEGIN … TOKENS:END` block. |
| DW-4.2 | Every interactive component specifies all 8 states, N/A with reasons | COVERED | Artifact: each interactive component in DESIGN.md `## Components` has an 8-column state table; script counts 8 state cells per row and flags any N/A without a reason (`N/A:` followed by text). Render: the component sheet shows the states side by side, light and dark. |
| DW-4.6 | Focus ring ≥2px and ≥3:1 against adjacent colour, light and dark | COVERED | Contrast: script computes `--ring-color` (via palette.mjs `contrast()`) against every ground a focusable element can sit on (background, surface, raised, hover, stage, accent-bg-subtle, the 4 status/banner grounds, nav current fill, dock key) in both modes; width from `--ring-width` resolved to px (2). Render: ring shown on each ground in the sheet. |
| DW-4.3 | Reduced-motion behaviour specified for every animated component | COVERED | Artifact: motion catalogue table (one row per animated component, RM column non-empty). Script cross-checks: every selector in components.html with an `animation`/`transition` has a `prefers-reduced-motion` override, and every transition/keyframe animates only `transform`/`opacity`. Render: RM static-star state shown. |
| DW-4.4 | Heuristic pass: no Critical; Majors resolved or accepted | COVERED | Heuristic: a self-pass (Nielsen 10 + interaction/motion/data-viz checklists) is recorded in DESIGN.md before handback; the independent design-review-agent pass is the orchestrator's REVIEW gate on the rendered sheet. |
| DW-4.5 | Verdict block priority matches Phase 2 order | COVERED | Render + DOM: the sheet carries a self-measure script; headless Chrome `--dump-dom` returns computed font-size/weight and DOM order for each verdict instance; script asserts ratio+grade > margin > other companies (size) and DOM order 1→2→3, on desktop and phone variants. |

**All items COVERED:** YES (6/6)

## Design Decisions

**Token tiers (design-systems: Frost 2013 tiers; DTCG; "component tokens reference alias tokens only").**
- Keep the Phase 3 semantic aliases as the alias tier and *extend* it with intent tokens the components need (`--focus-ring`, `--status-*`, `--celebrate-*`, `--qr-*`, `--skeleton`, `--scrim`). Aliases map to globals; per-mode switching rides on the globals (most are already per-mode), and the few that need a different global in dark are re-declared in the dark block.
- Component tier: one prefix per component (`--btn-*`, `--ring-*`, `--nav-*`, `--status-glyph-*`, `--tile-*`, `--card-tile-*`, `--verdict-*`, `--sparkle-*`, `--handle-*`, `--loupe-*`, `--key-*`, `--qr-panel-*`, `--banner-*`, `--toast-*`, `--sheet-*`). Colour component tokens reference aliases only. Dimension tokens reference the space/radius/type/motion scales via `var()`/`calc()`; literal px only where JOURNEY.md fixes an iOS figure (49pt tab bar).

**Focus ring (interaction: 2px+ solid, 3:1, offset).** `--focus-ring` = `--berry-11` (balanced berry text step), 2px solid, 2px offset. The offset means the ring's neighbours on both sides are the ground, never the control's own fill, so the ring only has to clear the ground: worst case 5.13:1 light (on `--accent-bg-subtle`), 6.24:1 dark. Never rose gold (DESIGN Never list). On the stage the ring wraps the guide's handle, which sits on the stage margin (6.03 / 8.36:1).

**Active-guide second cue (must-fix 2).** A **handle**: an 8 × 24 px capsule at each end of the active guide, in the stage margin *beyond the card edge* (so nothing sits over the measured edge), rose-gold fill with the berry-ink outline and a two-bar grip in berry-ink. The handle's presence is the non-colour cue; the grip bars are 10.47:1 against the fill. Plus text: the loupe caption names the guide ("Left · cut edge · 2.14 mm"), the desktop readout and phone chip name it. The line itself is unchanged in width. Hover (desktop) shows a hollow handle (cream core fill, berry-ink outline, no grip): a preview that differs by shape (no grip) as well as fill.

**Statuses (must-fix 3): shape + text, never colour alone.** Not checked = ring; Analysing/Measuring = dotted ring; Needs guides = hollow diamond in `--status-attention` (berry); Rebuilt edge = half-filled disc; Confirmed = filled disc with a check, plus the grade as a mini verdict pill (rose gold for 10, berry outline for a miss: this is that card's PSA 10 verdict, so it is one of rose gold's two places); Changed = delta triangle (Δ = change) in `--status-changed` (warning-11) with a warning-3 chip where it has a label; Can't be scored = slashed circle in `--status-neutral`; Current = a 3px berry bar + `aria-current`. Info is reserved for the connection banner; success for Saved and "Back online". No status uses rose gold except the confirmed-10 mini pill.

**Verdict block (data-viz: Few 2006 most important signal most prominent; Knaflic 2015 one preattentive attribute; Tufte data-ink).** Size ladder follows priority: ratio Figtree 700 `--text-4xl` (desktop) / `--text-3xl` (phone) with the grade pill Fredoka 600 `--text-xl` on the same baseline row → margin line `--text-lg` 500 → other companies `--text-sm` `--text-secondary` → both axes `--text-sm` → status `--text-xs` caps. The single preattentive cue for 10 vs miss is the pill's fill (rose gold fill vs berry outline), doubled by the words "PSA 10"/"PSA 9". No bars, gauges or decoration: no extra ink. Other-companies line wraps by item (`white-space: nowrap` per company, `flex-wrap` on the line) so variable Phase 5 wording never splits a figure from its company; footnote marker ¹ + footnote under a 24 px hairline.

**Sparkle settle rule (must-fix 6).** The celebration binds to *settle events*, never to live grade changes: (a) a Confirm/Re-confirm save succeeds with grade 10; (b) a card opens (restore complete) whose record is Confirmed 10 and unchanged, the first time in this page session. Live 10 ↔ 9 flips swap the pill instantly with no transition and never emit a settle event. Any guide input cancels a playing sparkle (glints to opacity 0 at once). 5 glints × 500 ms, 60 ms stagger = 740 ms, which ends before the 800 ms auto-advance.

**Sheet-complete lifecycle (must-fix 1).** A one-shot event: fires only on the Confirm whose save takes done-count from M−1 to M, and only when the sheet was entered from Scan. Never on Library entry, never on opening an already-complete sheet, never after Stay/close, never after moving to another card. If any card becomes Changed while it shows, the banner/panel is removed at once and Re-confirm is the one primary.

**Fonts (must-fix 4).** App work: `static/fonts/Fredoka-VariableFont_wdth,wght.latin.woff2` and `Figtree-VariableFont_wght.latin.woff2`, OFL, `@font-face` with `font-display: swap` and a latin `unicode-range`. Not added in this phase.

**Home bleed source (must-fix 5).** Use the existing crop endpoint `GET /api/card.jpg?path&index&w`: it already returns the upright, deskewed, rotated card. CSS `object-position` on the sheet scan can't deskew or rotate and would ship a 10–40 MB sheet to the phone. The component requests `w` = rendered width × devicePixelRatio, capped at 2400, then `object-fit: cover`. App work: an on-disk cache + `Cache-Control` for that endpoint, and the "10" letterform fallback when the scan isn't on this machine.

**`--error-9` (must-fix 7).** Only one component token uses it, `--icon-error-on-surface`, and only components whose ground is `--surface` consume it. Error icons on `--error-3` or `--background` use `--error-11` (error-9 on error-3 is 3.01:1 light, no headroom).

**Motion (motion doctrine: transform/opacity only, 100/300/500, no overshoot, communicate state).** Colour changes (hover fills, selection) are instant, since colour isn't a compositor property and DESIGN allows only transform/opacity to animate. Skeletons are static (DESIGN: no looping motion); long saves change text ("Still saving…") instead of spinning. Every animated component has a reduced-motion row.

**Reuse.** Contrast maths: palette.mjs `contrast()` loaded the same way as the Phase 3 script. Guide drawing and glint keyframes follow `dna-preview.html`. Real scan crops (Mew ex for the measuring/Library demos; the Kyogre that the scan edge cuts off as the Can't-be-scored example) are embedded once as data URLs.

## Recommendation

**BUILD**

---

## Production notes (after the render)

**Evidence.** `node .design-foundations/build/2026-11-17-centering-bench-phase-4-components.mjs <dom-light> <dom-dark>` exits 0: ALL PASS. That covers 180 tier tokens, 26 ring/ground checks from DESIGN.md plus 20 from the rendered colours, 186 component pairs, 22 state rows, 15 motion rows and 2 rendered DOMs. The Phase 3 script still exits 0, so the anchored evidence holds.

**Fixes the render forced:**
- The phone verdict's pill wrapped under the ratio, which made a 3-row rest state. Row 1 is now `nowrap` with `--space-2` gaps, and the expand chevron moved to the end of the margin row.
- The desktop sheet-complete × wrapped onto its own line. It moved into the header row.
- The ⇄ key showed only a line sample. It now shows the swap icon over the sample.
- The desktop nudge "at the limit" state disabled one button. It now disables both buttons for that direction.
- The loupe's leader line now stops at the card edge. Read literally, JOURNEY 4a's docked loupe on the far side would put the leader across the card. DESIGN.md records the change.

**Deviations, flagged for review:**
1. **The phone verdict at rest is about 69pt tall**, against JOURNEY 4b's 60pt budget. That is the locked DESIGN.md sizes: `--text-3xl` ratio at 1.0 leading, plus a `--text-lg` margin line at 1.3. The stage loses about 1% of its height. Two ways to close the gap: set the phone margin line at `--text-base` (a DESIGN.md type change), or update the budget in JOURNEY.md. Neither was done here, because DESIGN.md is locked and JOURNEY.md is out of scope for this phase.
2. **In a desktop panel narrower than about 400px, the grade pill drops under the ratio.** It stays in the rank-1 group, above the margin line (verified by DOM position).
3. **Named colours appear only in a luminance mask** (`white`/`black` in the confirmed-glyph check cut-out, and `black`/`transparent` in the strip's edge-fade `mask-image`). They are never painted. Every hex and `rgb()` sits inside the token block.
4. **The reduced-motion star is an inline SVG of the ✦ shape**, not the U+2726 glyph, so it doesn't depend on font coverage. Its colour token (`--sparkle-star`, which resolves to `--rose-gold-8`) and its behaviour are unchanged.

## Heuristic self-pass (pre-review, DW-4.4)

Checked against Nielsen's 10, plus the interaction, motion and data-viz checklists. The independent design-review-agent pass is the orchestrator's REVIEW gate.

| # | Finding | Severity | Disposition |
|---|---|---|---|
| 1 | Visibility of status: every async control has a loading state with a verb at a locked width. Long saves change their words ("Still saving…") rather than spin, because DESIGN.md bans looping motion. A user can't tell "slow" from "stuck" for the first 3 s. | Minor | Accepted. The Doherty 0.4 s feedback and the 3 s text change cover it, and DESIGN.md's ban on looping motion is law. |
| 2 | Recognition over recall: the status shapes are new to the user. The rail always carries words, and on the phone the strip-count sheet is the legend. | Minor | Resolved by design (words beside every glyph on desktop; one tap to the legend on the phone). |
| 3 | Error prevention: the Next scan double-tap guard keeps its default look while it ignores input for 500 ms, so it never flashes a disabled style. | Note | Intentional. |
| 4 | Consistency: the phone Library's primary is a chip in primary colours. It is the only chip-as-primary. | Minor | Carried over from Phase 2 (N9) and accepted there. |
| 5 | Accessibility: 1.4.11 non-text contrast. The secondary pill edge, chip selected edge, status glyphs, handle edge, loupe edge, switch tracks and focus ring all clear 3:1 in both modes (script). Unselected chip edges and dock-key edges use the decorative `--border` (1.51:1); the label or glyph identifies those controls (4.5:1+). | Minor | Accepted: their boundary isn't needed to identify the component (WCAG 1.4.11 note). |
| 6 | The phone strip's focused item can be clipped by the edge-fade mask when it sits under the fade. | Minor | App behaviour: focusing a strip item scrolls it into view (roving focus, JOURNEY 4d). Seen in the mock only because the state is forced. |
| 7 | Data-viz: one preattentive attribute for 10 vs miss (the pill's fill), doubled by its words. The size ladder follows the priority order. No chartjunk. | Pass | — |
| 8 | Motion: only transform and opacity move, with no overshoot and nothing looping. Every animated selector has a reduced-motion override (script, both modes). | Pass | — |
| 9 | The phone verdict height is over the 60pt budget (deviation 1). | Minor | Flagged for the reviewer and the orchestrator; it is a cross-doc fix either way. |

Critical: none. Major: none found.
