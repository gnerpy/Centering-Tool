# JOURNEY.md - Centering Bench

Companion to `DESIGN.md` (not yet written; locked in Phase 3). This file fixes how the user moves through the Bench on PC and phone. It carries no visual design and no final wording; labels here are architecture, not copy (Phase 5 writes copy).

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
| **6. Submit list** | Opens Library, filters to the 10s, sorts by how well centred, exports CSV, goes to the grading shop. | PC (export) or phone (review) | "Which ones do I send?" | Confident, the payoff | Library's "show me the 10s" is the submission list. Reopen any card from here with its saved guides. |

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
| Desktop | **Top bar**: Home (the mark), Scan, Library, plus a "Open on your phone" entry. Current section is marked. Measuring screen keeps the top bar. | Persistent global nav; contextual back ("Back to Scan" or "Back to Library") beside the sheet title. |
| Phone | **Bottom tab bar**: Home, Scan, Library, thumb-sized, with safe-area padding. The tab bar is **hidden on the measuring screen**; there, a top-left back control returns to the origin, and the bottom is given to the card strip and primary action. | One primary action per phone screen. Never hover-only. |

### Navigation choices and the law behind each

| # | Choice | Device | Law / source | Why it applies |
|---|---|---|---|---|
| N1 | Only two sections (Scan, Library) plus Home; no Settings, Help or More tab | Both | **Hick's law** (Hick-Hyman 1952) | Decision time rises with the number of options; with one clear task per door the user never deliberates. Hick governs choice time, not memory, so the limit is about choices, not a magic count. |
| N2 | Home is a hub whose two options carry live counts | Both | **Hick's law**; **Nielsen #1 visibility of system status** (1994) | Counts answer "what should I do next" without opening either section. |
| N3 | Phone nav is a bottom tab bar, not a top bar or hamburger | Phone | **Fitts's law** (1954); **Jakob's law** (Nielsen 2000) | A thumb reaches the bottom edge with the shortest, largest target; phone users expect tab bars (iOS convention, which the later iOS app also needs). |
| N4 | Desktop nav is a persistent top bar, not a side drawer | Desktop | **Jakob's law**; **Hick's law** | Three labelled links beat a collapsed menu; top bars are the desktop web convention. |
| N5 | Tab bar hidden on the measuring screen on phone; back control top-left; bottom reserved for card strip and Confirm | Phone | **Fitts's law**; **Hick's law**; **Nielsen #3 user control and freedom** | The thumb zone is spent on measuring and Confirm (the primary action) instead of navigation that is rarely wanted mid-card; the labelled back is the clear emergency exit. |
| N6 | Confirm card is the single primary action on the measuring screen, placed in the thumb zone on phone and never beside Next scan or Reset | Both | **Fitts's law**; **Nielsen #5 error prevention** | Large, near target for the most frequent action; separating destructive or sheet-leaving actions prevents the mis-tap the mock review found. |
| N7 | "Next scan" is a sheet-level action that appears only at the end of the sheet or in a "leave sheet" step that states how many cards are unmeasured | Both | **Nielsen #5 error prevention**; **Nielsen #1** | "Next card" is automatic; "Next scan" is a bigger move. Making them different in place and in label stops a user skipping cards by accident. |
| N8 | Unfinished list shows state on each tile (New, Started, "2 of 4 done") with a thumbnail | Both | **Nielsen #6 recognition over recall**; **Nielsen #1 visibility of system status** | The user sees which sheet is which without remembering file names, and visible partial progress shows where to resume. |
| N9 | Library filter is by grade ceiling with "PSA 10" as the first, named option | Both | **Hick's law**; **Nielsen #7 flexibility and efficiency** | The most common question ("show me the 10s") is one tap; deeper filters stay behind it. |
| N10 | The card strip (cards on a sheet) shows all cards or a count and a scroll cue, with per-card status including "Can't be scored" | Both | **Miller/Cowan** (about 4 plus or minus 1 chunks, working memory); **Nielsen #1** | Status is shown rather than remembered, and chunked per card; the cue prevents a hidden card being missed (the mock review's Major). |
| N11 | Loading and "analysing" states show progress within roughly 0.4 s of action | Both | **Doherty threshold** (1982); **Nielsen #1** | Keeps the user and system in flow; anything slower needs an explicit status. |
| N12 | Phone connect is a desktop panel opened from Home and the top bar, not a top-level tab | Desktop (arrival state on phone) | **Hick's law**; **Jakob's law** | It is a one-time setup, not a destination; promoting it would spend a navigation slot on a task done once. |
| N13 | No search; Library filter (grade ceiling) and sort cover finding a card | Both | **Hick's law** (Hick-Hyman 1952); **Miller/Cowan** (working memory) | Each added control adds choice time; a filter plus a sort is a small, recognisable set at this collection size. Search is revisited if the Library outgrows one scroll of filtered results. |
| N14 | Contextual back ("Back to Scan" or "Back to Library") on the measuring screen, returning to where it was entered with filter and sort kept | Both (phone: top-left control) | **Nielsen #3 user control and freedom** (1994); **Jakob's law** (2000) | Two entries lead to one screen, so a labelled back that names its origin is the clear exit; users expect back to return them to where they were. |
| N15 | The desktop measuring screen keeps the top bar | Desktop | **Nielsen #4 consistency and standards** (1994); **Jakob's law**; **Fitts's law** (1954) | The same global nav in the same place on every desktop screen; Home, Scan and Library stay one click away, and a persistent bar at a fixed edge is a fast, stable target. |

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
| **Error** | Phone cannot reach the PC: an error banner says the connection is lost and that edits since the last "Saved" time are not saved; the screen stays readable and the unsaved edits stay on screen while the page remains open; the phone keeps retrying and saves them when the PC answers. If the page is closed or reloaded before then, those edits are lost, and the banner says so up front. A file will not load: that tile shows an error note and a retry; other tiles are unaffected. A card not detected: that card shows "Can't be scored" with a way to rotate or place guides by hand if possible. Save fails: the Saved stamp turns into "Not saved" with a retry. |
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
  -> [Export CSV]  (desktop-only: hidden on phone, where the list is for review; the CSV is written on the PC)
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
        yes -> [adjust] -> [Confirm card] (replaces the earlier record; only the latest counts)
                        -> or [un-confirm] (withdraws it)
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

Reserved for Phase 2 (`## Page specs`, six screens by two devices). Screen names, entries and exits are fixed above: Home, Scan, Unfinished scans, Measuring screen, Library, Phone connect.
