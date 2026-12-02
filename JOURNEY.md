# JOURNEY.md - Centering Bench

Companion to `DESIGN.md` (not yet written; locked in Phase 3). This file fixes how the user moves through the Bench on PC and phone. It carries no visual design. Labels in the flows, IA and structure tables are architecture; the final words (voice, tone, labels, empty, error and success copy) are in `## Page specs` under "Words" and each screen's **Copy (Phase 5)** block (Phase 5).

- **Source of truth:** `.design-foundations/research/2026-11-17-centering-bench.md` (confirmed), plan `.design-foundations/plans/2026-11-17-centering-bench.md`, README "Using it".
- **Behaviour is frozen.** Detection, deskew, rotation, guides, saving per sheet, learning, Library filter/sort/CSV all stay as they are. Anything marked **NEW** below is a requirement this redesign adds and is called out so later phases and the app work can see it.
- **Vocabulary:** a *sheet* is one scan image; a *card* is one card cut from a sheet; *confirmed* means the user pressed Confirm card; *PSA 10 line* is the 55/45 front ratio, judged on the unrounded worse axis.
- **Journey-map theater check** (Watermark 2023): owner = the app's owner (the user); research basis = the brief's stress test plus their stated daily use; cadence = revisit after the first 20 real cards through the redesigned loop, against the success target of under ~20 s per card.

---

## Job

**School: Moesta Switch** (Christensen, Ulwick and Klement vocabularies are not used).

**Job story**

> When I have a stack of cards I might send to PSA, and a flatbed scan of them, I want to know for each card whether it can 10 on centering and by how much, so I can build a submission list I trust and not pay to grade cards that were never going to 10.

| Dimension | What it is |
|---|---|
| Functional | Turn a scan into a go / no-go verdict per card, with the margin visible, then collect the "go" cards into a list. |
| Emotional | Feel sure, not hopeful. Trust a "PSA 10" at a glance because the margin is on screen. A miss feels like "not this one", never like failure. |
| Social | Be the collector who submits only worthwhile cards. Later: something other collectors would pay for. |

**Four forces (Switch interview structure)**

| Force | Today |
|---|---|
| **Push** (away from the old way) | Eyeballing centering or using a loupe and ruler is slow, unrepeatable and wrong near the line; each wasted submission fee hurts. The current Bench works but reads as a tool panel and has no phone. |
| **Pull** (toward the new way) | One verdict per card with the margin, a Library that is the submission list, and a phone for checking cards away from the desk. It feels like an app worth opening. |
| **Anxiety** (what slows adoption) | "Is the number right?" (so the guides stay precise and visible), "Will a pretty app hide the measurement?" (so the core stays crisp), "Will the phone lose my work?" (so saving is always visible). |
| **Habit** (what holds the old way) | The current Bench's flow and voice ("Confirm card", "Next scan →") are familiar, so the loop keeps its shape and only its look, layout and phone reach change. |

**The one question every card answers:** will this 10 at PSA on centering, and by how much?

---

## Journey

**Actor:** the owner, one person, on a Windows PC with a flatbed and a phone on the same home Wi-Fi.
**Scenario:** turn one or many sheets of fronts-only scans into confirmed verdicts and a submission list.
**Model:** a loop, not a funnel (McKinsey loyalty loop, 2009; Google messy middle, 2020, for the explore/evaluate back-and-forth when a card sits near the line). Check, confirm, next repeats per card and per sheet; the payoff comes later in the Library.

| Phase | What the user does | Where / device | Mindset | Feeling (curve) | Opportunity for the design |
|---|---|---|---|---|---|
| **1. Scan** | Lays cards on the flatbed, scans, saves images. Outside the Bench. | PC + scanner | "Get these in." | Neutral, mildly tedious | Nothing to design; the Bench's job starts at the files. Keep Home's first line about what to do next. |
| **2. Bring in** | Chooses files (or drops them) on Scan; the sheets land in the Unfinished list. | PC (upload is desktop-only in v1; the phone shows Scan with upload marked as available on the PC) | "Did they all arrive?" | Mild anxiety until thumbnails appear | Show arrival immediately, newest at top, with a status per sheet. A visible "2 of 4 done" shows where to resume (Nielsen #1; unfinished tasks tend to be remembered, Zeigarnik, a tendency not a guarantee). |
| **3. Check** | Opens a sheet, looks at the first unfinished card, checks the 8 guides, nudges if needed, rotates if sideways. | PC (precision) or phone (anywhere) | "Is this right, and is it a 10?" | Focused; spikes of doubt near the line | The verdict and margin are visible while guiding; the card is the visual dominant; the guides stay crisp. This is where the 20-second target is won or lost. |
| **4. Confirm** | Presses Confirm card. The verdict becomes the card's saved result. | PC or phone | "Lock it in." | Satisfaction (peak: a PSA 10) | A 10 gets its moment; a miss stays calm. The peak is brief and never in the way of the next card (peak-end rule, Kahneman 1993). |
| **5. Next** | Moves to the next unfinished card; when the sheet is done, offers Next scan. | PC or phone | "What's left?" | Momentum | Auto-advance to the next unfinished card; sheet completion is a clear end (peak-end). The loop returns to Check. |
| **6. Submit list** | Opens Library, filters to the 10s, sorts by how well centred, exports CSV, goes to the grading shop. | PC or phone (export writes the file on the PC) | "Which ones do I send?" | Confident, the payoff | Library's "show me the 10s" is the submission list. Reopen any card from here with its saved guides. |

**Emotion curve (text):** neutral at Scan, a small dip of anxiety at Bring in, sustained focus at Check with spikes near the 55/45 line, a lift at each Confirm (higher on a 10), rising momentum across Next, and the highest point when the filtered Library shows the final list.

**Where the loops sit**
- **Inner loop (per card):** Check, Confirm, Next card. Target: under about 20 seconds per card.
- **Middle loop (per sheet):** finish all confirmable cards, then Next scan.
- **Outer loop (per submission):** scan more cards later, open Library, build the next list. Returning users enter at Home with both counts visible.

---

## IA

**Organisation scheme:** task-based (ambiguous scheme, Rosenfeld/Morville): the labels are what the user is doing, Scan and Library, not data types.
**Structure:** hub-and-spoke. Home is the hub; Scan and Library are the two spokes; the measuring screen is a focused task screen that belongs to both spokes.
**Systems (Rosenfeld/Morville four IA systems):** organisation = task-based; labelling = plain verbs and nouns kept from the current Bench; navigation = global (N3, N4) + one contextual back (N14); search = none (filter and sort inside Library cover it; see N13).

### Sitemap

```
Home (hub: two ways in, with counts)
├── Scan
│   ├── Choose from your gallery (action: file picker or drag-drop; then lands on the list)
│   └── Unfinished scans (list: New / Started / "2 of 4 done"; Dismiss, Show dismissed)
│       └── Measuring screen (one sheet; its cards; Confirm card; Next scan)
├── Library (filter by grade ceiling, sort, Export CSV)
│   └── Measuring screen (reopen one saved card, with its saved guides)
└── Phone connect (QR panel; a panel reachable from Home, not a third section)
```

- **Top-level sections: two** (Scan, Library) plus Home, as the plan requires. Phone connect is a panel opened from Home, not navigation.
- **The measuring screen is reached from two places** (Unfinished scans, Library) and always exits back to where it was entered.
- Home's counts tell the user which door to use: Scan shows unfinished sheets, Library shows confirmed cards (and PSA 10s within).

### Navigation model

| Device | Model | Behaviour |
|---|---|---|
| Desktop | **No top bar (revised 2026-12-01).** Home is the hub. Each page head starts with the Cheppy icon, which goes Home; the measuring screen's rail head holds the icon and the named back link. | Persistent global nav; contextual back ("Back to Unfinished scans" or "Back to Library", naming the real destination) beside the sheet title. |
| Phone | **Bottom tab bar**: Home, Scan, Library, thumb-sized, with safe-area padding. The tab bar is **hidden on the measuring screen**; there, a top-left back control returns to the origin, and the bottom is given to the card strip and primary action. | One primary action per phone screen. Never hover-only. |

### Navigation choices and the law behind each

| # | Choice | Device | Law / source | Why it applies |
|---|---|---|---|---|
| N1 | Only two sections (Scan, Library) plus Home; no Settings, Help or More tab | Both | **Hick's law** (Hick-Hyman 1952) | Decision time rises with the number of options; with one clear task per door the user never deliberates. Hick governs choice time, not memory, so the limit is about choices, not a magic count. |
| N2 | Home is a hub whose two options carry live counts | Both | **Hick's law**; **Nielsen #1 visibility of system status** (1994) | Counts answer "what should I do next" without opening either section. |
| N3 | Phone nav is a bottom tab bar, not a top bar or hamburger | Phone | **Fitts's law** (1954); **Jakob's law** (Nielsen 2000) | A thumb reaches the bottom edge with the shortest, largest target; phone users expect tab bars (iOS convention, which the later iOS app also needs). |
| N4 | *Superseded 2026-12-01:* desktop has no top bar; Home is the hub and every page head links Home via the Cheppy icon (was: a persistent top bar, not a side drawer) | Desktop | **Jakob's law**; **Hick's law** | Three labelled links beat a collapsed menu; top bars are the desktop web convention. |
| N5 | Tab bar hidden on the measuring screen on phone; back control top-left; bottom reserved for card strip and Confirm | Phone | **Fitts's law**; **Hick's law**; **Nielsen #3 user control and freedom** | The thumb zone is spent on measuring and Confirm (the primary action) instead of navigation that is rarely wanted mid-card; the labelled back is the clear emergency exit. |
| N6 | Confirm card is the single primary action on the measuring screen, placed in the thumb zone on phone and never beside Next scan or Reset | Both | **Fitts's law**; **Nielsen #5 error prevention** | Large, near target for the most frequent action; separating destructive or sheet-leaving actions prevents the mis-tap the mock review found. |
| N7 | "Next scan" is a sheet-level action that appears only at the end of the sheet or in a "leave sheet" step that states how many cards are unmeasured | Both | **Nielsen #5 error prevention**; **Nielsen #1** | "Next card" is automatic; "Next scan" is a bigger move. Making them different in place and in label stops a user skipping cards by accident. |
| N8 | Unfinished list shows state on each tile (New, Started, "2 of 4 done") with a thumbnail | Both | **Nielsen #6 recognition over recall**; **Nielsen #1 visibility of system status** | The user sees which sheet is which without remembering file names, and visible partial progress shows where to resume. |
| N9 | Library filter is by grade ceiling with "PSA 10" as the first, named option | Both | **Hick's law**; **Nielsen #7 flexibility and efficiency** | The most common question ("show me the 10s") is one tap; deeper filters stay behind it. |
| N10 | The card strip (cards on a sheet) shows all cards or a count and a scroll cue, with per-card status including "Can't be scored" | Both | **Miller/Cowan** (about 4 plus or minus 1 chunks, working memory); **Nielsen #1** | Status is shown rather than remembered, and chunked per card; the cue prevents a hidden card being missed (the mock review's Major). |
| N11 | Loading and "analysing" states show progress within roughly 0.4 s of action | Both | **Doherty threshold** (1982); **Nielsen #1** | Keeps the user and system in flow; anything slower needs an explicit status. |
| N12 | Phone connect is a desktop panel opened from Home and the top bar, not a top-level tab | Desktop (arrival state on phone) | **Hick's law**; **Jakob's law** | It is a one-time setup, not a destination; promoting it would spend a navigation slot on a task done once. |
| N13 | No search; Library filter (grade ceiling) and sort cover finding a card | Both | **Hick's law** (Hick-Hyman 1952); **Miller/Cowan** (working memory) | Each added control adds choice time; a filter plus a sort is a small, recognisable set at this collection size. Search is revisited if the Library outgrows one scroll of filtered results. |
| N14 | Contextual back ("Back to Unfinished scans" or "Back to Library") on the measuring screen, returning to where it was entered with filter and sort kept | Both (phone: top-left control) | **Nielsen #3 user control and freedom** (1994); **Jakob's law** (2000) | Two entries lead to one screen, so a labelled back that names its origin is the clear exit; users expect back to return them to where they were. |
| N15 | *Superseded 2026-12-01:* the measuring screen has no top bar; Home and back live in the rail head (was: the desktop measuring screen keeps the top bar) | Desktop | **Nielsen #4 consistency and standards** (1994); **Jakob's law**; **Fitts's law** (1954) | The same global nav in the same place on every desktop screen; Home, Scan and Library stay one click away, and a persistent bar at a fixed edge is a fast, stable target. |

### Labels (architecture, not copy)

Keep the current Bench's plain words. Primary labels: **Home, Scan, Library, Unfinished scans, Choose from your gallery, Confirm card, Rotate 90 degrees, Next scan, Export CSV**. Final wording, including the verdict, margin and other-companies lines, is Phase 5.

### Cross-device rules

- **The phone is a client of the PC.** Scans and saves live on the PC; the phone checks, nudges and confirms. The phone does not take photos (later iOS app).
- **One sheet state, last save wins.** Every edit saves a moment after the user stops (existing behaviour). Each sheet shows a "Saved" stamp so the user can see what is current (Nielsen #1).
- **Mid-edit on the other device (NEW, flagged):** if a sheet was saved on another device moments ago, opening it shows a quiet notice with the time. This needs a device marker on the server's saves; until then the stamp alone is the signal and last save wins.
- **iOS-ready:** safe areas, at least 44pt targets, no hover-only controls (specified per control in Phase 2).

### Validation owed

IA is not validated by card sort or tree test. Before Phase 3, run a short owner-only tree test ("Where would you go to see which cards can 10?" and "Where do you finish a half-done scan?") against the sitemap above. If either answer is not one tap from Home, revise the labels (Rosenfeld/Morville: a sitemap is not an IA).

---

## Flows

Notation: `[ ]` = action, `< >` = decision, `( )` = entry/exit. Every flow ends with a state table covering loading, success, error and empty. All errors use plain words that say what happened and carry no alarm treatment (wording is Phase 5; how errors look is DESIGN.md).

### Flow 1 - Scan-to-confirm loop

**Goal:** turn an uploaded sheet into confirmed cards, one at a time, and move on.
**Devices:** PC for precision; phone can check, nudge and confirm.

```
(Home or Scan)
  -> [Choose from your gallery] (desktop-only in v1; on phone a note says to add scans on the PC)  or  [open a tile in Unfinished scans]
  -> < files accepted? >  no -> error: some files not added (rest still added)
  -> (Unfinished scans, new sheets at top)
  -> [open a sheet]
  -> < sheet analysing? >  yes -> loading: progress, controls disabled
  -> (Measuring screen on the first card still to do)
  -> [check guides, nudge, rotate if sideways]
  -> < card scorable? >
        yes -> [Confirm card]
        no  -> card shows "Can't be scored"; it never blocks the sheet; go to next card
  -> < more unmeasured cards on this sheet? >
        yes -> automatically on to the next unfinished card (loop to [check guides])
        no  -> sheet-complete state: [Next scan] (sheet leaves Unfinished)
  -> < user leaves before the sheet is done? >
        -> "N cards not measured" stated; choose to stay or leave (progress is saved either way)
  -> (Unfinished scans, or Home when nothing is left)
```

| State | What the user sees (structure, not copy) |
|---|---|
| **Loading** | Upload: per-file progress on the new tiles. Opening a sheet: an analysing state with progress; the card, guides and Confirm are disabled until ready (Doherty threshold; Nielsen #1). Saving: a quiet "Saving" then "Saved" stamp. |
| **Success** | Confirmed card gets its verdict (a PSA 10 earns its brief moment; a miss stays calm), the strip marks it done, and the next unfinished card opens. When the last confirmable card is done: sheet-complete state with **Next scan**, and the sheet drops out of Unfinished. |
| **Error** | Phone cannot reach the PC: an error banner says the connection is lost and that edits since the last "Saved" time are not saved; the screen stays readable and the unsaved edits stay on screen while the page remains open; the phone keeps retrying and saves them when the PC answers. If the page is closed or reloaded before then, those edits are lost, and the banner says so up front. A file will not load: that tile shows an error note and a retry; other tiles are unaffected. A card cut off by the scan edge: that card shows "Can't be scored" with the reason and Rotate 90° offered (in case orientation caused it); its guides can't be placed, because an edge is missing. A card whose print frame wasn't traced is still scorable: it shows "Needs guides" and its guides are placed by hand. Save fails: the Saved stamp turns into "Not saved" with a retry. |
| **Empty** | No unfinished scans: the Unfinished list says everything is done and offers Choose from your gallery and Library (the everything-confirmed state). A sheet where no card could be confirmed: it can still be left, with the reason stated per card. |

**Edge cases handled**
- *A card that can't be scored* (the sample sheet's cut-off Groudon): shown in the strip as "Can't be scored", excluded from "all done", never blocks Next scan.
- *Phone opens a sheet mid-edit on the PC:* it opens the last saved state and shows the saved time; the stamp and (once supported) the other-device notice make the staleness visible. Last save wins; nothing is merged.
- *PC unreachable from the phone mid-check:* see Error; on return of the connection, the held edits are saved and the position stays; edits are held only while the page stays open.
- *Sheet with nothing yet confirmed is left:* the state says how many cards are unmeasured; progress is kept.

### Flow 2 - Library "show me the 10s"

**Goal:** see exactly the cards that can 10, ordered best first, and take the list out.
**Devices:** PC (export) and phone (review).

```
(Home -> Library)  or  (Library tab)
  -> < any confirmed cards? >  no -> empty state (below)
  -> [filter by grade ceiling: PSA 10]
  -> < any PSA 10 cards? >  no -> filtered-empty state
  -> [sort by how well centred]
  -> (review tiles: ratio, grade, margin)
  -> [Export CSV]  (desktop: page-head action; phone: in the Library's More sheet; either way the CSV is written on the PC)
  -> < export ok? >  yes -> success; no -> error
  -> (or) [open a tile] -> Flow 4
```

| State | What the user sees |
|---|---|
| **Loading** | Tiles appear as placeholders while card pictures are built (thumbnails are cached and rebuilt on demand); the count and filter are usable once data is in. Export shows progress for the write. |
| **Success** | A grid of only the 10s (or the chosen ceiling), best centred first; the count is shown (for example "12 cards"); Export CSV confirms where the file was written (`results/library-centering.csv`). |
| **Error** | Library cannot load because the PC is unreachable: an error banner and retry, the page layout intact. Export fails: an error note says it did not write, with retry. A tile whose scan is not on this machine (Library data arrived through git before the scan did) shows a placeholder picture and a note that the scan is missing, not a crash. |
| **Empty** | **Empty Library:** no confirmed cards yet, with one clear route to Scan. **Filtered-empty:** nothing at this ceiling, with a way to clear the filter and a plain statement that no confirmed card cleared the PSA 10 line. Neither state is treated as an error. |

### Flow 3 - Phone connect via QR

**Goal:** open the Bench on the phone without typing an address.
**Devices:** starts on PC, finishes on phone.

```
(PC: Home or top bar "Open on your phone")
  -> [QR panel opens]
  -> < PC has a network address the phone can use? >
        no -> error: no network address found
  -> [phone camera scans QR]  -> phone opens the Bench address
  -> < phone reaches the PC? >
        no  -> phone shows "can't reach your PC" with the fix (same Wi-Fi, PC awake, Bench running)
        yes -> phone arrives on Home
  -> (PC panel updates: a phone is connected)  -> panel can close
```

| State | What the user sees |
|---|---|
| **Loading** | PC: the QR panel shows a short "finding your PC's address" state, then the code. Phone: the page loads with a minimal loading state, then Home. |
| **Success** | Phone lands on Home with both counts; the PC panel notes that a phone is connected. The address text sits under the QR as a fallback for typing. |
| **Error** | **PC server unreachable from the phone** (the plan's dirty case): a plain page or banner on the phone: your PC did not answer; same Wi-Fi? PC awake? Bench still running? Try again. PC: no usable network address found, with the fix. The loss of connection later (mid-check) uses Flow 1's error state. |
| **Empty** | **No phone connected yet:** the PC panel states that nothing has connected and that the code stays valid. First-time phone with no scans: Home shows zero counts and a route to Scan (so no dead end). |

### Flow 4 - Reopen a saved card

**Goal:** see a confirmed card again with its saved guides, and adjust it if needed.
**Devices:** both.

```
(Library)
  -> [open a tile]
  -> < the source scan is on this machine? >
        no -> error state: the scan is missing, with what to do (copy the scan over)
        yes -> loading: restoring saved guides, rotation, straightening
  -> (Measuring screen on that card, marked confirmed, saved guides in place)
  -> < user changes anything? >
        no  -> [back] -> (Library, same filter and sort kept)
        yes -> [adjust] -> the card is "Changed since confirmed"; its Library record still stands
                        -> [Re-confirm] (replaces the earlier record; only the latest counts)
                        -> or [Undo changes] (back to the confirmed guides; record unchanged)
                        -> or [back] with the change undecided -> Changed-card step: Re-confirm / Undo changes / Stay
  -> (any time) [Withdraw confirmation] in More / the sheet menu (the only way a card leaves the Library; Undo toast; the Confirmed button itself is not pressable)
  -> (Library)
```

| State | What the user sees |
|---|---|
| **Loading** | Restoring state: card and guides show a loading state, controls disabled until restored (Doherty; Nielsen #1). |
| **Success** | The card opens with its guides exactly where they were, marked confirmed, verdict and margin shown; returning to Library keeps the same filter and sort (Nielsen #3, no lost context). |
| **Error** | **Scan not on this machine** (Library data came through git first): the card opens as far as it can, saying the scan is missing and how to fix it; no broken page. **PC unreachable from the phone:** Flow 1's banner. |
| **Empty** | **No saved state found** for a card: it opens as a fresh card to measure, with a plain note that no saved guides were found. A sheet whose other cards are unfinished still shows them in the strip. |

---

## Page specs

Six screens, each specified for desktop and phone: Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect. These are structure, priority and behaviour only. Colour and type are `DESIGN.md` (Phase 3), components and motion are Phase 4, and words are Phase 5. Quoted labels in the structure tables are architecture placeholders; the final copy is the "Words" section and each screen's **Copy (Phase 5)** block, which win wherever they differ (for example "sheet" becomes "scan" on screen, and Retry becomes Try again). Anything marked **NEW** is app work this redesign adds; the full list is at the end of this section.

### Conventions (every screen)

**Devices and breakpoints.** Breakpoints follow the content, not device widths. The figures below are starting points, to be confirmed by resizing at the mock.
- **Phone layout** below about 760 px wide.
- **Desktop layout** from about 760 px wide. The measuring screen keeps the card rail at the side only from about 1100 px; between 760 and 1100 px the rail becomes a strip above the stage.
- **Touch rules** (44pt targets, phone guide picking) follow `pointer: coarse` on any width, so a tablet gets them too.
- Desktop hover effects follow `hover: hover` and only preview what a click or focus also shows.

**Phone rules (iOS-ready).**
- pt means CSS px on the phone (1 pt = 1 CSS px in iOS Safari).
- Every control's touch target is at least 44 × 44pt, even when the visible shape is smaller.
- Targets never overlap. Adjacent 44pt targets keep at least 8pt between them; this covers the dock buttons and the strip items.
- Every phone target is listed with a width and a height.
- **Tablets** (`pointer: coarse` at 760 px and wider) get the desktop layout with the phone pick, loupe and dock rules on the stage. Phase 4 confirms that combination.
- Icon-only controls carry an accessible name. ⋯ is "More". ⇄ names the line it switches to, for example "Switch to cut edge". The exact words are Phase 5.
- Safe-area insets pad every fixed edge: top bar, tab bar, dock, sheets.
- **No hover-only control or content anywhere.**
- **Exactly one primary action is visible at any moment.** Where a state swaps the primary, the spec says so, and the old one is hidden, not demoted beside the new one.
- The bottom tab bar (Home, Scan, Library; each tab one third of the width × 49pt plus the bottom safe area) shows on every phone screen except the measuring screen and the phone connect "can't reach" takeover.
- Landscape is supported on every screen and the orientation is never locked. Shell screens add grid columns; the measuring screen has its own landscape layout (see 4b).

**Desktop rules.**
- No top bar (revised 2026-12-01, the user: "we don't need a top bar and a bottom bar"). Each page head starts with the Cheppy icon (Home); the measuring screen's rail head holds it with the named back link. See DESIGN.md "Navigation, progress and messages".
- Pointer targets are at least 24 px, typically 32–40 px (surface doctrine, desktop).
- Every control is reachable by keyboard, in visual order, with a visible focus ring. The ring spec is Phase 4 (DW-4.6).

**Shared patterns.**
- **Disabled always carries its reason**, in adjacent text or the accessible description, never greyed out alone (interaction doctrine).
- **Toast:** one at a time. Desktop: bottom centre of the content area. Phone: just above the dock or tab bar, never over Confirm card or a tab.
  - A toast with an action (Undo, Go back, Retry) stays at least 6 s.
  - The timer pauses while it has hover or focus (WCAG 2.2.1).
  - A plain success toast stays at least 2 s (interaction doctrine).
- **Connection banner:** used whenever the app loses the PC (phone, or desktop if the server stops). It sits under the header and pushes content down rather than covering it. It shows the time of last contact and that unsaved edits are held while the page stays open. It carries Try again and a Help link that opens Phone connect on the phone. The phone also retries every 5 s by itself.
  - **Why held edits live only in page memory (accepted risk):**
    - Phase 1's model is "last save wins, nothing merged", and until the device marker (NEW #7) exists, the app can't tell whether the PC saved the sheet after the phone went offline.
    - Edits persisted in browser storage and replayed after a reload could silently overwrite newer work done on the PC. That is worse than losing a few seconds of nudges.
    - The loss is bounded (edits since the last "Saved" time, normally one card) and disclosed up front in the banner.
    - A confirmed card's record is never at risk, because it stands until the user decides (4.0).
    - Revisit once the device marker exists: held edits can then be persisted and replayed only when the PC hasn't saved the sheet since.
- **Saved stamp** (sheet-level; measuring screen and Unfinished tiles): "Saving…", then "Saved hh:mm", or on failure "Not saved · Retry".
  - **NEW (needs a device marker on saves):** when the last save came from the other device, the stamp names it ("Saved on your phone 14:02"). Opening such a sheet within 2 minutes of that save shows a quiet notice with the time. Until the marker exists, the stamp's time alone is the signal (Phase 1 cross-device rule).
- **Loading** shows progress within about 0.4 s of the action (Doherty threshold, N11). Content loads as skeletons in the content's own shape, with no layout shift.
- **Errors** say what happened and what to do, in plain words with no alarm treatment, and keep the page's layout. A miss is never styled as an error.

**Shared phone controls.** These appear on any phone screen when their state applies. Each screen's own controls table repeats the ones it uses.

| Control | Target | Notes |
|---|---|---|
| Connection banner: Try again | ≥44pt tall × ≥88pt wide | Under the header on every screen, the shell screens included. |
| Connection banner: Help | ≥44pt tall × ≥64pt wide | Opens Phone connect (6b). |
| Inline Retry, in a page or tile error | ≥44 × 44pt | |
| Toast action (Undo, Go back, Return, Retry) | ≥44 × 44pt | |
| Any bottom sheet: Close | 44 × 44pt | Top right of every sheet: More, the strip sheet, Sort, a row's ⋯ sheet, Compare graders. Esc also closes. |
| Any bottom sheet: scrim (tap to close) | full width × ≥44pt (the whole area above the sheet) | Every sheet's maximum height leaves at least 44pt of scrim. |

### Words: voice, tone and shared copy (Phase 5)

Final wording for every screen. Each screen's own **Copy (Phase 5)** block follows its States table and supersedes any quoted placeholder label above it where they differ. Sources: Podmajersky (voice stays constant, tone moves with the moment), Yifrah (an error says what happened, why, and how to fix it), Redish (front-load; readers scan), Metts and Welfle (the words are the interface), Nielsen #2, #4, #9.

**Voice: four attributes**

| Attribute | It is | It is not | Sounds like |
|---|---|---|---|
| **Plain** | Short words, the Bench's own labels, one idea per sentence, the important part first. | Jargon (sheet, ceiling, tolerance, detect), clever names, headings that need decoding. | "Confirm card". "Next scan". |
| **Exact** | Numbers with units; every margin measured against the 10 line; says "approximate" where it is. | "Borderline", "close", "about right", rounding a near-line number up. | "0.30 mm before the 10 line". |
| **Calm** | The same even footing for a 10, a miss and an error. States the fact and the next step. | Exclamation marks, alarm words, blame ("you failed to"), sorry-talk. | "PSA 9 on centering. 0.10 mm past the 10 line." |
| **Warm, lightly** | A soft word of gladness at a 10 and at "all done". The sweetness lives in the look, not in extra words. | Puns, emoji, baby talk, aphorisms, em-dash flourishes, praise that makes a miss feel smaller. | "Lovely. Card 3 is a PSA 10 on centering." |

**Tone map** (same voice, different register; Podmajersky)

| Moment | Reader's state | Tone | Rules | Sample |
|---|---|---|---|---|
| Measuring (live) | Focused, hurried (20 s loop) | Terse. Numbers first. | Labels and numbers only; no sentences in the verdict except the margin line. | "Centering 51.9 / 48.1 · PSA 10 · 0.30 mm before the 10 line" |
| A 10 | Pleased | Glad, brief, one soft word, once. | Gladness at Confirm only (a toast and the sparkle), never in the live verdict. | "Lovely. Card 3 is a PSA 10 on centering." |
| A miss | Neutral, maybe let down | Even and factual. Margin first. | Same sentence shape as a 10. No apology, no consolation, no "only", "just", "unfortunately". Never styled or worded as an error. | "Card 3 confirmed. PSA 9 on centering." |
| Near the line | Doubtful | Precise, never hedged. | The headline stays a hard line; the margin line carries the nuance. | "Within 0.01 mm of the 10 line" |
| An error | Interrupted, worried about lost work | Steady, three parts: what happened (and whether work is safe), why, how to fix. | No alarm words, no blame, never a dead end, always one action. Layout stays intact. | "Your scans didn't load. Your PC isn't answering. Check it's running, then try again." |
| Empty | Idle, between jobs | Inviting. One route. | Say what is missing, then give the one next step. | "No confirmed cards yet. Measure a card on a scan and press Confirm card. It lands here." |
| Success | Done, moving on | Quiet and short, past tense. | Two seconds, no praise, no emoji. | "Saved 14:02" |
| Leaving or removing | Careful | Neutral and accurate. | State what is kept before what is lost. | "4 cards aren't measured yet. Your progress is saved." |

**Word rules** (apply everywhere)
- **User-facing words are "scan" and "card".** "Sheet" is internal vocabulary only: it never appears on screen ("Next scan", "Unfinished scans", "Stay on this scan", "This scan" in More). The verdict always sits under the label **Centering**, and the grade is always written "PSA 10 on centering" in sentences, so it never reads as a whole-card grade.
- **American spelling** ("centering", "centered", "gray"): the Bench's existing words and PSA's. Sentence case. Digits for numbers. Times as hh:mm, 24-hour, as today. Units are "mm" with a non-breaking space before it.
- **One verb for retry: "Try again"** (everywhere this spec says Retry, the label is Try again). One word for each thing: Confirm card, Re-confirm, Undo changes, Withdraw confirmation, Dismiss, Restore, Show all.
- **Never in product copy:** exclamation marks, emoji, em dashes, "oops", "uh-oh", "error", "failed", "failure", "invalid", "warning", "wrong", "bad", "broken", "crashed", "problem", "fatal", "critical", "unfortunately", "sadly"; and for a card's result never "miss", "fail", "reject", "only" or "just". (A miss is a PSA 9 or lower, said in the same words as a 10.) "Can't" and "didn't" state a fact and are fine.
- **Accessible names carry the same words**, plus whatever a shape or colour carries visually (statuses, the verdict pill, ⇄, ⋯).

**The verdict, final wording** (both devices, Library tile uses the same strings)

| Part | Copy | Notes |
|---|---|---|
| Label | **Centering** | Always present; caps are CSS. |
| Ratio | `51.9 / 48.1` | The worse axis, one decimal, tabular. Judged unrounded. |
| Tag | `L/R` or `T/B` (`T/R`, `L/B` for e-Reader) | Names the worse axis. |
| Pill | `PSA 10` · `PSA 9` · `PSA 8` · `PSA 7` · `Below 7` | Accessible name: "Centering allows PSA 10"; for Below 7, "Centering is below PSA 7". |
| Margin, a 10 | `0.30 mm before the 10 line` | Two decimals, so a 0.02 mm nudge always shows. |
| Margin, anything else | `0.10 mm past the 10 line` | Same line for PSA 9, 8, 7 and below: always the distance to the 10 line. |
| Margin, within rounding | `Within 0.01 mm of the 10 line` | Used when the distance rounds to 0.00 on either side. The pill still says which side (a ratio that shows 55.0 can be a 9). |
| Other companies, line | `BGS 9.5¹  CGC 10¹  SGC n/a  TAG 10¹` + trailing › | Each item is the highest tier that company's front centering line allows. Below a company's lowest tier: `BGS under 9¹`, `CGC under 9¹`, `TAG under 8¹`. **SGC has a defined missing-data state until NEW #17 lands: `SGC n/a`** (no figure, no ¹, because there is nothing to approximate); the footnote says why. Once #17 lands SGC joins the line as `SGC 10¹` / `SGC under 9¹`. Every other item carries ¹ until its threshold is checked against that company's own page. Accessible name: "Other graders, approximate: BGS 9.5, CGC 10, TAG 10. SGC has no figures yet. Opens the comparison." |
| Footnote (under the line) | `¹ Approximate. PSA's line is checked against PSA's own standard. The others aren't yet.` and, while #17 is open, `n/a: The Bench has no SGC figures yet.` | Always shown with the line, never a tooltip. Drop the ¹ from a company only after its threshold is verified, and the SGC sentence once #17 lands; both are copy changes, not layout changes. |
| Both axes | `▸ L/R 56.2 / 43.8 · T/B 52.0 / 48.0` | The worse axis first, with ▸ and weight. |
| Status | `Live · not confirmed` · `Confirmed 14:02` · `Changed since confirmed` | Caps via CSS. **One name for the Changed status: "Changed since confirmed".** Where room is tight (rail, strip, Library tile corner chip) the short form `Changed` is allowed, and its accessible name is always the full phrase. |
| Changed footnote | `Library still shows PSA 10 on centering (confirmed 14:02)` | DESIGN.md's example strings now match (Phase 5 text-only edit), so a sentence never reads as a whole-card grade. |
| Can't be scored | Heading `Can't be scored`. Reason `An edge of this card runs off the scan, so there's nothing to measure against.` Fix `Rescan with a little space around the card. If it was sideways, try Rotate 90°.` | Replaces rows 1 to 4. No pill. |
| Analysing | No words in the numbers; status `Measuring…` | Placeholders per DESIGN.md. |
| Notes: rebuilt edge | `Left edge rebuilt. It ran off the scan, so it's worked out from the right edge and the 63 mm card width. Read L/R as approximate.` | Top or bottom: "88 mm" and "T/B". Sits on that axis. |
| Notes: frame not traced | `The print frame wasn't traced. The frame guides are placed by estimate, so set them by eye.` | |
| Notes: image quality (photos) | `Photo quality may affect this reading. {what was found}. Check the guides closely, or rescan flat.` | The `{what was found}` clauses are the app's existing ones. |

**Compare graders** (dialog on desktop, sheet on phone)
- Title: `Front centering across graders`. Sub: `This card: 51.9 / 48.1 on L/R.` Close: `Close`.
- **Per-grader rows.** One group per company, headed by its full name (`PSA`, `Beckett (BGS)¹`, `CGC¹`, `TAG¹`, `SGC`). Each row reads `{grade} {tier label}` · `Front {line} or better` · `Back {figure} (for reference)` · this card's result against that line: `This card is inside by 0.30 mm` or `This card is past by 0.10 mm`. The tier's one-sentence note from the app follows in `--text-sm`. Every BGS, CGC and TAG group head carries ¹ and its rows read `approximate` in their accessible names; the PSA group carries no marker. The SGC group reads `No figures yet. The Bench doesn't have SGC's centering lines yet.` with no rows (until NEW #17 lands).
- Footnote: `This view covers front centering. Corners, surface and edges aren't assessed, so a tier here is the most centering allows, not a prediction. ¹ Approximate: these companies' centering lines aren't confirmed against their own pages yet, and Beckett has never published one exact table. PSA's line is checked against PSA's own standard.`

**Shared patterns, final copy**

| Pattern | Copy |
|---|---|
| Saved stamp | `Saving…` · `Saved 14:02` · `Saved on your phone 14:02` (on the PC) / `Saved on your PC 14:02` (on the phone) · `Not saved · Try again` · offline: `Not saved · will retry`. The stamp is short by design (header room), so each form carries its why and fix in a second place that shows at the same time: a save that failed while connected adds a note under the header, `Not saved. Your PC didn't accept the save, so these edits exist only on this page. Try again, and keep this page open.` (closing or reloading loses them); offline, the connection banner below is that place, and the stamp's accessible description reads `Not saved. Can't reach your PC. It retries every 5 seconds while this page stays open.` |
| Connection banner (what, why, fix) | `Can't reach your PC since 14:02. It may be asleep or off the Wi-Fi: wake it, then try again. Edits are held, but closing or reloading this page loses them.` Buttons: `Try again`, `Help`. With no held edits the last sentence is dropped. |
| Banner states | Loading `Trying…` · still down `Still can't reach it at 14:05. Check the PC is on and on the Wi-Fi, then try again.` · back `Back online · edits saved` (2 s) |
| Disabled reasons | `Analysing the scan…` · `Pick a side first` (phone) / `Pick a guide first` (desktop) · `Opening card 4` · `Nothing to reset` · `Nothing waiting` · `Nothing to export yet` · `Loading cards` |
| Generic loading | `Loading…` (only where no better word exists); otherwise the verb: `Copying 2 of 5`, `Turning the card…`, `Exporting…`, `Confirming…` |
| Toast limits | At most two lines (about 80 characters on a phone); an action toast keeps its action's word (`Undo`, `Go back`, `Return`, `Try again`). |

**Buttons and labels, master list** (one label per action; ≤ 24 characters unless two-line)
Home · Scan · Library · Open on your phone · Choose from your gallery · Upload more · Unfinished scans · Continue · Dismiss · Restore · Show dismissed (2) · Hide dismissed · Confirm card · Re-confirm · Confirmed 14:02 · Undo changes · Withdraw confirmation · Rotate 90° · Straighten · Flaw overlay · e-Reader card · Reset guides · Re-detect scan · Next scan · Stay · Leave for Unfinished / Library / Home · Stay on this scan · Back to Unfinished scans · Back to Library · Export CSV · Export JSON · Export report image · Show all · Go to Scan · Go to Library · Sort · More · Compare graders · How guides move · Got it · Copy · Copied · Done · Close · Try again · Help · Undo · Go back · Return · Details.

---

### 1. Home

| | Desktop | Phone |
|---|---|---|
| **Purpose** | The hub: show which door to use next, with live counts (N2). | Same. Also confirms the phone is talking to the PC. |
| **Entry** | App start (`127.0.0.1:8787` opens Home); the Cheppy icon on any page; the end of Flow 1 when nothing is left unfinished. | The QR code (Flow 3 success lands here); the Home tab; the end of Flow 1 when nothing is left unfinished. |
| **Primary action** | Scan door. | **Scan door** (one primary). |
| **Exit** | Scan, Library, the Phone connect panel. | Scan, Library, Phone connect (the connection row). |

**Content blocks, desktop (priority order)**
1. **Next-step line:** one sentence chosen from state. Examples: unfinished sheets, with how many are half done; nothing waiting; first run. Journey phase 1: Home's first line says what to do next.
2. **Scan door (primary):** label, one-line purpose, and count. The count gives unfinished sheets and how many are in progress; when only samples exist, it says so.
3. **Library door:** label, one-line purpose, and count. The count gives confirmed cards and the PSA 10s among them.
4. **Open on your phone:** a secondary link to the Phone connect panel. It mirrors the top-bar entry.
5. **Footer details:**
   - The scans folder being read.
   - The learning note ("tuned from N confirmed cards") with a **Details** disclosure, opened by click or Enter, listing the current tuned numbers. This replaces today's hover-only tooltip.

**Content blocks, phone (priority order)**
1. **Connection row:** whether the phone is connected to the PC. Tapping it opens Phone connect.
2. **First-arrival notice:** shown once after arriving from the QR (Flow 3 success); says the phone is connected.
3. **Next-step line**, as on desktop.
4. **Scan door (primary)**, then the **Library door**. Both are full-width, stacked in the lower half of the screen so they sit in the thumb zone (Fitts).
5. **Learning note** disclosure, collapsed.
6. Tab bar.

**Phone controls**

| Control | Target | Notes |
|---|---|---|
| Scan door | full width × ≥88pt | Primary. |
| Library door | full width × ≥88pt | |
| Connection row | full width × 44pt | Opens Phone connect. |
| First-arrival notice: close | 44 × 44pt | |
| Learning note: Details | full width × 44pt | Disclosure, not a tooltip. |
| Connection banner: Try again / Help | ≥88 × 44pt / ≥64 × 44pt | Shown when the PC is unreachable. |
| Tab bar items | ⅓ width × 49pt | |

**States**

| State | Desktop | Phone |
|---|---|---|
| Loading | Doors draw at once; counts show as fixed-width placeholders and fill in. No words, so the layout doesn't shift while counts arrive. | Same. The connection row reads "Connecting". |
| Success | Both counts and the next-step line are shown. | Same, plus the connected row; the first-arrival notice shows once. |
| Error | Server stopped while the page was open: the connection banner appears; doors stay usable; counts read as unknown, not zero. | PC unreachable: the connection banner appears. If nothing has loaded yet this session, the Phone connect "can't reach" takeover shows instead (6b). |
| Empty | First run: Scan count shows nothing waiting (samples offered if present); Library shows no confirmed cards; the next-step line points to Scan. Counts read "0", never blank. | Same. The Scan door leads to Scan, where adding scans is explained as a PC task. |

**Copy (Phase 5): Home**

| Element | Copy |
|---|---|
| Next-step line (one, by state) | First run: `Add a scan to measure your first card.` · Waiting: `3 scans waiting, 1 started.` (`1 scan waiting.`) · Only samples: `Only sample scans so far. Add your own to begin.` · Nothing waiting: `All caught up. Open the Library, or add more scans.` · **Everything confirmed:** `Everything's confirmed. Your PSA 10s on centering are in the Library.` (with none yet: `Everything's confirmed. None are PSA 10 on centering yet.`) · Counts unknown: `Can't read your counts right now.` |
| Scan door | Label `Scan`. Purpose `Add scans and measure your cards.` Count `3 waiting · 1 started` · none `Nothing waiting` · samples `Sample scans only` · unknown `Count unavailable` |
| Library door | Label `Library`. Purpose `Your confirmed cards, with their centering results.` Count `42 cards · 12 PSA 10 on centering` · none `0 cards · 0 PSA 10 on centering` (the count wraps to two lines in the door on a phone) · unknown `Count unavailable` |
| Secondary link | `Open on your phone` |
| Footer | No folder path (the app can be hosted, where the path means nothing). Learning note `Tuned from 18 confirmed cards` + `Details` (opens `Current tuned numbers`); none yet `Not tuned yet. It learns from the cards you confirm.` |
| Phone connection row | `Connected to your PC` · loading `Connecting…` · down `Can't reach your PC · Help` |
| First-arrival notice | `Your phone is connected. Scans and saves stay on your PC.` Close: accessible name `Dismiss` |
| Error (banner) | The shared connection banner. Doors stay usable; counts read `Count unavailable`, never 0. |
| Success | The copy is the next-step line and the counts above. There is no toast by design: the page is itself the confirmation, and a toast on arrival would be noise. |
| Empty | The first-run line above; counts read `0`, never blank. |

---

### 2. Scan

| | Desktop | Phone |
|---|---|---|
| **Purpose** | Bring new scans in, or go to the ones waiting. | Go to the scans waiting. Adding scans is shown and explained as a PC task in v1 (phone photos belong to the later iOS app). |
| **Entry** | Top bar Scan; Home's Scan door. | Scan tab; Home's Scan door. |
| **Primary action** | Choose from your gallery. | **Unfinished scans door** (one primary). In the empty state the door is **hidden**, replaced by a short non-interactive note that nothing is waiting, and **Go to Library** takes the primary slot. This follows the rule that an old primary is hidden, not demoted. |
| **Exit** | Unfinished scans (automatically after an upload, or by its door). | Unfinished scans. |

**Content blocks, desktop (priority order; also top to bottom)**
1. Page title.
2. **Choose from your gallery (primary).**
   - The whole block is a drop target and also opens the file picker (click, Enter or Space).
   - It says what it accepts (images, TIFF) and that files are copied into `uploads/` and never leave the PC.
3. **Unfinished scans door:** count, plus the newest three sheet thumbnails so the user recognises them (Nielsen #6).

**Content blocks, phone (priority order; also top to bottom)**
1. Page title.
2. **Unfinished scans door (primary):** count and the newest three thumbnails. In the empty state it is hidden, with the nothing-waiting note and Go to Library in its place.
3. **Choose from your gallery, unavailable:** shown, not hidden (responsive doctrine: adapt, don't amputate). It is a non-interactive block saying scans are added on the PC.
4. Tab bar.

**Phone controls**

| Control | Target | Notes |
|---|---|---|
| Unfinished scans door | full width × ≥88pt | Primary. |
| Choose from your gallery block | full width × ≥88pt | Disabled, with the reason on its face. Not a button, but sized like one so the layout matches the desktop. |
| Empty state: Go to Library | full width × 52pt | Primary only in the empty state, which hides the door. |
| Connection banner: Try again / Help | ≥88 × 44pt / ≥64 × 44pt | Shown when the PC is unreachable. |
| Tab bar items | ⅓ width × 49pt | |

**States**

| State | Desktop | Phone |
|---|---|---|
| Loading | Count placeholder. While uploading, the drop zone shows file count and progress, then the user lands on Unfinished scans with the new sheets at the top. | Count placeholder. |
| Success | Upload done: lands on Unfinished scans; a toast gives how many scans were added. | The door shows the count. |
| Error | Some files aren't images: they are skipped and the note says how many; the rest still upload. Upload failed (server): an inline note with Retry; the picked files are held while the page stays open. | PC unreachable: the connection banner appears. |
| Empty | Nothing waiting: the Unfinished door says so and is disabled with that reason. Choose from your gallery stays the primary. | Nothing waiting: the door is hidden and a note says nothing is waiting; **Go to Library** is the one primary. |
| Drag-over (desktop only) | A file dragged over the drop zone marks it as ready. Non-file drags are ignored. | N/A: no drag and drop on a phone. |

**Copy (Phase 5): Scan**

| Element | Copy |
|---|---|
| Title | `Scan` |
| Drop block (desktop, primary) | Label `Choose from your gallery`. Line 1 `Pick scans or photos, or drop them here. JPG, PNG and TIFF work.` Line 2 `They're copied into uploads/ on this PC and never leave it.` |
| Drag-over | `Drop to add 3 scans` (unknown count: `Drop to add scans`) |
| Uploading | `Copying 2 of 5` |
| Unfinished scans door | Label `Unfinished scans`. Count `3 waiting` plus the newest three thumbnails. Empty (desktop, disabled with its reason): `Nothing waiting` |
| Phone: unavailable block | Label `Choose from your gallery`, reason on its face: `Available on your PC. Open the Bench there, pick your scans, and they'll show up here.` |
| Phone: empty | `Nothing waiting. Add new scans on your PC.` Primary `Go to Library` |
| Success | Desktop: toast on landing in Unfinished scans, `5 scans added` (`1 scan added`). Phone: the door's count line, `3 waiting`, is the copy. No toast by design: the phone adds no scans in v1 and the count is the state. |
| Error: some files not images | `2 files weren't added because they aren't images. The other 3 were. Pick image files (JPG, PNG or TIFF) for the rest.` |
| Error: upload didn't finish | `Your scans weren't added. Your PC stopped answering while they copied. Your files are still picked here: check the Bench is running, then try again.` Button `Try again` |
| Error: PC unreachable (phone) | The shared connection banner. |

---

### 3. Unfinished scans

| | Desktop | Phone |
|---|---|---|
| **Purpose** | Pick up a sheet that isn't finished and see each sheet's state at a glance (N8). | Same. |
| **Entry** | Scan's door; after an upload; "Back to Unfinished scans" from the measuring screen; after leaving a sheet; Next scan when nothing else is waiting. | Scan's door; Back ("Unfinished") from the measuring screen; after leaving a sheet. |
| **Primary action** | **Continue.** Opens the sheet worked on most recently, or else the newest, on its first card still to do. In the empty state, Choose from your gallery takes its place. | **Continue** (one primary), sticky above the tab bar. In the empty state Continue is hidden, since nothing is left to continue, and **Go to Library** is the one primary. |
| **Exit** | Measuring screen; the Home icon. | Measuring screen; tab bar. |

**Content blocks, desktop (layout order, top to bottom).** Priority: sheet tile grid, then Continue, then summary, then Upload more and Show dismissed.
1. **Page head:**
   - Title.
   - Summary: number of sheets, how many are in progress, how many finished sheets went to the Library.
   - **Continue** (primary), naming its sheet.
   - **Upload more** (secondary; opens the file picker).
2. **Sheet tile grid**, with just-uploaded sheets first, then newest. Each tile shows:
   - Thumbnail.
   - Name, truncated in the middle so the date or number at the end survives; the full name shows on focus and in the measuring screen.
   - State: New, Analysing, Started, "2 of 4 done", Sample, or Can't load.
     - **Analysing** shows while the sheet's thumbnail is being built or the sheet is being detected (just uploaded, or a re-detect running on the other device). The tile can still be opened; the measuring screen then shows its own analysing state.
   - Saved time.
   - Source: uploaded, scans folder, or sample.
   - **Dismiss**, always visible, not hover-only.
3. **Show dismissed (N):** a toggle that reveals the dismissed tiles, each with **Restore**.

**Content blocks, phone (layout order, top to bottom).** Priority: sheet list, then Continue, then header and summary, then Show dismissed.
1. Header: back to Scan (top left), title, summary.
2. **Sheet list**, single column (two columns in landscape). Each row has thumbnail, name, state, saved time and a **⋯** button with Dismiss or Restore. There is no swipe-only action.
3. Show dismissed (N) row.
4. **Continue** (primary), sticky above the tab bar.
5. Tab bar.

Upload more does not appear on the phone (upload is a PC task); the empty state says so.

**Phone controls**

| Control | Target | Notes |
|---|---|---|
| Back to Scan | ≥44 × 44pt | Top left. |
| Sheet row (open) | full width × ≥72pt | |
| Row ⋯ (Dismiss / Restore) | 44 × 44pt | Opens a two-item sheet; items are full width × 48pt. |
| Show dismissed row | full width × 44pt | |
| Continue | full width × ≥52pt | Primary. |
| Toast Undo | ≥44 × 44pt | After Dismiss. |
| Tile Retry (image won't load) | ≥44 × 44pt | Inside the failed row only. |
| List Retry / connection banner: Try again / Help | ≥88 × 44pt; ≥88 × 44pt / ≥64 × 44pt | When the list can't load. |
| Empty state: Go to Library | full width × 52pt | Primary only in the empty state, in Continue's slot. |
| Tab bar items | ⅓ width × 49pt | |

**States**

| State | Desktop | Phone |
|---|---|---|
| Loading | Tile skeletons in the grid shape. Thumbnails build on demand, each with a placeholder. | Row skeletons. |
| Success | Grid with a state on every tile; just-uploaded tiles are marked. Dismiss shows an Undo toast; Restore is instant. | Same. |
| Error | List can't load: banner plus Retry, layout intact. One sheet's image won't load: that tile shows a note and Retry; the others are unaffected. | Same, using the connection banner when the PC is unreachable. |
| Empty | Everything's done: says so. Choose from your gallery is primary, with Library as secondary (Flow 1 Empty). Show dismissed stays if any exist. | Everything's done: says new scans are added on the PC. **Go to Library** is the one primary. |

**Copy (Phase 5): Unfinished scans**

| Element | Copy |
|---|---|
| Title and summary | `Unfinished scans` · `4 scans · 1 started · 2 finished` |
| Continue (primary) | Label `Continue`, second line the scan and card: `scan_0042 · card 3` (name middle-truncated) |
| Upload more (desktop) | `Upload more` |
| Tile state chips | `New` · `Analysing` · `Started` · `2 of 4 done` · `Sample` · `Can't load` |
| Tile meta | `Saved 14:02 · Uploaded` · source words `Uploaded`, `Scans folder`, `Sample` |
| Dismiss / Restore | `Dismiss` · `Restore` · rows `Show dismissed (2)` / `Hide dismissed` |
| Toasts | After Dismiss `Dismissed scan_0042` + `Undo` · after Restore `Restored scan_0042` |
| Phone row ⋯ | Accessible name `More for scan_0042`; items `Dismiss` / `Restore` |
| Phone back | Accessible name `Back to Scan` (label shows `Scan`) |
| Loading | Skeletons, no words by design: they hold the layout while the list loads, and a status line would only flash. |
| Success | The grid with a state on every tile; just-uploaded tiles carry `New` |
| Error: list | `Your scans didn't load. Your PC isn't answering. Check it's running, then try again.` Button `Try again` (phone: the shared connection banner) |
| Error: one tile | `Image won't load. The file may have moved. Try again, or check the folder.` Button `Try again` (quiet, inside the tile) |
| Empty (desktop) | `Everything's done.` `No scans are waiting. Add more, or see your confirmed cards in the Library.` Primary `Choose from your gallery`, secondary `Library` |
| Empty (phone) | `Everything's done.` `Add new scans on your PC.` Primary `Go to Library` |
| Empty, never any scan | `No scans yet.` `Add some to get started.` (desktop primary `Choose from your gallery`; phone primary `Go to Library`) |

---

### 4. Measuring screen

| | Desktop | Phone |
|---|---|---|
| **Purpose** | Check one card's eight guides and lock its centering verdict, then move to the next card. The card is the visual dominant. | Same, by thumb, with guides placeable to 0.02 mm. |
| **Entry** | Continue or a tile in Unfinished scans (opens the first card still to do); Next scan; a Library tile (that card, confirmed, saved guides; Flow 4); a rail item; a deep link `#/sheet/<path>/<n>`. | Same, without a top bar. |
| **Primary action** | Confirm card. In the sheet-complete state, Next scan in the stage banner; Confirm then shows its Confirmed state in a different column. | **Confirm card** (one primary). In the sheet-complete state, the sheet-complete panel covers the dock and Confirm, and its own primary is Next scan, so only one is ever visible. In the sheet error state there is no card to confirm, so Confirm is hidden and Retry is the one primary. |
| **Exit** | "Back to Unfinished scans" or "Back to Library", keeping the Library's filter and sort (N14); Next scan; the Home icon. Each goes through the Leave step when needed (4.0). | Back (top left, naming Unfinished or Library); Next scan. Each goes through the Leave step when needed. |

#### 4.0 Shared behaviour (both devices)

**Verdict block, in visual priority order.** Phase 4 must keep this order (DW-4.5).
1. **Ratio + grade.**
   - The ratio is the worse axis, shown to one decimal. The judgement is made on the unrounded value, so a ratio that displays as 55.0 can still be a 9.
   - The grade is the PSA centering ceiling.
   - A tag names the worse axis: L/R or T/B (T/R or L/B for an e-Reader card). This fixes mock-review Minor 7.
   - The block is headed "Centering", so it never reads as a whole-card grade.
2. **Margin line:** distance to the PSA 10 line on the worse axis, in mm. It says inside or past the line, and names the 10 line every time (mock-review Minor 8). It stays about the 10 line for every grade.
3. **Other companies:** BGS, CGC, SGC and TAG on one line. Each is marked approximate until verified (plan constraint). The line opens **Compare graders**, the existing detail view.
4. **Both axes:** L/R and T/B ratios, with the worse one marked by weight and position as well as colour.
5. **Status:**
   - **Live:** unconfirmed; it updates as guides move.
   - **Confirmed hh:mm:** after Confirm.
   - **Changed since confirmed:** a confirmed card has been edited. The live values show, but the confirmed record still stands until the user re-confirms, undoes the changes, or withdraws it (see "Confirmed record stands" below). This replaces today's silent un-confirm and is also the provisional cue from mock-review Minor 8.
6. **Notes**, only when they apply:
   - Rebuilt edge: that axis is inferred from the 63 × 88 mm size. The note sits on that axis.
   - Frame not traced: the guides were parked by estimate.
   - Image quality: shown for photos, with what to do.

**Verdict behaviour.**
- Numbers use tabular figures, keep their width, and never animate while guides are being adjusted.
- When a grade flips 10 ↔ 9 during nudging, the text changes instantly. **The PSA 10 celebration plays only at Confirm**, once, and never over the card or guides. With reduced motion it is a static state.
- A miss is calm and carries no error treatment.

**Card statuses (rail and strip).** Each status is shown by shape plus text (the accessible name on the phone), never by colour alone.

| Status | Meaning |
|---|---|
| Not checked | Measured automatically, not yet confirmed. |
| Needs guides | The frame couldn't be traced; place the guides by eye. |
| Rebuilt edge | An edge was inferred. |
| Confirmed | With its grade. |
| Changed | Confirmed, then edited and not yet re-confirmed. It is still in the Library under its confirmed grade. |
| Can't be scored | The card is cut off by the scan edge. It is skipped by auto-advance and excluded from "done" counts (Flow 1). |
| Current | Marker for the card on screen. |

**Progress** reads "N of M done", where M counts only scorable cards.

**Confirm card and auto-advance (NEW: today Confirm does not advance).**
1. **Confirm card** saves the card's confirmation. The button shows progress within 0.4 s.
2. On success:
   - The verdict turns Confirmed (with the PSA 10 moment, or calm for a miss).
   - The card's rail or strip item turns Confirmed with its grade. That mark persists, so the success stays visible well past 2 s.
3. **When entered from Scan:** 800 ms later the next unfinished card opens. Can't-be-scored cards are skipped, and after the last card it wraps back to any earlier card still to do. A toast names the card just confirmed and its grade, with **Go back**.
   - **Go back** re-opens the card just confirmed, still Confirmed; it does not undo the confirmation.
   - Leaving that card again doesn't re-trigger auto-advance; the user moves on by the strip, or by confirming again after an edit.
4. **When entered from Library:** no auto-advance. The card stays, Confirmed, and Back returns to the Library (Flow 4).
5. **Double-tap guard:** from the press until 400 ms after the next card renders, Confirm is disabled, and its reason is shown ("Opening card 4"). A second tap can't confirm a card nobody has looked at.
6. **On an unchanged confirmed card**, the Confirm slot shows the Confirmed state with its time and **is not pressable**.
   - It is not a toggle (user decision, 2026-11-17, replacing today's press-again-to-un-confirm).
   - Withdrawing a confirmation lives only in More (phone) or the sheet menu (desktop), with an Undo toast.
   - On a Changed card the slot reads **Re-confirm**.
7. **No toggle, so no withdraw by double-tap.** After Confirm the button becomes the non-pressable Confirmed state, so a second tap does nothing, on every path, Library included. The auto-advance guard (item 5) still covers the Scan path. This replaces the earlier 600 ms toggle guard.

**Confirmed record stands until the user decides (NEW; replaces today's "any edit un-confirms").** A confirmed card can never leave the Library unless the user knowingly chooses it.
- **User-approved, 2026-11-17:** this rule (Decision 14, NEW #15) is a deliberate exception to the plan's frozen-behaviour constraint. On the same date the user also decided that the Confirmed button is not a toggle (item 6 above).
- **What makes a card Changed:** any edit to a confirmed card (drag, nudge, straighten, Rotate, Reset, the e-Reader toggle) makes it **Changed since confirmed**.
- **Its confirmed record does not change:** the Library entry, its grade in the filters, and its calibration row all stay exactly as they were.
- **A snapshot of the confirmed state** (guides, angle, orientation, e-Reader) is saved with the sheet. The choice therefore survives a reload, a lost connection, or opening the card on the other device.
- **While Changed:**
  - The verdict shows the live values with the Changed status.
  - The Confirm slot reads **Re-confirm** (primary).
  - The rail or strip shows the Changed status.
  - The Library tile shows a Changed mark and still filters under its confirmed grade.
- **Three explicit outcomes; there is no other:**
  - **Re-confirm:** the live values become the confirmed record, replacing the earlier one, as today.
  - **Undo changes:** restores the snapshot; the card is Confirmed exactly as before. A rotated card is turned back on the server. This is the undo for nudges and drags, as one group back to the confirmed state. It is in the sheet menu / More, and in the Changed-card step.
  - **Withdraw confirmation:** the **only** way a card leaves the Library. It lives only in the sheet menu (desktop) and More (phone), and shows an Undo toast. The Confirmed button is not pressable (user decision, 2026-11-17).
- **Changed-card step:** asks before the user leaves a Changed card by any route that can be paused, from **any entry, Library included**:
  - Routes: Back; desktop top-bar links; another card in the rail or strip; Next scan…; sheet-complete actions.
  - It says the card has changed and that the Library still shows its confirmed values.
  - Choices: **Re-confirm** (primary), **Undo changes**, **Stay** (default focus; Esc).
  - After Re-confirm or Undo changes the leave continues, and the sheet-level Leave step follows if it applies.
- **Routes that can't be paused** (system back or swipe-back, closing the tab, reload): the card stays Changed and its record stands, so nothing leaves the Library.
  - After a system back, the destination shows a toast naming the card as changed and not re-confirmed, with **Return**.
  - Reopening the card offers Re-confirm and Undo changes.
- **Unconfirmed cards** are unaffected: no snapshot, no step.

**Sheet complete (N7; mock-review Major 1).** When every scorable card is confirmed, the sheet-complete state appears and the sheet leaves Unfinished scans.
- **Summary:** confirmed count, can't-be-scored count, and number of PSA 10s.
- **Next scan:** sheet-level, and it carries the next sheet's name and card count, so it can't read as "next card". When nothing else is waiting, its slot becomes **Home**, as Flow 1 ends at Home when nothing is left.
- **Secondary:** "Back to Unfinished scans" while other sheets are waiting, so the user can pick a different one; **Library** when nothing is waiting.
- Next scan never sits in the card rail or strip, and never beside Confirm.
- It ignores input for 500 ms after it appears (double-tap guard).

**Leave step (Flow 1; N7).**
- **When it asks:** only when the sheet was entered from Scan and at least one scorable card is still unconfirmed. Leaving to the Library after reviewing one card never asks about the *sheet*. The card-level Changed-card step (above) still asks on every entry, Library included.
- **What triggers it:** Back; desktop top-bar links; "Next scan…" in the sheet menu or More; Home or Library.
- **Content:** how many cards are not measured yet, and that progress is saved. If a save is still failing, it says how many changes aren't saved yet and that they keep retrying while the app stays open.
- **Choices:** **Stay** (primary, default focus, also Esc), and **Leave**, which names the destination; on the Next-scan path, Leave is replaced by Next scan with the sheet's name.
- **System back or swipe-back** (phone, browser) can't be paused. The app navigates and the destination shows a toast: the sheet name, how many cards are not measured, and **Return**.

**Undo (mock-review Major 3; NEW).**
- **Covers:** Reset guides, Rotate 90°, withdrawing a confirmation, and Dismiss. On a confirmed card, **Undo changes** also reverts every nudge and drag back to the confirmed state (above).
- **Restores** the card's previous guides, straighten angle and confirmed flag.
- **Rotate undo** turns the card back on the server and then restores the saved guides.
- **Where:** a toast for at least 6 s, and Ctrl+Z on desktop until the next edit.
- **Why undo and no confirmation dialog:** each of these is reversible, and a dialog would slow the 20 s loop (interaction doctrine: undo for reversible destructive actions).

**Keyboard (desktop; also any phone with a keyboard).**
- **Tab and Shift+Tab** move through the eight guides in this order: Left edge, Left frame, Top edge, Top frame, Right frame, Right edge, Bottom frame, Bottom edge.
- **Arrow keys** nudge the guide 0.02 mm, and **Shift+arrows** 0.2 mm (frozen behaviour). The hint shows only the pair that applies to the active guide.
- **Ctrl+Enter:** Confirm card (NEW).
- **Ctrl+Z:** Undo (NEW).
- **Esc** closes a menu, dialog or sheet.
- The rail is a list with a roving focus: Up and Down move between cards, Enter opens one.

#### 4a. Measuring screen - Desktop

**Layout (about 1000 px and wider; revised 2026-12-01):** no top bar and no sheet header: three columns, card rail · stage · panel, with the sheet header's essentials in the rail head. The stage is the widest column, at least half the viewport width. Between about 640 and 1000 px the rail becomes a horizontal strip above the stage and the panel (280 px) stays on the right.

**Content blocks (by importance, not by position; the sheet header sits at the top of the page)**
1. **Stage (dominant):**
   - The card with its 8 guides: solid = cut edge, dashed = print frame.
   - The **loupe**, docked beside the card on the side away from the active guide: left or right guides put it on the opposite side; top or bottom guides put it below or above. It is aligned with the magnified point, with a leader line, and never sits over the card.
   - Under the loupe, the **nudge buttons** (coarse −, fine −, fine +, coarse +), as today.
   - The image-quality note above the card when it applies.
   - The keyboard hint, showing the arrows for the active axis only.
2. **Panel, top to bottom with no dead gap** (mock-review Minor 9):
   - Verdict block, all 4 lines plus status.
   - **Confirm card**, directly under the verdict.
   - **Active guide readout:** side · line, and its distance from the cut edge in mm.
   - The four border widths (L, R, T, B in mm, tabular).
   - Notes.
3. **Card rail:** every card on the sheet, scrolling, each with thumbnail, "Card N", and status (with grade when confirmed). There is **no Next scan here.**
4. **Sheet header** (built today as the **rail head**: Home icon, `← Scan` / `← Library`, file name, `N cards · 600 dpi`, Re-detect; the rest below is still to come):
   - "Back to Unfinished scans" or "Back to Library": the label names the real destination.
   - Sheet name.
   - "Card 3 of 9 · 5 of 8 done".
   - Saved stamp.
   - **Sheet menu (⋯):**
     - Card items: Undo changes and Withdraw confirmation, shown on a confirmed or Changed card.
     - Sheet items: Re-detect; Export this sheet as CSV, JSON or report image; Next scan… (leave early, shown only when the sheet was entered from Scan).
   - The report image's own design is out of scope; only its entry is placed here.
5. **Adjust group in the panel, under Confirm card** (was a tools row under the stage; moved 2026-12-01 so nothing sits under the card): Rotate 90°; Straighten stepper (− coarse, − fine, angle, + fine, + coarse); Flaw overlay toggle; e-Reader toggle. Then a divider and **Reset guides**:
   - It sits beside Rotate at tertiary weight, below Confirm card and separated from it by the Adjust label.
   - It has Undo (mock-review Major 3).

**Picking a guide with a pointer.**
- Each guide's hit band is **24 px wide** (12 px either side of the line), meeting the desktop pointer-target rule.
  - Where two guides sit closer than 24 px, the bands split at the midpoint and the nearer guide wins, so a band can be narrower there.
  - That case uses the WCAG 2.5.8 "equivalent" exception: Tab selects any guide, and the nudge buttons are full-size equivalents.
- Hover shows the resize cursor and lightly marks the guide a click would pick. This is a preview only; a click does the same without hover.
- A press only aims the loupe. A drag starts after 4 px of movement (frozen behaviour: a wobble must not mark a confirmed card as changed).

#### 4b. Measuring screen - Phone

> **Built 2026-12-01** (portrait, under 640px) as specified below, with these simplifications for now: the strip's done count is a label, not a button, so there is no strip sheet yet; the header has no Saved stamp; the verdict's other-graders line only shows when expanded; the first-use hint (4c, H1–H4) and the connection banner are not built; landscape uses the same portrait stack. The dock's Fine/Coarse and "Controls on the left" are remembered in the browser.

**Portrait layout (layout order, top to bottom).**
- **Priority:** stage, verdict, Confirm card, dock, card strip, header.
- **Height budget (fixed parts):**
  - header 52, verdict 60, strip 52, dock 52, then a **16pt gap**, then Confirm 52;
  - plus 8pt gaps between the other blocks (24);
  - total 308pt.
- **The stage gets the rest:**
  - about 59% of a 390 × 844-class phone with about 750pt usable (home-screen app, or Safari with its toolbars collapsed);
  - about 52% of a 375 × 667-class phone used the same way.
  - With Safari's toolbars expanded the share drops to about 45–50%. The mock checks this on a real phone (mock-review Minor 5).
1. **Header** (44pt plus the top safe area):
   - Back (top left, naming its real destination: "Unfinished" or "Library").
   - Centre: "Card 3 of 9" with the current card's **status in text** (for example "Needs guides"). The sheet name and Saved stamp sit on a second small line.
   - **More (⋯)** at top right.
   - The tab bar is hidden on this screen (N5).
2. Connection banner, only when offline.
3. **Verdict:**
   - At rest it shows **2 lines**: ratio + worse-axis tag + grade, then the margin line.
   - Tapping lines 1–2 (or the expand cue) expands lines 3–4 (other companies, both axes) in place. The stage shrinks while it is open, and any touch on the stage closes it.
   - The other-companies line is its own full-width, at-least-44pt target that opens Compare graders. It is never part of the expand toggle.
   - On phones tall enough that the stage still keeps 55% with line 3 shown, the other-companies line shows at rest.
4. **Stage:**
   - The card is centred, inset at least 16pt from the screen edges.
   - It shows the 8 guides and the loupe (4c).
   - The **active-guide chip** sits in the stage corner away from the active guide and is not interactive. It shows side · line · border mm, plus the switch cue in the two-guides case.
5. **Card strip** (mock-review Major 2):
   - It starts with the "N of M done" count, which is a button. Then it lists **every card on the sheet** (44 × 52pt each): number plus status shape. The accessible name gives the full status, including "Can't be scored".
   - **Status in text:** tapping the count opens the strip sheet, listing every card with its status in words (the legend). The current card's status is also always in text in the header.
   - **Strip sheet:** a bottom sheet with one full-width 48pt row per card (number, thumbnail, status in words; the current card marked), Close, and a scrim. Tapping a row opens that card and closes the sheet; leaving a Changed card first goes through the Changed-card step. It shares the More sheet's maximum height and scrolls under a fixed header.
   - The current card is marked and kept in view.
   - When cards overflow, an edge fade and a **"+N" chip** show how many are out of view.
   - There is **no Next scan in the strip.**
6. **Dock**, a single row of 52pt: **[Fine | Coarse] [−] [⇄] [+]**.
   - **Handedness:** by default the arrows sit under the right thumb. A "controls on left/right" choice in More mirrors the row, and is saved per device in browser storage (NEW).
   - **The arrow buttons stay in fixed positions** ("decrease", left or up, is always the outer-left of the pair). The glyphs change with the active guide's axis: ◀ ▶ for a vertical guide, ▲ ▼ for a horizontal one.
   - Only the two arrows that apply are shown. Fixed places keep muscle memory (Fitts), and the glyph carries the direction (Norman mapping).
   - **Width:** segments 60pt each; −, ⇄ and + 64pt each; 8pt gaps. That makes 336pt, which fits a 375pt-wide phone with 16pt gutters (343pt available).
7. **Confirm card** (primary): full width, 52pt, above the bottom safe area, with a **16pt gap** above it so a fast tap on − / ⇄ / + can't land on it. Nothing destructive sits beside it. On a Changed card it reads Re-confirm.

**More sheet (bottom sheet; focus is trapped; closed by Close, the scrim, or Esc).**
- **Size:** at most the usable height minus a 44pt scrim. Its header (title and Close) stays fixed while the groups scroll. In landscape this keeps every item reachable.
- **Groups** are headed, divided, and in this order (Hick; Gestalt common region):
  1. **This card:**
     - Rotate 90°
     - Straighten guides: switches the dock into straighten mode. The step toggle becomes 0.05° / 0.5°, the arrows rotate the guides, and ⇄ becomes **Done**.
     - e-Reader card (toggle)
     - Compare graders
     - Undo changes (on a Changed card)
     - Withdraw confirmation (on a confirmed or Changed card)
  2. **View:** Flaw overlay (toggle); Controls on left/right.
  3. **This sheet:** Re-detect sheet; Export this sheet (CSV, JSON, report image); Next scan… (only when the sheet was entered from Scan; goes through the Leave step).
  4. **Help:** How guides move (shows the first-use hint again; 4c, H1–H4).
  5. A divider, then **Reset guides**, last and set apart, with Undo.

**Landscape (supported, not preferred: the card is height-limited and smaller).**
- **Stage:** the full usable height, on the side away from the dominant hand.
- **Side column** on the dominant-hand side, **320pt wide** plus that side's safe-area inset, with 8pt inner padding (304pt of content). Top to bottom:
  1. **Header row (52pt):** Back (44 × 44pt, naming its destination); "Card 3 of 9" with the sheet name and the Saved stamp on a second small line; More ⋯ (44 × 44pt). Every header control from portrait is kept; nothing is dropped.
  2. Verdict (2 lines; tap to expand).
  3. Card strip (52pt; it scrolls inside the column, with the "+N" chip).
  4. Dock row (52pt). In landscape: segments 56pt each; −, ⇄ and + 56pt each; 8pt gaps. That is 304pt, which fits the column exactly. Every target stays above 44pt.
  5. Confirm card (full column width × 52pt).
- **Height budget:** 52 + 60 + 52 + 52 + 52, plus four 8pt gaps, makes 300pt. That fits a 390pt-tall phone in landscape (about 360pt usable).
- **Below about 330pt of usable height:** the strip collapses into one 44pt row showing "Card N of M · N of M done" and the "+N" chip. Tapping it opens the full strip as a sheet with every card's status, so no status is lost.
- **Below about 292pt** (after the collapse): the verdict keeps line 1 at rest, and the margin line moves into the expand. If the column still overflows, it scrolls vertically, with Confirm pinned at its bottom.
- **The expanded verdict in landscape** opens as an overlay over the top of the stage, so it never pushes Confirm out of the column.
- **Connection banner (landscape):** spans the top of the stage, which shrinks to make room. It never pushes the side column off-screen.
- Left and right safe-area insets apply.
- The pick and loupe rules in 4c are unchanged.

**Phone controls**

| Control | Target | Notes |
|---|---|---|
| Back | ≥44 × 44pt | Top left; names its origin. |
| More (⋯) | 44 × 44pt | Top right. |
| Saved stamp: Retry | ≥88 × 44pt | Only in its error state. |
| Verdict (expand / collapse) | full width × ≥60pt | Disclosure. |
| Stage side regions (guide pick + drag) | each region ≥100 × ≥100pt on a 390-wide phone (a triangle between the card diagonals) | See 4c. No pick depends on hitting a band narrower than 44pt. |
| Line switch ⇄ | 64 × 52pt | Resolves the two-guides case. |
| Nudge − / + | 64 × 52pt each | Hold repeats (NEW). |
| Step toggle Fine / Coarse | 60 × 52pt per segment | |
| Card strip items | 44 × 52pt | |
| Strip "+N" chip | 44 × 44pt | Scrolls the strip to the hidden cards. |
| Confirm card | full width × 52pt | **Primary.** |
| More sheet rows (including "How guides move") | full width × 48pt | Toggles are the whole row. |
| More sheet Close | 44 × 44pt | |
| More sheet scrim (tap to close) | full width × ≥44pt (the whole area above the sheet) | |
| Straighten mode Done (in the ⇄ slot) | 64 × 52pt | |
| Compare graders Close | 44 × 44pt | |
| Sheet-complete: Next scan (or Home) / secondary (Unfinished or Library) / Stay on this sheet | full width × 52pt; full width × 48pt; 44 × 44pt | Next scan, or Home, is primary. |
| Leave step: Stay / Leave | full width × 52pt each | Stay is primary. |
| Stage error: Retry / Back | full width × 52pt; ≥44 × 44pt | Shown when the sheet won't load or detect. Retry is primary in that state, because Confirm is hidden while there is no card. |
| First-use hint: Got it | full width × 48pt | Inside the hint card (4c, H1–H4). |
| Collapsed strip row (short landscape) | full width × 44pt | Opens the strip sheet. |
| Strip sheet: card row | full width × 48pt | Card number, thumbnail and status in words; opens that card. |
| Strip sheet: Close | 44 × 44pt | |
| Strip sheet: scrim (tap to close) | full width × ≥44pt (the whole area above the sheet) | |
| Toast action (Undo, Go back, Return, Retry) | ≥44 × 44pt | |
| Connection banner: Try again / Help | ≥88 × 44pt / ≥64 × 44pt | |
| Other-companies line (opens Compare graders) | full width × ≥44pt | Its own target, separate from the verdict expand toggle. The toggle covers lines 1–2 and the expand cue only. |
| Strip count "N of M done" (opens the strip sheet) | ≥64 × 52pt | The strip sheet lists every card with its status as text, so it doubles as the legend. |
| Changed-card step: Re-confirm / Undo changes / Stay | full width × 52pt; full width × 48pt; full width × 48pt | Re-confirm is primary (4.0). |

#### 4c. Phone: picking, moving and magnifying a guide

On a phone-sized card a millimetre is about 4–5pt, so on each side the cut edge and the print frame usually sit **within one thumb-width (44pt) of each other**. The model therefore never asks a thumb to hit a line. It splits the 8-way pick into an easy 4-way pick (which side) and a binary choice (which line on that side): Hick's law (1952) and Fitts's law (1954).

**Picking**
- **P1 Side by region.** The card's two diagonals, extended to the stage edges, divide the stage into four side regions.
  - A touch-down anywhere in a region targets that side, including in the margin outside the card.
  - Each region is far deeper than 44pt, so the side is never ambiguous.
- **P2 Line within the side. Selection is sticky to the side.**
  - **Touch on a side that is not yet active:** that side becomes active, with the line nearer the touch.
    - A thumb resting deep inside the card is nearer the print frame, so the frame is picked. The active-guide chip then shows the ⇄ cue whenever the two lines on that side sit within 44pt of each other (two guides within a thumb-width, the usual case on a phone).
  - **Touch anywhere in a side that is already active,** at any distance from the lines: the **active line stays active**. A touch never re-picks the line within an active side.
    - So the user can choose the cut edge once (with ⇄) and then hold it from anywhere in that side's region, clear of the line. P6 relies on this.
  - **Changing the line within the active side:** only ⇄ does it (P3).
    - Picking another side and later returning is a new side pick under the first rule above, not a line change within an active side.
- **P3 Line switch ⇄** (dock) swaps between the cut edge and the print frame on the active side.
  - It is always available, and it is the only way to change the line within an active side. That makes it the one control that settles the two-guides case.
  - "Tap again to switch" was rejected: a second tap must stay free to re-aim the loupe (P5).
- **P4 Feedback before anything moves.** Within 100 ms of touch-down:
  - The picked guide takes the active-guide treatment, keeping its outline.
  - The chip names it.
  - The loupe shows both lines of that side with the active one marked.
  So the user sees which line they hold before any movement.
- **P5 Tap = select and aim.** A tap without movement selects (per P1–P2) and aims the loupe at the touch's position along the guide. This keeps the existing "loupe follows the clicked point" behaviour. Nothing moves.

**Moving**
- **P6 Relative drag.**
  - Movement of 8pt or more from touch-down starts a drag of the active guide. That is the guide P2 leaves active at touch-down: the same line when the side was already active, or the nearer line on a newly picked side.
  - The guide moves by the **change** in the finger's position along its own axis, 1:1 in stage pixels. It never jumps to the finger. Because P2 keeps the line, the thumb can rest anywhere in the side region, clear of the line, and the line is never under the thumb.
  - Movement across the other axis is ignored.
  - The existing limits still apply (the frame can't cross the cut edge; minimum gaps).
  - The edit saves about 1.2 s after the user stops, as today.
- **P7 Nudge.**
  - − and + move the active guide by the step: Fine 0.02 mm or Coarse 0.2 mm.
  - Press-and-hold repeats after 400 ms at about 8 steps a second, stopping at a limit (NEW).
  - Fine is the default each time a sheet opens.
- **P8 Other fingers.** While dragging, a second touch is ignored. A pinch on the stage does nothing, because the stage takes all touches and never scrolls the page. Page zoom still works everywhere outside the stage (WCAG 1.4.4).
- **P9 Card near the screen edge.** The card is inset at least 16pt plus the safe areas, and each side region runs to the stage edge. A guide sitting on the card's outer edge can therefore be held from inside the card.
- **P10 Assistive tech.** Each guide is a focusable, adjustable element named by side, line and border mm. Increment and decrement nudge one fine step (VoiceOver adjustable; keyboard arrows).

**Loupe (phone)**
- **L1 When it shows:**
  - On touch-down on the stage.
  - It stays while a guide is being moved or nudged.
  - It hides 4 s after the last touch or nudge, and on Confirm, card change, or opening More.
  - Any touch or nudge brings it back in the same place.
- **L2 What it shows:**
  - The existing magnification, centred on the point on the active guide level with the touch along that guide.
  - Both lines of the side, the active one marked.
  - A centre tick, and a caption with the guide name and border mm.
  - Phase 4 sizes it, never below 96pt across.
- **L3 Constraints.** Every placement must meet all four. They are anchored on **both** the thumb (touch point T) and the magnified point (M), because with relative drag (P6) the thumb can rest far from the guide.
  - **C1 Thumb clearance:** the loupe's nearest edge is at least 56pt from T, and it is never below T (the hand is there).
  - **C2 Guide clearance:** the loupe lies wholly on one side of the active guide's line, at least 16pt from it. It therefore can never cover M or the stretch of line being adjusted.
  - **C3 Inside the stage**, with an 8pt inset. It never covers the verdict, header, strip, dock or Confirm, so the number that is changing stays visible.
  - **C4 Size:** Phase 4's size first; if nothing fits, retry at the 96pt minimum.
- **L4 Order.** The first candidate that meets C1–C4 wins:
  1. **Beside M, on the thumb's side of the guide**, level with M along the guide, just clear of the line per C2. The eye stays on the line.
  2. **Beside M, on the far side of the guide** from the thumb. This often fits on an inner (frame) guide; the strip between an outer guide and the stage edge is usually too narrow.
  3. **Above T**, centred on its x.
  4. **To the side of T away from the dominant hand**, raised 24pt; then the dominant-hand side.
  5. **Fallback:** the free spot meeting C1–C3 that is nearest M.
- **Why a spot always exists:** every guide sits in the outer part of the card, so the side of the line that holds the card's centre is at least half the card wide or tall, roughly 140–200pt on a portrait phone. That is room for a 96pt loupe outside T's 56pt clearance.
- **L5 Clipping near the edge, and hysteresis.** When the card or the touch is near a stage edge, L4 moves to the next candidate that fits. During a drag the loupe keeps its candidate until that candidate breaks a constraint, with 24pt of hysteresis, so it doesn't flicker between spots.
- **L6 It is not interactive.** Touches pass through it to the stage.
- **L7 Landscape:** same constraints and order. Thumbs come from the sides, so "away from the dominant hand" points towards the stage centre.
- **L8 Nudging with the pad:** with no touch on the stage, C1 has no T and is skipped. The loupe stays put and keeps magnifying M as it moves, re-checking C2 only if the guide moves into it.

**First-use hint (teaches the phone model)**

This exists because the side regions are invisible and relative drag overrides the usual "drag the thing itself" expectation (Jakob's law). Recognition over recall and help (Nielsen #6, #10) call for teaching it in place.
- **H1 When it shows:** the first time a phone (`pointer: coarse`) opens a card with guides. It is a hint card over the lower part of the stage, never over the verdict, dock or Confirm, and the loupe stays usable around it. It makes three points, in words Phase 5 writes:
  1. Tap a side of the card to pick it.
  2. Drag anywhere on that side; the line moves with your finger, not to it.
  3. ⇄ switches between the cut edge and the print frame.
  The ⇄ button is marked while the hint shows. While any touch is on the stage, the hint card hides, so it never covers a line being moved; it comes back on release until it is dismissed.
- **H2 Dismissal:** **Got it** (full width × 48pt), or the first completed drag (the user has done it, so the hint goes on its own). Both record the hint as seen on this device, in browser storage. If storage is blocked, it shows once per visit.
- **H3 Recall:** **How guides move** in the More sheet shows it again at any time.
- **H4 Ongoing cue:** after dismissal, the active-guide chip keeps the ⇄ cue whenever the two lines of the active side sit within 44pt (P2).
- **Desktop counterpart:** the keyboard hint (4a).

#### 4d. Interactive states (both devices)

Columns are the 8 states.
- **Hover is desktop-only** (`hover: hover`). On the phone, every hover cell is **N/A: touch has no hover**, and nothing on this screen is reachable only by hovering.
- **Focus** means the visible focus ring for keyboard, switch access and VoiceOver focus. Ring spec: Phase 4.
- **"Busy"** below means the sheet is analysing, a card is restoring, or a rotate is running. During busy, every card control is disabled, and the stage gives the reason.

| Element (where) | Default | Hover (desktop only) | Focus | Active | Disabled | Loading | Error | Success |
|---|---|---|---|---|---|---|---|---|
| **Guide ×8** (stage; both) | Thin line; solid = cut edge, dashed = print frame; outlined to read on any border. | Resize cursor; the guide a click would pick is lightly marked. | Ring on the guide's handle; it becomes the active guide; the readout or chip names it. | Selected or being dragged: active-guide treatment, outline kept; loupe on it. | Busy; Can't be scored (drawn but not movable; reason in the stage). | N/A: moving a guide is local and instant. The save that follows shows on the Saved stamp. | At a limit (the frame can't cross the edge): the guide stops and the readout says it can't go further. No error styling. | N/A: a guide has no completion. Success belongs to Confirm and the Saved stamp. |
| **Stage pick surface** (phone) | Card shown; side regions invisible (the first-use hint teaches them). | N/A: touch has no hover. | N/A: not a focus stop. Keyboard and VoiceOver reach the guides directly. | Touch-down picks (P1–P2) and the loupe shows; movement drags (P6). | Busy; Can't be scored (touches do nothing; reason shown). | N/A: picking and dragging are local, with nothing to wait for. | N/A: every touch lands in some side region, so there is no failed pick. | N/A: the result shows in the guide and verdict, not on the surface. |
| **Line switch ⇄** (phone dock) | Shows the line it switches to (solid or dashed shape); its accessible name says which. | N/A: touch has no hover. | Ring. | Pressed: swaps the line; chip and loupe update. | No guide active yet (reason: pick a side); busy. | N/A: the swap is local and instant. | N/A: a side always has both lines, so an enabled switch always succeeds. | N/A: the swapped guide is the feedback, so no separate success state. |
| **Nudge buttons** (desktop: 4 under the loupe; phone: − / + in the dock) | Glyphs for the active guide's axis; step shown. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Pressed: one step; holding repeats (phone NEW; desktop keys auto-repeat). | No active guide; at a limit (that direction only); busy; Can't be scored. | N/A: a step is local and instant. | N/A: limits show as disabled, not as errors. | N/A: guide, readout and loupe show the change. |
| **Step toggle Fine / Coarse** (phone dock; desktop has no toggle because Shift and the separate fine/coarse buttons do this) | Fine selected. | N/A: phone-only control, and touch has no hover. | Ring on the segment. | Pressed: the selection moves; chip shows the step. | No active guide; busy. | N/A: a local setting. | N/A: choosing a step can't fail. | N/A: the selected segment is the feedback. |
| **Confirm card** (panel; phone bottom) | Primary; enabled on a scorable, unconfirmed card. On a Changed card it reads **Re-confirm**. | Emphasis. | Ring; Ctrl+Enter from anywhere on the screen (NEW). | Pressed. | Busy; Can't be scored (reason); auto-advance guard until 400 ms after the next card renders ("Opening card 4"); **Confirmed (unchanged)**: not pressable, showing the Confirmed state and its time as the reason; withdrawing is in More / the sheet menu (user decision, 2026-11-17). | Saving: progress within 0.4 s; same width; can't be pressed again. | Couldn't save: card shows confirmed but not saved yet; Saved stamp reads Not saved · Retry; on the phone it is held and retried while the page stays open (Flow 1). | Confirmed state; verdict Confirmed hh:mm; PSA 10 moment (or calm for a miss); rail or strip marked; auto-advance after 800 ms from Scan only. The button then shows the non-pressable Confirmed state (it is not a toggle). Re-confirm replaces the earlier record. |
| **Rail item** (desktop) / **strip item** (phone) | Thumbnail or number plus status; current marked. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring; roving focus (Up / Down on desktop). | Pressed: opens that card, same sheet, no Leave step. | N/A: every card can be opened, including Can't be scored, to see why. | Skeleton until detection lists the card; thumbnail placeholder while it builds. | Thumbnail failed: number and status only, never a broken image. | Confirmed: status shape plus grade, kept for as long as the card is confirmed. |
| **Strip count button / collapsed strip row** (phone; the count starts the strip, and the collapsed row replaces the strip below about 330pt of landscape height) | "N of M done" (and "Card N of M" in the collapsed row) plus the "+N" chip. | N/A: touch has no hover. | Ring. | Opens the strip sheet listing every card with its status. | Busy (no cards known yet; reason shown). | N/A: the card list is already loaded when the row shows. | N/A: it only opens a sheet of data already on screen. | N/A: the opened sheet is the feedback. |
| **Strip "+N" chip** (phone) | Count of cards out of view, with edge fade. | N/A: touch has no hover. | Ring. | Scrolls the strip to the hidden cards. | N/A: the chip only exists when cards overflow, so it is never shown disabled. | N/A: shown only once the cards are known. | N/A: scrolling a local list can't fail. | N/A: it leaves when everything is in view. |
| **Back** (header; both) | Arrow plus its real destination ("Unfinished scans" or "Library"). | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Leave step if it applies (4.0); otherwise navigates and flushes the save. | N/A: leaving is always allowed, even while busy (Nielsen #3, emergency exit). | N/A: navigation is instant; the save flush continues in the background. | N/A: an unsaved change is stated in the Leave step, never a blocker. | N/A: arriving at the destination is the outcome, so no state on this control. |
| **Top-bar links** (*removed on desktop 2026-12-01*; the phone hides the top bar here) | Current section marked by origin. | Emphasis. | Ring. | Leave step if it applies; "Open on your phone" opens its panel over this screen without leaving. | N/A: navigation is always allowed (Nielsen #3). | N/A: in-app navigation is instant; the destination shows its own loading. | N/A: a link can't fail; a failure belongs to the destination's error state. | N/A: arriving at the destination is the outcome. |
| **Sheet menu ⋯** (desktop) / **More ⋯** (phone) | Shown, with accessible name "More". | Emphasis (desktop); N/A on phone: touch has no hover. | Ring; focus moves into the menu or sheet (trapped on the phone); Esc closes. | Opens. | N/A: always available; items inside may be disabled. | N/A: the menu is local and opens instantly. | N/A: opening a local menu can't fail. | N/A: the open menu is the feedback. |
| **More sheet: Close / scrim** (phone; desktop menu closes on Esc or outside click, same rules) | Close (44pt) top right; scrim over the screen behind. | N/A: touch has no hover. On desktop the menu has no Close button to hover. | Close takes a ring; the scrim is not a focus stop (Esc does its job). | Closes the sheet; focus returns to More. | N/A: closing is always allowed. | N/A: closing is local and instant. | N/A: closing can't fail. | N/A: the sheet going is the feedback. |
| **More sheet: How guides move** (phone) | Row in More. | N/A: touch has no hover. | Ring. | Shows the first-use hint again (H3). | N/A: always available, as help must be reachable at any time. | N/A: the hint is local. | N/A: showing local help can't fail. | N/A: the hint showing is the feedback. |
| **First-use hint: Got it** (phone stage) | Full-width button in the hint card. | N/A: touch has no hover. | Ring; focus moves to the hint card when it appears. | Dismisses; records the hint as seen on this device. | N/A: dismissing is always allowed. | N/A: local. | N/A: if storage is blocked, the dismissal still holds for this visit (H2). | N/A: the hint leaving is the feedback. |
| **Rotate 90°** (Adjust group; More) | Shown. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Pressed. | Busy. | "Turning the card": card controls disabled until the re-measure returns (today's behaviour). | Rotate failed: the card stays as it was; note with Retry. | New orientation, re-measured; Undo toast when hand-placed guides were discarded. A confirmed card becomes Changed, and its record stands. |
| **Straighten** (desktop stepper; phone dock mode) | Angle value (+0.00°), tabular. | Emphasis per button (desktop); N/A on phone: touch has no hover. | Ring. | One step per press (0.05° / 0.5°); hold repeats on phone. Phone **Done** returns the dock to guide mode. | At ±15° in that direction; busy; Can't be scored. Done is never disabled, since leaving the mode is always allowed. | N/A: a local change. | N/A: limits show as disabled. | N/A: guides visibly rotate and the value updates. |
| **Reset guides** (tools-row end, tertiary; last item in More) | Quiet, set apart from Rotate and Confirm. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Resets at once (no dialog) and shows the Undo toast. | Nothing to reset (already on the detected guides at 0°; reason shown); busy. | N/A: a local change. | N/A: a local change; a save failure shows on the stamp. | Guides back on the detected positions; a confirmed card becomes Changed (record stands); Undo toast for 6 s. |
| **Toast action** (Undo / Go back / Return / Retry; both) | In the toast, naming what it undoes or where it goes. | Pauses the timer; emphasis (desktop). N/A on phone: touch has no hover, and the timer pauses on focus instead. | Ring; focus pauses the timer. Ctrl+Z also undoes while undo is possible. | Pressed. | N/A: the toast leaves when its action is no longer possible (for example, a new edit). | Undoing a rotate needs the server: "Turning back", card controls disabled. | Undo of a rotate failed: note plus Retry; the guides snapshot is kept while the page is open. | State restored; the toast confirms it for 2 s. |
| **Flaw overlay toggle** (Adjust group; More) | On by default; the last choice is remembered in the browser. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Toggles. | Busy. | N/A: a local redraw. | N/A: a local redraw can't fail. | N/A: the overlay appearing or going is the feedback. |
| **e-Reader toggle** (Adjust group; More) | Off. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Toggles: axes re-pair to T/R and L/B and the verdict updates live. A confirmed card becomes Changed, and its record stands. | Busy; Can't be scored. | N/A: re-pairing is computed locally. | N/A: re-pairing can't fail. | N/A: the changed axis labels are the feedback. |
| **Handedness: controls left / right** (More; phone only; desktop has none, because there is no thumb dock) | Right. | N/A: phone-only control, and touch has no hover. | Ring. | Mirrors the dock row, the side column in landscape, and the loupe's side preference. | N/A: always allowed. | N/A: local, saved per device. | N/A: if browser storage is blocked it still works for this visit. | N/A: the mirrored dock is the feedback. |
| **Re-detect** (rail head; More) | Shown. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Pressed. | Busy. | The whole sheet goes into the analysing state; saved guides are put back afterwards (today). | Detection failed: sheet error state with Retry; the previous state is kept. | Toast saying the sheet was re-detected and guides were kept. |
| **Export this sheet: CSV / JSON / report image** (sheet menu; More; each the same) | Shown. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Pressed. | Busy; no measured card yet. | "Exporting"; export items disabled until done. | Not written: toast with what happened and Retry. | Toast naming the written file under `results/`, for at least 4 s. |
| **Next scan…** (sheet menu; More: leave early) | Shown only when the sheet was entered from Scan and scorable cards remain unconfirmed. **Hidden when entered from the Library:** that visit is a card review, and sheet-level moves belong to Scan. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Opens the Leave step on its Next-scan path. | Nothing else waiting (reason shown). | N/A: it only opens the Leave step, which is local. | N/A: opening a local step can't fail; loading the next sheet belongs to the Leave step and the next sheet. | N/A: the Leave step appearing is the feedback. |
| **Verdict expand** (phone; desktop has none, because all four lines always show) | 2 lines plus an expand cue. | N/A: phone-only control, and touch has no hover. | Ring. | Expands or collapses lines 3–4. | Busy (no numbers yet); Can't be scored (nothing more to show). | N/A: the extra lines are already computed. | N/A: showing local data can't fail. | N/A: the expanded lines are the feedback. |
| **Other-companies line → Compare graders** (both) | One line with approximate markers. | Underline (desktop); N/A on phone: touch has no hover. | Ring. | Opens Compare graders (dialog on desktop, sheet on phone; focus trapped). | Busy; Can't be scored (line absent; reason in the verdict). | N/A: computed locally from the guides. | N/A: the thresholds are local data, so opening can't fail. | N/A: the opened detail is the feedback. |
| **Compare graders: Close** (both) | Shown. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring; Esc closes too. | Closes; focus returns to the other-companies line. | N/A: closing is always allowed. | N/A: closing is local and instant. | N/A: closing can't fail. | N/A: the detail closing is the feedback. |
| **Saved stamp / Retry** (header; both) | "Saved hh:mm", plain text and not a focus stop. | N/A: it shows no hover content; the full time is already in the text. | Focusable only in error (Retry). | Retry pressed. | N/A: Retry exists only while a save has failed, and is then always allowed; a running retry shows as Loading. | "Saving…". | "Not saved · Retry". On the phone while offline: "Not saved · will retry", held while the page stays open. | "Saved hh:mm"; names the other device when the last save came from it (NEW). |
| **Stage error: Retry / Back** (stage, when the sheet won't load or detect; both) | The reason, then Retry (primary in this state) and Back. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring; focus moves to the error's heading when it appears. | Retry re-opens the sheet; Back follows the Back rules (no Leave step, as nothing can be measured). | Retry while a retry is running; Back is never disabled (Nielsen #3). | Retry puts the stage back into the analysing state. | Still failing: the same error with the attempt's time, so the user can tell a retry ran. | The sheet opens on its first card still to do. |
| **Next scan** (sheet-complete; both) | Primary; carries the next sheet's name and card count. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. Focus is not moved onto it automatically; the panel heading takes focus. | Opens the next sheet. | First 500 ms after the panel appears (double-tap guard). With nothing waiting, the slot is Home instead of disabled. | The next sheet's analysing state. | The next sheet won't load: its own stage error state. The waiting list can't be fetched: go to Unfinished scans (today's fallback). | N/A: success is the next sheet opening, which has its own states. |
| **Sheet-complete secondary** ("Back to Unfinished scans" or Library) **/ Stay on this sheet** (both; Stay is phone only, as the panel's close) | Secondary, or close. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | The secondary navigates; Stay closes the panel and Confirm returns. | First 500 ms after the panel appears (same double-tap guard); otherwise always allowed. | N/A: navigation and closing are instant; the destination shows its own loading. | N/A: navigating or closing can't fail here; a failure belongs to the destination. | N/A: arriving or the panel closing is the feedback. |
| **Leave step: Stay / Leave** (dialog on desktop, sheet on phone) | Stay is primary with default focus; Leave names its destination. | Emphasis (desktop); N/A on phone: touch has no hover. | Trapped; Esc = Stay. | Stay closes; Leave navigates. | N/A: both choices are always allowed, as leaving must never be blocked (Nielsen #3). | N/A: saves were already flushed, so leaving is instant. | N/A: unsaved changes are stated in the step and Leave is still allowed. | N/A: the step closing, or arriving at the destination, is the feedback. |
| **Changed-card step: Re-confirm / Undo changes / Stay** (dialog on desktop, sheet on phone; any entry) | Re-confirm is primary; Stay has default focus. The step says the Library still shows the confirmed values. | Emphasis (desktop); N/A on phone: touch has no hover. | Trapped; Esc = Stay. | Re-confirm saves the live values as the record, then the leave continues. Undo changes restores the snapshot, then the leave continues. Stay closes the step. | N/A: all three choices are always allowed, so no option is ever unavailable. | Re-confirm: saving, with progress within 0.4 s. Undo changes on a rotated card: "Turning back". | Re-confirm couldn't save: the step stays with Retry, and the record still stands. Turning back failed: note plus Retry, and the snapshot is kept. | The leave continues; a toast says the card was re-confirmed or restored. |
| **Strip sheet: card row** (phone) | Number, thumbnail, status in words; current card marked. | N/A: touch has no hover. | Ring; Up / Down move between rows with a keyboard. | Opens that card and closes the sheet. A Changed current card goes through the Changed-card step first. | N/A: every card can be opened, including Can't be scored, to see why. | Thumbnail placeholder while it builds; the row is usable at once. | Thumbnail failed: number and status in words only, never a broken image. | N/A: the card opening is the feedback. |
| **Strip sheet: Close / scrim** (phone) | Close (44pt) top right; scrim over the screen behind. | N/A: touch has no hover. | Close takes a ring; the scrim is not a focus stop (Esc does its job). | Closes the sheet; focus returns to the strip count (or the collapsed row). | N/A: closing is always allowed. | N/A: closing is local and instant. | N/A: closing can't fail. | N/A: the sheet going is the feedback. |
| **Undo changes / Withdraw confirmation** (sheet menu; More "This card") | Undo changes is shown on a Changed card. Withdraw confirmation is shown on a confirmed or Changed card. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Undo changes restores the confirmed snapshot. Withdraw removes the card from the Library and shows an Undo toast. | N/A: hidden when it doesn't apply (no confirmation, or nothing changed), so never shown disabled. | Withdraw: saving, with the calibration retraction (today's behaviour). Undo changes on a rotated card: "Turning back". | Couldn't save: Saved stamp Not saved · Retry, and the card's state is unchanged on the PC. | Undo changes: Confirmed, as before. Withdraw: status Not checked, and an Undo toast for 6 s. |
| **Connection banner: Try again / Help** (both) | Hidden until the PC is lost. | Emphasis (desktop); N/A on phone: touch has no hover. | Ring. | Try again retries now; Help opens Phone connect (phone). | Try again while a retry is running; Help is never disabled. | "Trying…". | Still unreachable: the banner stays, with the last-contact time. | "Back online", and held edits saved; banner goes after 2 s. |

**Non-interactive parts, display states only.**
- **Loupe:** hidden, shown, re-placed, clamped (4c). Busy: hidden.
- **Active-guide chip:** hidden when no guide is active. Otherwise it names the guide, with the switch cue in the two-guides case.
- **Image-quality note:** shown only when it applies.
- **Verdict block:**

| State | What shows |
|---|---|
| Analysing | Placeholders, no numbers. |
| Live | Updates as guides move. |
| Confirmed | With its time. |
| Changed since confirmed | An edit to a confirmed card. |
| Can't be scored | No ratio; the reason and what to do instead. |

#### 4e. Measuring screen states

| State | Desktop | Phone |
|---|---|---|
| Loading | **Sheet analysing:** the stage shows the sheet with progress (cards found, then each measured); the rail fills with skeleton items as cards are found; card controls are disabled with the reason; Back works. **Restoring a saved card** (Flow 4): same, with "restoring". | Same; strip skeletons; Back works. |
| Success | Card shown with live verdict, guides and loupe. Confirm → verdict Confirmed → auto-advance (from Scan). Sheet complete → banner at the top of the stage with Next scan. | Same, but sheet complete is the panel over the dock (Confirm hidden underneath). |
| Error | **Sheet won't load or detect:** stage explains, with Retry and Back. **Scan missing** (Library card whose scan isn't on this machine): opens as far as it can and says how to fix it (copy the scan over). **Save failed:** Saved stamp. **Server stopped:** connection banner. | Same; PC unreachable uses the connection banner (Flow 1 error). |
| Empty | **No card could be scored:** every card shows Can't be scored with its reason; the sheet can be left and the Leave step does not ask. **No saved state** (Flow 4): opens as a fresh card with a note. | Same. |
| Can't be scored (per card) | The card is shown with its cut-off edge. The verdict is replaced by the reason (an edge runs off the scan) and what to do (rescan with a margin), with Rotate 90° in case orientation was the cause. Confirm is disabled with the reason; auto-advance skips the card. | Same. |
| Landscape | N/A: desktop has no orientation state; narrow windows follow the breakpoints. | Side-column layout (4b); same rules. |

**Copy (Phase 5): Measuring screen**

The verdict, Compare graders, notes and Can't-be-scored wording are in "Words: voice, tone and shared copy". The rest:

| Element | Copy |
|---|---|
| Rail head, desktop | Home icon · `← Scan` / `← Library` · `scan_0042` · `9 cards · 600 dpi` · `Re-detect` (Card N of M, done count and Saved stamp still to come) |
| Header, phone | Back `Unfinished` / `Library` · centre `Card 3 of 9` + the card's status in words · second line `scan_0042 · Saved 14:02` · More (accessible name `More`) |
| Count wording | The count is of cards the Bench found. Desktop rail head `Cards found: 9`; phone strip sheet title `Cards found on this scan`; accessible names `Card 3 of 9 found`, `5 of 8 found cards done`. Visible `5 of 8 done` is unchanged to fit its 64 pt target. |
| Missing a card? | The Bench can't know about a card it never found, so the line sits where a user comparing the scan to the rail would look: the foot of the desktop rail, the foot of the phone strip sheet, and under the sheet-complete summary. `Found 9 cards on this scan. Missing one? A card touching the scan edge or another card can be skipped. Rescan with space around each card, or try Re-detect scan.` Action `Re-detect scan`. |
| Card status words | `Not checked` · `Measuring` · `Needs guides` · `Rebuilt edge` · `Confirmed · Centering PSA 10` (accessible name `Confirmed, centering PSA 10`) · `Changed` (short form; accessible name `Changed since confirmed`) · `Can't be scored` · current marker accessible name `Current card` |
| Sheet menu (desktop) | `Undo changes` · `Withdraw confirmation` · `Re-detect scan` · `Export CSV` · `Export JSON` · `Export report image` (under the group head `This scan`) · `Next scan…` |
| More sheet (phone), group heads | `This card` · `View` · `This scan` · `Help` |
| More sheet rows | `Rotate 90°` · `Straighten guides` · `e-Reader card` · `Compare graders` · `Undo changes` · `Withdraw confirmation` · `Flaw overlay` · `Controls on the left` · `Re-detect scan` · `Export CSV` · `Export JSON` · `Export report image` (all under `This scan`) · `Next scan…` · `How guides move` · `Reset guides` |
| Adjust group (panel) | `Rotate 90°` · `Reset guides` · `Straighten` with `+0.00°` · `Flaw overlay` · `e-Reader card` · hint `Tab to a guide · ← → nudge · Shift ×10` |
| Nudge and dock, accessible names | `Move left 0.2 mm`, `Move left 0.02 mm`, `Move right 0.02 mm`, `Move right 0.2 mm` (up and down for horizontal guides) · phone steps `Fine 0.02 mm` / `Coarse 0.2 mm` · switch `Switch to cut edge` / `Switch to print frame` · straighten mode segments `0.05°` / `0.5°`, switch slot `Done` |
| Guide names (the eight) | `Left cut edge`, `Left print frame`, `Top cut edge`, `Top print frame`, `Right print frame`, `Right cut edge`, `Bottom print frame`, `Bottom cut edge`; each adds its border, `2.14 mm` |
| Chip, readout, loupe caption | `Left · print frame · 2.14 mm` · with two close lines add `⇄ switches line` · none active `Pick a side` |
| Borders row | `Borders · L 2.14 · R 2.31 · T 3.02 · B 2.98 mm` |
| Keyboard hint (active axis only) | `← → move 0.02 mm. Shift + ← → move 0.2 mm. Tab picks the next guide. Ctrl + Enter confirms.` (↑ ↓ for horizontal guides) |
| Limit | `At the limit: the print frame can't cross the cut edge.` · straighten `At 15°, the most it can turn.` |
| Confirm card | Idle `Confirm card` · saving `Confirming…` · Changed `Re-confirm` · confirmed `Confirmed 14:02` (not pressable) · guard `Opening card 4` · busy `Analysing the scan…` · can't be scored `Can't confirm: this card can't be scored` |
| Confirm success toast (from Scan) | A 10: `Lovely. Card 3 is a PSA 10 on centering.` · anything else: `Card 3 confirmed. PSA 9 on centering.` · action `Go back` |
| Confirm: didn't save | `Confirmed here, but not saved yet. Your PC isn't answering. It's kept and retried while this page stays open; closing or reloading loses it.` Stamp `Not saved · Try again` |
| Undo toasts (6 s, `Undo`) | Reset `Guides reset.` · Rotate `Card turned 90°. Guides you placed by hand were reset.` · Withdraw `Confirmation withdrawn. Card 3 is out of the Library.` · Dismiss as in Unfinished scans · after undo `Undone.` (2 s) |
| Changed-card step | Title `This card has changed`. Body `The Library still shows PSA 10 on centering (confirmed 14:02). Re-confirm to save the new values, or undo to go back to them.` Buttons `Re-confirm` (primary), `Undo changes`, `Stay`. Outcome toasts `Card 3 re-confirmed: PSA 9 on centering.` / `Card 3 is back to its confirmed values.` |
| Leave step | Title `Leave this scan?` Body `4 cards aren't measured yet. Everything's saved, so you can pick them up later.` (unsaved: `2 changes aren't saved yet. They keep retrying while this page stays open; closing it loses them.`) Buttons `Stay` (primary), `Leave for Unfinished` / `Leave for Library` / `Leave for Home`; Next-scan path: `Next scan: scan_0043` |
| After a system back (toast, `Return`) | `scan_0042: 4 cards aren't measured yet.` · Changed card: `Card 3 changed and isn't re-confirmed. The Library keeps its confirmed values.` |
| Sheet complete | Heading `Scan complete` (nothing else waiting: `All scans done`). Summary `8 confirmed · 1 can't be scored · 3 PSA 10 on centering` (wraps to a second line when long). Second line: with 10s `3 cards are PSA 10 on centering.` · with none `None are PSA 10 on centering on this scan.` Primary two-line `Next scan` / `scan_0043 · 9 cards`, or `Home`. Secondary `Back to Unfinished scans` / `Library`. Phone close `Stay on this scan`; desktop close accessible name `Close` |
| First-use hint (phone) | Title `How guides move`. `1. Tap a side of the card to pick it.` `2. Drag anywhere on that side. The line moves with your finger, not to it.` `3. ⇄ switches between the cut edge and the print frame.` Button `Got it` |
| Re-detect / export toasts | `Scan re-detected. Your guides were kept.` · `Wrote results/scan_0042.csv` (4 s) · loading `Exporting…` |
| Loading | `Analysing the scan: found 6 cards, measured 3.` · restoring `Restoring your saved guides…` · rotate `Turning the card…` · undo of a rotate `Turning back…` · controls disabled reason `Analysing the scan…` |
| Error: scan won't open | Heading `This scan didn't open`. `The image couldn't be read. It may be damaged, or no longer in its folder. Try again, or go back and pick another scan.` Buttons `Try again` (primary), `Back`. Still failing: `Still didn't open at 14:05.` added in front |
| Error: no cards found | Heading `No cards found in this scan`. `The cards may touch the scan edge or each other, or be too close to the background's color. Rescan with the cards spaced apart, then add it again, or try Re-detect.` Primary `Re-detect scan`, secondary `Back` |
| Error: scan missing (Library card) | `The scan for this card isn't on this PC. Its result is saved, but the picture isn't. Copy scan_0042.png into the scans folder, then reopen the card.` The card opens as far as it can; the Library tile says `Scan not on this PC`. |
| Error: rotate / undo of a rotate | `The card didn't turn. Your PC stopped answering. It's as it was: try again.` Button `Try again` |
| Error: re-detect | `The scan wasn't re-detected. Your PC stopped answering. Your guides are as they were: try again.` |
| Error: export | `The file wasn't written. The results folder may be locked, for example if the file is open in another program. Close it, then try again.` Button `Try again` |
| Error: Re-confirm didn't save | `Not re-confirmed. Your PC isn't answering. The Library still shows PSA 10 on centering (confirmed 14:02): try again.` Button `Try again` |
| Empty: no saved state | `No saved guides were found for this card, so it opened fresh. Place the guides, then confirm.` |
| Empty: nothing could be scored | Each card shows `Can't be scored` with its reason; the Leave step does not ask. |

---

### 5. Library

| | Desktop | Phone |
|---|---|---|
| **Purpose** | Every confirmed card: filter to the 10s, sort best first, and export the submission list (Flow 2). | The same list for review away from the desk. Export is offered too and writes the file on the PC. |
| **Entry** | Top bar Library; Home's Library door; Back to Library from the measuring screen (filter and sort kept, N14). | Library tab; Home's Library door; Back from a card. |
| **Primary action** | **Export CSV.** In the empty-Library state Export is disabled with its reason (nothing to export) and **Go to Scan** is the primary. | **PSA 10 filter** (one primary): the "show me the 10s" tap (N9). In the empty-Library state the filters are hidden and **Go to Scan** is the one primary. In the filtered-empty state the chip row is **hidden**, the empty message names the active ceiling, and **Show all** is the one primary. Show all brings the chip row back with All selected and the PSA 10 chip primary again. This follows the rule that an old primary is hidden, not demoted. |
| **Exit** | Measuring screen (Flow 4); the Home icon. | Measuring screen; tab bar. |

**Content blocks, desktop (layout order, top to bottom).** Priority: card grid, then filter, then Export CSV, then sort.
1. **Page head:**
   - Title.
   - Count: all cards and PSA 10s; when filtered, "12 of 42".
   - **Export CSV** (primary). It says the file goes to `results/library-centering.csv` and that it holds the whole Library, not just the current filter (frozen behaviour).
2. **Filter by grade ceiling:**
   - Single-select chips in this order: **PSA 10**, PSA 9, PSA 8, PSA 7, Below 7, All. PSA 10 is first and named (N9).
   - Each chip shows its count. All is the default.
3. **Sort:** Newest first, Best centred first, Worst centred first.
4. **Card grid.** Each tile shows:
   - Card picture.
   - Ratio + grade, with the worse-axis tag.
   - **Margin line** against the 10 line. **NEW** if the Library data doesn't carry the mm margin; it can be computed from the saved guides.
   - Both axes, small.
   - Confirmed date.
   - Sheet name · card number.
   - A PSA 10 tile carries the PSA 10 stamp, with no sparkle in the grid.
   - **Changed** tile: a card edited but not re-confirmed shows a Changed mark and still filters under its confirmed grade (4.0).
   - **Scan not on this machine:** placeholder picture plus a note; the tile can't be opened, and says why.
5. Filter and sort are kept while moving to a card and back, for the session.

**Content blocks, phone (layout order, top to bottom).** Priority: card grid, then filter chips, then header and count, then Sort / More.
1. Header: title and count.
2. **Filter chips row** (scrolls sideways if needed); **PSA 10 first, as the primary.**
   - Once PSA 10 is selected, the same chip shows its selected state and stays the primary; tapping it again returns to All.
   - **Filtered-empty:** the chip row is hidden and Show all takes the primary slot, so only one primary is ever visible. The message names the active ceiling, so the user still sees which filter emptied the list.
3. **Sort** button (opens a sheet of the 3 options) and **More ⋯**, which holds Export CSV with its note that the file is written on the PC. This reverses Phase 1's "hidden on phone": the server writes the file, so it works from the phone, and working features aren't hidden on mobile.
4. Card grid: 2 columns (3–4 in landscape); the whole tile is the target.
5. Tab bar.

**Phone controls**

| Control | Target | Notes |
|---|---|---|
| Filter chips | ≥64 × 44pt each | The PSA 10 chip is primary, except in the filtered-empty and empty-Library states, where the row is hidden. |
| Sort button | ≥44 × 44pt | Opens a sheet; rows full width × 48pt; the sheet's Close and scrim follow the shared bottom-sheet row in Conventions. |
| More ⋯ | 44 × 44pt | Export CSV row is full width × 48pt. |
| Card tile | half width × ≥200pt | Opens the card. |
| Filtered-empty: Show all | full width × 48pt | The one primary in the filtered-empty state (the chip row is hidden). |
| Empty Library: Go to Scan | full width × 52pt | Primary in the empty-Library state. |
| Export toast: Retry | ≥44 × 44pt | After a failed export. |
| Connection banner: Try again / Help (Library can't load) | ≥88 × 44pt / ≥64 × 44pt | |
| Tab bar items | ⅓ width × 49pt | |

**States**

| State | Desktop | Phone |
|---|---|---|
| Loading | Tile placeholders in the grid shape; count and filter usable once the data are in; pictures rebuild on demand. Export shows progress while writing. | Same. |
| Success | Filtered, sorted grid; count shown. Export: toast with the written path. | Same. |
| Error | Library can't load: banner plus Retry, layout intact. Export failed: toast with Retry. Missing-scan tiles as above. | Same; connection banner when the PC is unreachable. |
| Empty | **Empty Library:** no confirmed cards, with one route to Scan. **Filtered-empty:** no confirmed card cleared the PSA 10 line (or the chosen ceiling), with **Show all**. Neither is treated as an error. | Same. |

**Copy (Phase 5): Library**

| Element | Copy |
|---|---|
| Title, sub, count | `Library` · `Centering results for the cards you've confirmed.` · `42 cards · 12 PSA 10 on centering` (filtered `12 of 42`) |
| Export CSV | Label `Export CSV`. Note `Writes results/library-centering.csv with the whole Library, not just this filter.` Phone: row in More, second line `Saved on your PC` |
| Filter | Caps label `Centering` over the chips `PSA 10 · 12`, `PSA 9 · 20`, `PSA 8 · 6`, `PSA 7 · 2`, `Below 7 · 2`, `All · 42` |
| Sort | Button `Sort`. Options `Newest first` · `Best centered first` · `Worst centered first`. Footnote under the header `Sorted by the worse axis.` |
| Tile | Caps label `Centering` (one `--text-xs` line, so the tile is a line taller), then ratio + tag + pill, then `0.30 mm before the 10 line`, then `L/R 51.9 / 48.1 · T/B 53.4 / 46.6`, then `Confirmed 14 Nov · scan_0042 · card 3`. Changed chip `Changed` (short form; accessible name `Changed since confirmed`). PSA 10 stamp `PSA 10` |
| Loading | `Loading cards` (chips inert, this is their reason) |
| Success | The grid and the count; export toast `Wrote results/library-centering.csv (42 cards)` · phone `Saved on your PC: results/library-centering.csv` (4 s) |
| Error: Library | `Your Library didn't load. Your PC isn't answering. Check it's running, then try again.` Button `Try again` |
| Error: export | `The CSV wasn't written. The file may be open in another program. Close it, then try again.` Toast action `Try again` |
| Error: scan missing (tile) | Note on the tile `Scan not on this PC`; opening it: `Can't open this card. scan_0042.png isn't on this PC. Copy it into the scans folder.` The result and filters are unaffected. |
| Empty Library | `No confirmed cards yet.` `Measure a card on a scan and press Confirm card. It lands here.` Primary `Go to Scan`. Export disabled, reason `Nothing to export yet` |
| Filtered-empty | `No confirmed cards at PSA 10 on centering.` (names the active filter: `…at PSA 9 on centering.`) `42 cards are confirmed in all.` Primary `Show all` |

---

### 6. Phone connect

| | Desktop (6a: the QR panel) | Phone (6b: the connection screen) |
|---|---|---|
| **Purpose** | Get the Bench onto the phone without typing an address (Flow 3). | Show whether the phone can reach the PC and how to fix it when it can't. |
| **Entry** | Top bar "Open on your phone" (every screen, the measuring screen included); Home's link. | Automatically, when the phone can't reach the PC and nothing has loaded yet this session (full-screen takeover, no tab bar). Otherwise Home's connection row, or the connection banner's Help. |
| **Primary action** | **Done** (closes the panel). | **Try again** (one primary) while unreachable. When connected, the same slot reads **Done**. One primary is visible in every state. Back is never primary. |
| **Exit** | Back to wherever it was opened, with focus returned to the trigger. | **Back** (top left, naming its origin, ≥44 × 44pt), whenever the screen was opened from somewhere: Home's connection row, or the banner's Help on any screen, the measuring screen included. Back is available while still offline and returns there with held edits and the sheet state intact (same page, nothing reloaded). Done (when connected) returns to the same place. The takeover has no Back, because nothing loaded before it; its exit is Try again, which lands where the user was going, or Home. |

**Content blocks, desktop (dialog; focus trapped; Esc closes; priority order, also top to bottom)**
1. **QR code**, large with its quiet zone. It encodes `http://<PC's network address>:<port>/`.
2. **Address** in text under the QR, selectable, with **Copy**: a typing fallback.
3. **Before you scan** checklist: same Wi-Fi as the PC; PC awake; Bench running; the first time, let it through the Windows firewall.
4. **Connection status:** no phone has connected yet and the code stays valid, or a phone connected at hh:mm (**NEW:** the server notes a request from another device).
5. **Other addresses** disclosure, when the PC has several (Wi-Fi, Ethernet, VPN): choose which one the QR encodes.
6. **Done.**

**Content blocks, phone (priority order; also top to bottom)**
0. **Header with Back** (top left, naming the origin), whenever the screen was opened from somewhere; there is none in the takeover.
1. **Status headline:** connected, or can't reach your PC, with the last-contact time.
2. The PC address in use, with **Copy** (for typing or bookmarking).
3. **Fix checklist:** the same four items as the PC panel.
4. **Held edits note**, when edits are waiting to save: keep this page open.
5. **Try again** (primary, bottom). When connected, Done, which returns to the origin.
6. Tab bar, except in the takeover. When opened from the measuring screen (which has no tab bar), no tab bar shows either; Back is the way out.

**First-load limit (honest scope).** If the very first page load fails, the phone's browser shows its own error page, and the app can't draw this screen. The PC panel's checklist is there so the user has the fix before scanning. **NEW (optional):** a cached app shell (service worker) would let the phone show this screen even on a failed first load after one earlier visit.

**Phone controls**

| Control | Target | Notes |
|---|---|---|
| Try again / Done | full width × 52pt | The one primary: Try again while unreachable, Done when connected. |
| Back | ≥44 × 44pt | Top left, whenever opened from somewhere (not in the takeover). Secondary; works while offline. |
| Copy address | ≥44 × 44pt | |
| Tab bar items (not in the takeover) | ⅓ width × 49pt | |

**States**

| State | Desktop | Phone |
|---|---|---|
| Loading | "Finding your PC's address" in the QR's square: same size, no layout shift. | "Trying…" within 0.4 s of Try again. The phone retries every 5 s by itself. |
| Success | QR and address shown; then the phone-connected status (NEW). | Reached by the takeover or by Try again: once connected, it returns after about 1 s to where the user was (or Home), and held edits are saved and the stamp says so. **Opened by the user while already connected** (Home's connection row, the banner's Help): no auto-return; it stays, showing Connected, until the user presses Done or Back. |
| Error | **No usable network address** (offline, or only this PC's own address): no QR, the reason, and the fix (join Wi-Fi). **The Bench listens only on this PC** (it binds 127.0.0.1 today): explained, with the fix of restarting with phone access on (**NEW:** a LAN-binding option in `run.ps1` / `server.py`). **Copy failed:** note, with the address still selectable. | **Can't reach your PC** (the plan's dirty case): checklist plus Try again (primary). When opened from a screen, Back returns there, still offline, with held edits kept. **PC answered but the Bench didn't:** says to restart the Bench on the PC. |
| Empty | No phone connected yet; the code stays valid. | N/A: a phone that arrives connected lands on Home; this screen only shows when there is something to fix or the user asks. |

**Copy (Phase 5): Phone connect**

| Element | Copy |
|---|---|
| Desktop title | `Open on your phone` |
| Desktop body | `Scan this code with your phone's camera.` · address (selectable) + `Copy` |
| Checklist (both devices) | Heading `Before you scan` (phone: `Try this`). `Your phone is on the same Wi-Fi as this PC.` `This PC is awake.` `The Bench is running.` `The first time, allow it through the Windows firewall when asked.` |
| Status | Empty `No phone has connected yet. The code stays valid.` · connected `Phone connected 14:02` · loading in the QR square `Finding your PC's address` |
| Other addresses | `Other addresses` (disclosure), radio list; helper `Pick the one your phone's Wi-Fi uses.` |
| Copy | `Copy` → `Copied` (2 s) · desktop failure `Couldn't copy: this browser blocked the clipboard. Select the address instead.` · phone failure `Couldn't copy: this browser blocked the clipboard. Press and hold the address to select it.` |
| Done / Try again | `Done` (primary when connected or on desktop) · `Try again` (primary while unreachable) · `Trying…` |
| Phone headline | Connected `Connected to your PC` + `Last contact 14:02.` · down `Can't reach your PC` + `Last contact 14:02.` (takeover, none yet: `Your PC didn't answer.`) |
| Phone address row | `Address: http://192.168.1.20:8787` + `Copy` |
| Held edits note | `Your edits since 14:01 are waiting. Keep this page open and they'll save when your PC answers. Closing or reloading it loses them.` |
| Success | Auto-return after about 1 s with `Connected.`; stamp then reads `Saved 14:03` · opened while already connected: stays on `Connected to your PC` until `Done` or Back |
| Error: PC unreachable (phone) | `Can't reach your PC. It may be asleep, off this Wi-Fi, or the Bench may have stopped. Work through the list, then try again.` Primary `Try again`; Back `Back to Home` (names its origin) |
| Error: PC answered, Bench didn't | `Your PC answered, but the Bench didn't. It may have stopped. Start it again on the PC, then try again.` |
| Error: no network address (desktop) | Heading `No network address found`. `This PC doesn't seem to be on a network, so a phone has nothing to connect to. Join your home Wi-Fi, then open this again.` No QR; `Done` stays primary |
| Error: Bench listens only on this PC | Heading `Phones can't reach the Bench yet`. `It's set to answer only on this PC. Restart it with phone access turned on, then open this again.` (The restart option is NEW app work, item 8.) |
| Empty (desktop) | `No phone has connected yet. The code stays valid.` |
| Empty (phone) | No words, by design: a phone that arrives connected lands on Home, and this screen opens only to fix something or when the user asks. Opened with nothing to fix, it shows the Connected state above (`Connected to your PC`), which is its empty copy. |

### Words: checks and notes (Phase 5)

**Error register: what happened, why, how to fix** (DW-5.2). Every error string in the Copy blocks above is listed here split into its three parts. Compact forms (tiles, toasts) keep all three in one or two short sentences. No error string uses an alarm word, blames the user, or ends without an action.

| # | Where | What happened | Why | How to fix |
|---|---|---|---|---|
| E1 | Connection banner (any screen) | Can't reach your PC since 14:02 | It may be asleep or off the Wi-Fi | Wake it, then Try again (Help opens the checklist); edits are held while the page stays open |
| E2 | Scan: some files | 2 files weren't added | They aren't images | Pick JPG, PNG or TIFF; the other 3 were added |
| E3 | Scan: upload | Your scans weren't added | Your PC stopped answering while they copied | Files stay picked; check the Bench is running, Try again |
| E4 | Unfinished: list | Your scans didn't load | Your PC isn't answering | Check it's running, Try again |
| E5 | Unfinished: one tile | Image won't load | The file may have moved | Try again, or check the folder |
| E6 | Measuring: scan won't open | This scan didn't open | The image couldn't be read; damaged or no longer in its folder | Try again, or go back and pick another scan |
| E7 | Measuring: no cards found | No cards found in this scan | Cards may touch the edge or each other, or match the background | Rescan with the cards spaced apart, or Re-detect scan |
| E8 | Measuring / Library: scan missing | The scan for this card isn't on this PC | The result came over before the picture did | Copy scan_0042.png into the scans folder, reopen the card |
| E9 | Measuring: Confirm didn't save | Confirmed here, but not saved yet | Your PC isn't answering | Nothing to do: it's kept and retried while the page stays open; Try again on the stamp |
| E10 | Measuring: rotate | The card didn't turn | Your PC stopped answering | It's as it was; Try again |
| E11 | Measuring: re-detect | The scan wasn't re-detected | Your PC stopped answering | Guides are as they were; Try again |
| E12 | Measuring: export | The file wasn't written | The results folder may be locked, for example a file open in another program | Close it, Try again |
| E13 | Measuring: Re-confirm | Not re-confirmed | Your PC isn't answering | The Library still shows the old value; Try again |
| E14 | Library: load | Your Library didn't load | Your PC isn't answering | Check it's running, Try again |
| E15 | Library: export | The CSV wasn't written | The file may be open in another program | Close it, Try again |
| E16 | Library: tile, scan missing | Can't open this card | scan_0042.png isn't on this PC | Copy it into the scans folder |
| E17 | Phone connect: unreachable | Can't reach your PC | Asleep, off this Wi-Fi, or the Bench stopped | Work through the list, Try again |
| E18 | Phone connect: Bench down | Your PC answered, but the Bench didn't | It may have stopped | Start it again on the PC, Try again |
| E19 | Phone connect: no address | No network address found | This PC doesn't seem to be on a network | Join your home Wi-Fi, open this again |
| E20 | Phone connect: local only | Phones can't reach the Bench yet | It's set to answer only on this PC | Restart it with phone access on, open this again |
| E21 | Phone connect: copy | Couldn't copy | The browser blocked the clipboard | Select the address (desktop) or press and hold it (phone) |
| E22 | Home: counts | Can't read your counts right now | Your PC isn't answering (banner explains) | Banner's Try again; doors stay usable |
| E24 | Measuring: a card not found among others | Found 9 cards on this scan, and one may be missing | A card touching the scan edge or another card can be skipped | Rescan with space around each card, or Re-detect scan |
| E23 | Stage limit (not an error) | At the limit | The frame can't cross the cut edge, or 15° is the most a card can turn | Move the other way |

**Non-error states that must not read as errors.** A miss (PSA 9 and below), Can't be scored, Needs guides, Rebuilt edge, Changed, an empty Library and a filtered-empty Library are information. They use the same sentence shape as a 10 and none of the E-words.

**Deceptive-patterns scan of the miss and error copy** (Brignull taxonomy; each category walked against the copy)

| Category | Where checked | Result |
|---|---|---|
| Confirmshaming (guilt-tripping the opt-out) | Leave step (`Stay` / `Leave for Library`), Changed-card step (`Re-confirm` / `Undo changes` / `Stay`), Withdraw confirmation, Dismiss, filtered-empty | Clear. Every option is named for what it does; none says "No thanks, I don't want…". The Leave step states first that progress is saved. |
| Shaming a miss | Verdict, toast, tile, Library filter, sheet-complete second line | Clear. A miss uses the sentence shape of a 10, never "miss", "fail", "only", "just", "unfortunately". The sheet-complete line for no 10s is `None are PSA 10 on centering on this scan.` Gladness is a soft word at a 10 only. **Accepted asymmetry (Minor):** a 10 gets `Lovely.` and the sparkle and a miss does not. Rationale: the miss is stated at equal size and weight, with its margin; nothing implies it should have been better, and the praise is of the result, not of the owner. |
| False urgency or scarcity | Connection banner, errors | Clear. No countdowns or "act now". The only time claim is true: edits are held while the page stays open. |
| Trick wording, hidden information | Other-companies line | Clear. Approximate figures are marked ¹ with the footnote visible and the same size on every company; the PSA figure is the only unmarked one because it is the only one verified. |
| Friction asymmetry | Withdraw, Dismiss, Leave | Clear. Each has an Undo or a Stay of equal weight and the same number of taps as the action itself. |
| Nagging, forced action | Errors, banners | Clear. The page layout stays intact; nothing blocks Back; the phone retries by itself and says so. |
| Disguised ads, hidden costs, sneak-into-basket | Whole app | Not applicable: no sales, no accounts, no data leaving the PC. |
| Obstruction of help | Errors | Clear. Every error names its next action; Help is always reachable. |

**Where the copy outgrows a component's room (for the implementer and the mock)**
- **Pill:** `Below 7` is one character longer than `PSA 10`. On a 390 pt phone the rank-1 row has room (about 346 of 358 pt); on a 375 pt phone it overflows by about 5 pt, so check at the mock and, if needed, set the pill's text to `<7` with the accessible name `Centering is below PSA 7`.
- **Margin line:** the longest string is `12.40 mm past the 10 line` (25 characters, one line on a phone). `Within 0.01 mm of the 10 line` was chosen over a longer "less than" form so it still fits beside the expand chevron.
- **Other-companies line:** four items fit one line at about 230 pt; the worst case (`BGS under 9¹ CGC under 9¹ SGC n/a TAG under 8¹`) wraps by whole items, as DESIGN.md allows. The footnote is about 130 characters and takes two lines at `--text-xs` on a phone.
- **Connection banner:** about 150 characters; four lines on a 358 pt phone. It now carries the what, why, fix and the held-edit loss, and it is the one place the loss is stated up front, so it is not shortened. This is the longest banner copy; shortening it would drop the "why" or the "fix".
- **Toasts:** all at most 50 characters except the 10 toast (`Lovely. Card 3 is a PSA 10 on centering.`, 40) and the rotate undo (`Card turned 90°. Guides you placed by hand were reset.`, 55); both fit two lines beside a 44 pt action. Scan names in toasts middle-truncate.
- **Strip count:** `5 of 8 done` is about 72 pt at `--text-sm`, above the 64 pt minimum target; the button grows to fit.
- **Sheet-complete Next scan:** two lines (`Next scan` / `scan_0043 · 9 cards`) so a long name truncates on line 2 and the label stays short.
- **Tile margin (phone Library, half-width):** `0.30 mm before the 10 line` wraps to two lines in a 170 pt tile; tile height must allow it.
- **Chips and tile chips:** all at most 12 characters (`Below 7 · 2`, `2 of 4 done`).
- **App work this copy needs (added to NEW):** SGC's centering thresholds, which the current Compare graders view does not have (item 17; until then the line shows `SGC n/a` and the footnote says why); a phone-access restart option whose name is not yet set (item 8).

**Done-when traceability**

| DW | Evidence |
|---|---|
| DW-5.1 | Every screen has a **Copy (Phase 5)** block directly after its States (Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect), covering labels, loading, success, error and empty copy; the verdict, Compare graders, notes, shared patterns and buttons are in the shared section. Presence check: six Copy blocks plus the shared section. Three states with no new string (Home success, Scan phone success, Phone connect phone Empty) carry an explicit by-design exemption with its reason. |
| DW-5.2 | The error register above: 24 rows, each split into what, why and fix, and a banned-word scan of every Copy block (run at build time, no hits). |
| DW-5.3 | The builder's self-pass: the heuristic walk and deceptive-patterns scan above, with no Critical and the Minor asymmetry accepted with its rationale. The formal design-review-agent pass is the phase's REVIEW gate, run by the orchestrator. |

**Phase 5 review, attempt 1: how each finding was resolved**

| Finding | Severity | Resolution |
|---|---|---|
| Grades written without "on centering" in sentences and counts | Critical | Every sentence and count now reads "PSA 10 on centering": Home's everything-confirmed line, the Library door and page counts, the sheet-complete summary, the Changed footnote and body, the Re-confirm toast and error, the filtered-empty line. The Library tile and the rail/strip status gain the Centering label (`Confirmed · Centering PSA 10`). Bare `PSA N` remains only as a pill, a stamp, or a chip under a Centering label. A scan of all Copy strings confirms it. |
| "Couldn't copy" lacked the why | Major | The shipped strings now say `Couldn't copy: this browser blocked the clipboard.` plus the fix, on both devices (matches E21). |
| Home success, Scan phone success, Phone connect phone Empty had no words | Major | Each now states its copy or an explicit by-design exemption with the reason (Home: the next-step line and counts, no toast; Scan phone: the door's count, no toast; Phone connect phone Empty: shows Connected, no separate empty copy). |
| Export named four ways | Minor | `Export CSV`, `Export JSON`, `Export report image`, scoped by the group head `This scan` (Library: `Export CSV`, scoped by its note). |
| Two names for Changed | Minor | "Changed since confirmed" is the name; the short chip `Changed` is allowed in the rail, strip and tile corner, with the full phrase as its accessible name. |
| `Leave for Unfinished scans` was 26 characters | Minor | `Leave for Unfinished` (20). |
| "10" used as a verb | Minor | `3 cards are PSA 10 on centering.` |

**Phase 5 review, attempt 2: how each finding was resolved**

| Finding | Severity | Resolution |
|---|---|---|
| Stamp errors lack a why; still-down banner lacks a fix | Major | The stamp stays short for its header room; a note under the header (save failed while connected) and the connection banner (offline) carry the why and fix, and the stamp's accessible description repeats them. Still-down now ends `Check the PC is on and on the Wi-Fi, then try again.` |
| Held-edit loss not stated | Major | Stated in the banner, the held-edits note, the Leave step's unsaved line and the Confirm-didn't-save string: closing or reloading loses them (matches Flow 1). |
| Calm sample broke the on-centering rule | Major | Samples swept: `PSA 9 on centering. 0.10 mm past the 10 line.`; the live sample now leads with `Centering`. |
| SGC shown with no source | Major | Chosen: a defined missing-data state, `SGC n/a`, no ¹, footnote `n/a: The Bench has no SGC figures yet.`, an SGC group in Compare graders saying the same; applied in the line, accessible name, dialog and length notes. |
| A single card not found among others | Major | Counts are labelled as found cards (rail head, strip sheet title, accessible names); a `Missing a card?` line sits at the foot of the rail and strip sheet and under the sheet-complete summary, with `Re-detect scan`; register row E24. |
| Leave step nags | Minor | Accepted with rationale. The step exists because Back and the top-bar links are easy mis-taps that would silently skip cards (N7), it costs one tap, and Stay is primary only to honour "one primary". The copy now carries no pressure: `Everything's saved, so you can pick them up later.` |
| Compare graders rows had no copy | Minor | Per-grader row copy and the ¹ rule written (see Compare graders). |
| "Only" in grader footnotes | Minor | Reworded: `PSA's line is checked against PSA's own standard. The others aren't yet.` and `This view covers front centering.` |
| Wordless loading states | Minor | Reasons stated (Home, Unfinished scans). |
| Empty-Library wording | Note | One wording: `No confirmed cards yet. Measure a card on a scan and press Confirm card. It lands here.` |
| Sheet-complete no-10s line | Note | `None are PSA 10 on centering on this scan.` |
| `Lovely.` asymmetry | Minor (accepted) | Accepted with the reviewer's condition recorded: no praise or celebration is ever added to a miss in later copy. |

**Heuristic self-pass on the words** (Nielsen, 1994): #1 every wait names its verb ("Copying 2 of 5", "Turning the card…"); #2 plain words, "scan" for the user and "sheet" kept internal; #3 Stay is always the default and every Undo is named; #4 one label per action, Try again throughout; #5 the Leave and Changed-card steps state what is kept before what changes; #6 recognition: statuses are words as well as shapes; #7 the Ctrl+Enter and Ctrl+Z hints sit in the keyboard hint; #8 the verdict has one sentence only (the margin line); #9 every error follows what, why and fix; #10 Help opens the checklist and first-use hint is recallable in More.

---

### Mock-review resolutions

| Finding | Severity | Resolved by |
|---|---|---|
| 1. "Next scan →" reads as next card and sits by Confirm | Major | Next scan is sheet-level only and carries the next sheet's name and count. It lives in the sheet-complete banner (desktop) or panel (phone), never in the rail or strip and never beside Confirm. Leaving early goes through the Leave step, which states the count (4.0). |
| 2. Phone strip shows 5 of 9; no statuses | Major | The strip lists every card with a status shape and full accessible status (including Can't be scored), a "N of M done" count, an edge fade, and a "+N" chip (4b). |
| 3. Reset at the same weight beside Rotate / Confirm; no undo | Major | Reset is tertiary at the far end of the tools row (desktop) or the last, separated item in More (phone). It has an Undo toast and Ctrl+Z. Rotate and un-confirm get Undo too (4.0). |
| 4. Phone strip labels below 4.5:1 | Major (carry) | Structure: labels sit on the strip item at a size Phase 3 must clear at 4.5:1; status is never colour alone. The contrast is resolved in Phase 3 tokens (DW-3.2). |
| 5. Phone card area about 42% | Minor | Stage ≥55% of usable height (≥50% on small phones): 2-line verdict at rest, single-row dock, secondary tools in More (4b). |
| 6. SVG annotation text shrinks to 9px | Minor | The legend and active-guide name live in HTML (readout or chip), not inside the scaled SVG (4a, 4b). |
| 7. Phone headline doesn't name the worse axis | Minor | Worse-axis tag on line 1, both devices (4.0). |
| 8. "0.3 mm to spare" lacks a reference; verdict looks final | Minor | The margin line names the 10 line every time; status is Live, Confirmed or Changed since confirmed (4.0). |
| 9. Empty gap above Confirm (desktop) | Minor | Confirm sits directly under the verdict; the readout and border widths follow it (4a). |
| 10. Nudge pad right-thumb only | Minor | Handedness setting mirrors the dock, side column and loupe preference (4b, 4c). |
| 11. Detector `nested-cards` (grade stamp) | Minor | No change: the grade is a stamp, not a container (Phase 4 note). |
| 12. Em dash in product copy | Minor | Phase 5 (copy). |
| Note: ↑↓ shown for a vertical guide | Note | Only the arrows for the active axis are shown and hinted (4a, 4b). |
| Note: keyboard model not built | Note | Keyboard model specified (4.0); built at implementation. |

### Heuristic self-pass (pre-review)

The builder walked Nielsen's 10 heuristics (1994) over these specs before review. This is a self-check; the formal design-review-agent pass is the phase's REVIEW gate (DW-2.4). It finds likely problems, not real-world frequency.

| # | Heuristic | Outcome |
|---|---|---|
| 1 | Visibility of system status | Saved stamp, Live / Confirmed status, progress counts, analysing states and connection banner are all specified. **Fixed during drafting:** the phone strip lost statuses in the mock. |
| 2 | Match with the real world | Sheet vs card is kept distinct in placement and label structure ("Next scan" carries a sheet name). Final words: Phase 5. |
| 3 | User control and freedom | Undo for Reset, Rotate, withdrawing a confirmation and Dismiss. Undo changes takes a confirmed card back to its confirmed state. Back always works; the Leave and Changed-card steps offer Stay; a return toast follows a system back. |
| 4 | Consistency and standards | Same verdict order and status vocabulary on both devices; tab bar on phone; on desktop the Cheppy icon at the start of every page head (revised 2026-12-01). |
| 5 | Error prevention | **Fixed during drafting:** the double-tap-Confirm-into-next-card risk (guard, 4.0). **Fixed in review 2:** a confirmed card can no longer drop out of the Library silently (confirmed record stands, 4.0). Next scan is far from Confirm; Reset is set apart; sticky line selection. |
| 6 | Recognition over recall | Thumbnails on sheets; the active-guide chip names the line; the hint shows the right arrows; filter chips carry counts. |
| 7 | Flexibility and efficiency | Keyboard nudges plus Ctrl+Enter / Ctrl+Z; auto-advance; Continue; PSA 10 filter one tap away. |
| 8 | Aesthetic and minimalist design | Phone secondary tools moved to More; verdict lines 3–4 shown on demand on short phones. |
| 9 | Help users recognise, diagnose and recover from errors | Every error state says what happened and gives a fix (Retry, checklist, rescan advice). |
| 10 | Help and documentation | Phone connect checklist; learning-note Details; image-quality note. |

**Accepted trade-off, with rationale:** on short phones, the other-companies line and both axes are one tap away, not shown at rest. The plan's constraint that the card stays the visual dominant, and mock-review Minor 5, outweigh keeping line 3 always visible. The priority order inside the block is unchanged, and desktop and taller phones show all four lines at rest.

### Review attempt 1: how each finding was resolved

Every Major from the Phase 2 review (`.design-foundations/build/2026-11-17-centering-bench-phase-2-review.md`) is resolved below. None is accepted unresolved.

| Finding | Severity | Resolution |
|---|---|---|
| 4d had bare "N/A." cells with no reason | Major | Every N/A in 4d now states its reason. Phone hover cells say "touch has no hover". |
| 4d was missing interactive elements | Major | Rows added for: More sheet Close / scrim, the stage-error Retry / Back, First-use hint Got it, How guides move, and the collapsed strip row (landscape). |
| P2 contradicted P6 (a resting thumb re-picked the frame line) | Major | P2 now makes selection sticky to the whole side: a touch anywhere in an active side keeps its line. Only ⇄, or touching another side, changes the line. P6 references P2. |
| The loupe could cover the guide during a relative drag | Major | L3–L4 now set constraints on both the thumb (56pt, never below it) and the guide (the loupe lies wholly on one side of the active line, at least 16pt away). Candidates start beside the magnified point. The claim that a spot always exists is argued from card geometry. |
| Landscape left the header controls unplaced | Major | 4b landscape now specifies a 320pt side column. Its header row holds Back, "Card N of M" with the Saved stamp, and More. The dock is sized to 304pt. Also specified: the height budget, the collapsed strip below about 330pt, and the banner's placement. |
| No teaching for the phone gesture model | Major | First-use hint H1–H4: shown on first use; dismissed by Got it or the first drag; recalled from More; ⇄ cue kept in the chip. |
| "Back to Scan" lands on Unfinished scans | Minor | The label names the real destination ("Back to Unfinished scans"). IA N14 and the desktop navigation row were updated to match. |
| Confirm / un-confirm double-tap from Library | Minor | A 600 ms toggle guard on every path. *Superseded in attempt 4 by the user decision that Confirmed is not pressable (4.0 item 7).* |
| No Analysing tile state; empty-state primaries unclear; Done / "Go to Home" pair | Minor | Analysing tile state added. The empty states name **Go to Library**, **Go to Scan** or **Show all** as the one primary. "Go to Home" was removed from Phone connect (Done is the single connected-state primary). |
| Flow 1 vs 4e on can't-be-scored guides | Minor | Flow 1's Error row was aligned: a cut-off card offers Rotate only; "Needs guides" is the scorable, place-by-hand case. |
| Missing phone control rows; no target spacing | Minor | A shared phone controls table was added in Conventions, plus per-screen rows for Retry, banner and empty-state routes. Adjacent targets keep 8pt gaps. |
| 4a priority vs position | Minor | The list is labelled "by importance, not by position". |
| Accessible names for ⇄ and ⋯ | Note | Stated in Conventions. |

### Review attempt 2: how each finding was resolved

From `.design-foundations/build/2026-11-17-centering-bench-phase-2-review-2.md`.

| Finding | Severity | Resolution |
|---|---|---|
| A Library-entered confirmed card could silently leave the Library after a nudge and Back | Major | One rule: **the confirmed record stands until the user decides** (4.0).<br>- An edit makes the card Changed, but its Library entry, filter grade and calibration row stand.<br>- Leaving a Changed card by any route that can be paused, from any entry (Library included), asks first: Re-confirm (primary), Undo changes (back to the confirmed snapshot), or Stay.<br>- Routes that can't be paused leave the card Changed, with its record intact.<br>- Withdraw confirmation is the only way out of the Library, and it has Undo.<br>- Applied to Flow 4, the 4.0 status, the card statuses, Confirm, Rotate, Reset, the e-Reader toggle, the menus, the Library tile and 4d (new rows for the Changed-card step and for Undo changes / Withdraw confirmation). |
| The phone other-companies line had no target; rows listed only a height; Scan's empty door was shown disabled beside the new primary | Minor (DW-2.5) | Other-companies line: its own row, full width × ≥44pt, separate from the expand toggle (lines 1–2 only). Every phone row now gives width × height. Scan phone empty: the door is hidden and Go to Library takes the slot, matching the "old primary hidden" rule. |
| Phone connect auto-return made Done unreachable | Minor | Auto-return happens only after the takeover or Try again. When the user opens the screen while connected, it stays until Done. |
| "Next scan…" from a Library entry | Minor | Hidden when the sheet was entered from the Library; reason in 4d. |
| "Go back" undefined; dock-to-Confirm gap | Minor | Go back re-opens the confirmed card without undoing it or re-triggering auto-advance. A 16pt gap above Confirm, in the portrait height budget (308pt). |
| Status shapes with no visible text | Minor | The current card's status is shown in text in the header. The strip count opens the strip sheet, which lists every status in words. |
| 11-row More sheet; landscape height | Minor | Grouped: This card / View / This sheet / Help / Reset. Its maximum height leaves a 44pt scrim and the body scrolls with a fixed header. Behaviour below about 292pt is specified. |
| Desktop hit band 16 px | Minor | 24 px band. Where guides are closer, the WCAG 2.5.8 equivalent exception applies (Tab, nudge buttons). |
| Held offline edits only in page memory | Minor | Accepted risk, with the rationale in Conventions (last save wins with no device marker, so a replay could overwrite newer PC work). The loss is bounded and disclosed, and confirmed records are safe. To revisit with NEW #7. |
| Phone content-block order | Minor | Phone measuring, Unfinished and Library lists are labelled as layout order, each with a stated priority line. Other lists say "priority order; also top to bottom". P2 wording fixed. |
| Tablet model; Library primary after selection | Note | Tablets: desktop layout plus the phone stage rules, to be confirmed in Phase 4. The PSA 10 chip stays primary once selected. |

### Review attempt 3: how each Major was resolved (user-approved extra attempt)

From `.design-foundations/build/2026-11-17-centering-bench-phase-2-review-3.md`. This pass is limited to the four Majors and the user's decisions.

**User decisions, 2026-11-17 (recorded as user-approved):**
1. The "Changed since confirmed" rule (Decision 14, NEW #15) is **approved** as a deliberate exception to the plan's frozen-behaviour constraint.
2. **The Confirmed button is not a toggle.** On an unchanged confirmed card it is not pressable. Withdraw confirmation lives only in More / the sheet menu, with its Undo toast.

| Finding | Severity | Resolution |
|---|---|---|
| Library phone had two primaries in filtered-empty | Major | In filtered-empty the chip row is hidden and Show all is the one primary. The message names the active ceiling. This follows the hidden-not-demoted rule. |
| The strip sheet had no 4d rows and no Close / scrim targets | Major | 4d rows for the strip sheet's card rows and its Close / scrim, with all 8 states. Controls rows for the strip sheet's rows, Close and scrim. A shared "any bottom sheet" Close and scrim row in Conventions covers Sort, the row ⋯ sheet and Compare graders. |
| Phone connect, reached from Help while offline, had no exit | Major | Back (≥44 × 44pt, naming its origin) whenever the screen was opened from somewhere. It works offline and keeps held edits. Try again or Done stays the one primary. The takeover has no origin, so it has no Back. |
| The Confirmed button doubled as withdraw | Major | Resolved by user decision 2: not pressable. Updated in 4.0 items 6–7, the 4.0 rule, the 4d Confirm row, Flow 4 and NEW #14. |

### NEW requirements raised by these specs

App work that the redesign adds on top of frozen behaviour. Each item is needed for the spec as written.

1. Auto-advance after Confirm (from Scan only), with the double-tap guard (4.0).
2. Undo for Reset guides, Rotate 90°, withdrawing a confirmation, and Dismiss. This needs a snapshot of guides, angle and confirmed flag; Rotate undo turns the card back on the server (4.0).
3. The Leave step, and the return toast after a system back (4.0).
4. The phone pick model: side regions, sticky line, ⇄ switch, relative drag, and loupe placement (4c). Also the single-row dock, the More sheet, and the handedness setting saved per device (4b).
5. Press-and-hold repeat on nudge and straighten (phone).
6. Ctrl+Enter to confirm and Ctrl+Z to undo (desktop).
7. A device marker on saves, for the cross-device stamp and notice (server).
8. Phone access: the server listens on the home network, the QR panel exists, and it detects a connected phone (server and `run.ps1`).
9. The margin line in the Library data, if it isn't stored.
10. Optional: a cached app shell so the phone can show the can't-reach screen on a failed first load.
11. The learning note moves from a hover tooltip to a Details disclosure on Home.
12. Export CSV offered on the phone (no server change).
13. The phone first-use hint and its "How guides move" recall, with a seen-flag per device (4c, H1–H4).
14. Confirm is not a toggle (user decision, 2026-11-17): the Confirmed state is not pressable, and Withdraw confirmation lives only in More / the sheet menu, with Undo (4.0). This supersedes the earlier 600 ms toggle guard.
15. **Confirmed record stands until the user decides** (4.0). This replaces today's "any edit un-confirms". It needs:
    - a saved snapshot of the confirmed state in the sheet's saved state;
    - a Changed status in the sheet state and the Library data;
    - the Library and calibration log keeping the confirmed record until Re-confirm or Withdraw;
    - the Changed-card step;
    - Undo changes and Withdraw confirmation in the menus.
16. Status in text on the phone header, and the strip sheet doubling as the legend (4b).
17. SGC centering thresholds in the Compare graders view and the other-companies line (Phase 5 copy; the current app has BGS, CGC and TAG only), and the ¹ markers with their footnote on every company until each threshold is verified.
