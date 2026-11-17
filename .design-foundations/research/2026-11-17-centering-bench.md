# Centering Bench — redesign brief

**One line:** A full visual refresh of the Centering Bench, built around one question for every card — *will this 10 at PSA on centering?* — with a bubbly, girly-pop look in rose gold, designed for desktop and phone, light and dark.

- **Date:** 2026-11-17
- **Status:** confirmed (stress-tested and cold-read; remaining open items are planning-level)
- **Seed:** the user's longer product spec (multi-company grading, front/back pairing, learning loop, grade reconciliation, report-card export). This brief narrows it to what the user actually does today.

## Open questions

1. ~~What "girly pop" looks like.~~ **Resolved: "soft & sweet"** (chosen over Y2K glossy bubble and Barbie hot pink). See Mood.
2. ~~Rose gold: flat or shine, reserved or everywhere?~~ **Resolved:** reserved for the "this matters now" moments only. See Mood.
3. ~~Dark mode's character.~~ **Resolved** by the same direction. See Mood.

**Settled after the stress test:**

4. ~~Picking a guide on a phone.~~ **Resolved:** the user picks a guide directly with a thumb and can then nudge it, on phone as on desktop. The loupe stays attached to the thumb or pointer, following it as it moves. The guides sit millimetres apart on a phone-sized card, so the plan still has to make thumb-picking reliable, keep the loupe offset just enough that the thumb never covers what it magnifies, and give the phone arrow pad a fine and a coarse step (there's no Shift key).
5. ~~What the phone is for.~~ **Resolved:** the phone can check, nudge **and confirm** cards. Scan appears on the phone too; it's fine if uploading from the phone doesn't work yet, as long as the screen is designed.
6. ~~Other companies: one line or a reveal?~~ **Resolved: one line** under the PSA verdict.

7. **Grade thresholds.** PSA is **verified** against psacard.com/gradingstandards (read 2026-11-17), front / reverse:

   | PSA | Front | Reverse |
   |---|---|---|
   | 10 Gem Mint | ~55/45 | 75/25 |
   | 9 Mint | ~60/40 | 90/10 |
   | 8 NM-MT | ~65/35 | 90/10 |
   | 7 NM | ~70/30 | 90/10 |

   PSA adds that "a small variance may be permitted on occasion" based on eye appeal; the hard-line decision stands regardless. These match what the Bench already uses.
   **Still unverified:** BGS, SGC and TAG publish no clear official numbers that could be found, and third-party guides disagree. CGC's Gem 10 (~55/45 front) and Pristine (50/50) are second-hand. Before the one-line "other companies" readout ships, each number must be checked against that company's own page, or the line must say the figures are approximate.
8. **Visual identity: the designer decides.** No existing brand or logo. The user has handed exact type choices and colour values to the design step, within the direction set here (soft & sweet, rounded heading face, tabular numerals, rose gold reserved, blush/cream light, plum dark).
9. **The look stays the same** when other collectors use the app later. Decided by the user.

## Who and how

- **User:** the owner, on their own Windows PC with a flatbed scanner.
- **How they scan:** **fronts only**, several cards per scan. The Bench splits the sheet into cards and they're measured **one card at a time**.
- **Backs:** judged by eye, since back tolerances are lenient. Front/back pairing and any "back checked" toggle are **out of scope**. The verdict is about the front only.
- **Now: a web app.** It runs on the PC, and the phone opens the same web app over home Wi-Fi (the PC shows a QR code so no IP address is typed). Scans come from the flatbed and live on the PC; the phone checks, nudges and confirms cards, but doesn't take photos.
- **Later: an App Store (iOS) app**, and other collectors. The phone screens designed now should carry over to it without a redesign, so respect iOS basics: safe areas, thumb-sized touch targets, and no hover-only controls. Taking card photos with the phone camera belongs to that later app.

## The job

> "Before I send cards to PSA, tell me which ones can 10 on centering — and how sure I can be."

The user isn't choosing *where* to send a card. PSA is the destination; the question is go or no-go. Across many cards, that answer lives in the **Library**, which already filters by grade ceiling: "show me the 10s" is the submission list.

## What the screen has to say

The verdict is a **centering** verdict, labelled as such, so it never reads as a predicted overall grade. It leads with the ratio of the **worse of the two axes** (left/right or top/bottom) and the grade; both axes are shown smaller nearby. A quieter line underneath says how much room there is, always measured against the **PSA 10 line**:

```
Centering
51.9 / 48.1   PSA 10
0.3 mm to spare
```

```
Centering
56.2 / 43.8   PSA 9
0.1 mm past the 10 line
```

- **Hard line at PSA's published 55/45 front.** No "borderline" state. PSA allows some grader leeway on eye appeal but doesn't publish how much, so the headline never hedges; a near-miss shows up in the margin line. The line is judged on the unrounded ratio: 55.00 or better is a 10, so a ratio that displays as 55.0 can still be a 9.
- **The margin line is always about the 10 line**, for every grade: room to spare for a 10, distance past it for anything else. (Whether a 8-or-lower also shows its distance to the 9 line is a planning detail.)
- **Other companies** (BGS, CGC, SGC, TAG) sit on **one line** under the PSA verdict, never in the way.
- **A PSA 10 gets rose gold and a little sparkle**, on the verdict, never over the card or the guides.
- **A miss is calm:** the grade in plain **berry** type (tuned per mode so it reads on cream and on plum), with no sparkle and no rose gold. No red anywhere in the app, and no traffic lights, so a miss reads as "not this one", not as an error.

## Scope

**In:**
- Full visual refresh, desktop and phone, light and dark, of every screen:
  - **Home:** the two ways in, Scan and Library, with their counts.
  - **Scan:** choose new scans from the PC, or pick from scans uploaded but not yet finished.
  - **Unfinished scans list:** thumbnails of uploaded sheets not yet fully confirmed (new, started, "2 of 4 done").
  - **Measuring screen:** the card, its guides, the loupe, the verdict, Confirm, and "Next scan →" between sheets.
  - **Library:** every confirmed card, filter, sort, CSV export.
  - **Phone connect:** a QR code on the PC for opening the Bench on the phone.
- PSA-first verdict with the margin line; other companies secondary.

**Out (for now):**
- Front/back pairing, back measurement, a "back checked" toggle.
- A batch screen for 20–50 cards. The loop is card by card instead.
- Grade reconciliation (logging actual grades received, cert numbers, strictness analytics) and the shareable report-card image. A later second pass, once there are real grades to log.
- Accounts and hosting. Phone photos (belongs to the later iOS app).

**Already working, so keep the behaviour and change only the look:**
- Auto-detection of cards and their borders, deskew, and quarter-turn rotation.
- The 8 guides, the loupe, and arrow-key nudges on desktop (0.02 mm, 0.2 mm with Shift).
- Saving per sheet and restoring on reopen.
- Learning from confirmations per card kind (bordered, full-art, no-frame, unreadable).
- The Library grid, filter, sort and CSV export.

## Mood

**Bubbly, girly pop, in rose gold — the "soft & sweet" version.**

- **Soft & sweet, not loud:** blush and cream, rounded bubbly shapes (pills, soft-cornered cards, generous padding), and a playful rounded heading face. Sweet rather than high-energy. **Not** Y2K glossy chrome bubbles and **not** Barbie hot pink; both were offered and passed over.
- **Gloss is light:** shapes feel soft and bubbly through roundness and gentle shadow, not glassy highlights or chrome.
- **Rose gold is reserved** for the moments that matter: the guide being moved, and a PSA 10 verdict. Everyday buttons, tiles and links use the blush/berry family instead, so rose gold keeps its meaning. It reads as a warm metallic pink; a soft sheen is allowed only on the PSA 10 moment.
- **Dark mode** keeps the same character: deep plum surfaces, blush and berry for everyday accents, the same rounded shapes, and rose gold still reserved for the same two moments. Sweet in the dark, not neon.

- The user first described a matte-black, silver-grey "premium tool" look (Mastercraft Maximum as reference), then rejected it during the stress test as "too guy coded." **That direction is dropped.**
- **A bubbly shell around a precise core**, like a rose-gold compact with a mirror inside:
  - **Shell (all in):** Home, Scan, the unfinished list and Library get soft blush and cream backgrounds, rounded pill buttons and cards, and a fun rounded heading typeface. Everyday accents are blush and berry, not rose gold.
  - **Core (stays crisp):** the card, the guides and the numbers. Guides are thin, readouts don't move or change width, and nothing playful sits on or blurs the line being nudged.
- **Guides:** every guide is a white line with a thin deep-berry outline, so it reads on light and dark cards. Solid means cut edge, dashed means print frame. The guide being dragged or nudged turns rose gold and keeps its berry outline.
- **Light and dark modes, both designed now.** Light is blush and cream; dark is deep plum (character described above).

## Constraints the design must meet

- **Contrast:** body text and numbers meet WCAG AA in both modes, including rose gold and berry used as text. Guides (idle and active) must read on yellow, silver and dark card borders, in both modes.
- **Errors without red:** failures (a card not detected, a scan that won't load, the phone losing the PC) use berry and plain words, not alarm colours.
- **Motion:** the PSA 10 sparkle is brief and respects reduced-motion settings. Numbers and guides never animate while being adjusted.
- **Phone:** iOS-ready (safe areas, thumb-sized targets, no hover-only controls). Picking a guide with a thumb must be reliable even though the guides sit millimetres apart, and the loupe follows the thumb without being covered by it.

## Taste signals

- Rose gold is welcome.
- Not "guy coded": no matte black tool aesthetic, no industrial or engineered styling in the shell.
- Numbers read steadily: tabular figures, no jumping widths.
- Plain-spoken labels. The current Bench's voice ("Confirm card", "Next scan →") is fine.

## Success looks like

- Upload to confirmed verdict in **under ~20 seconds per card**.
- The user trusts a "PSA 10" at a glance, because the margin is right there.
- It feels like an app they'd be happy to open, and that others would pay for later.
