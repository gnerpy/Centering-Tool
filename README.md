# Centering Tool

Measures PSA-style centering ratios from a flatbed scan of trading cards. Point it at a
sheet with several cards on it; it finds each one, turns it upright, straightens it,
traces the cut edge and the printed frame, and gives you `L/R` and `T/B` in the form PSA
prints on the flip — then lets you drag all eight guides before you trust the number.

Runs entirely on your machine. Scans are read from disk and never uploaded.

## Running it

```powershell
.\run.ps1
```

First run builds `.venv` and installs Flask, Pillow and NumPy; after that it just starts
the server and opens <http://127.0.0.1:8787/>.

Images are read from three places: the folder **above** this one, where your own scans
live; `uploads/`, where anything you add through the app is copied; and `samples/` (ships
with the repo, so a fresh clone has something to open straight away). To read your scans
from somewhere else:

```powershell
$env:BENCH_SCANS = "D:\scans"; .\run.ps1
```

`BENCH_PORT` changes the port (default 8787).

## Using it

The app opens on **Home**, with two ways in: **Scan** and **Library**.

1. **Scan** asks what you want to scan:
   - **Choose from your gallery** opens a file picker (or drag files onto it). The files
     are copied into `uploads/` and you land on the list below, with them at the top.
   - **Uploaded, not scanned yet** shows a thumbnail of every image that isn't finished,
     marked **New**, **Started**, or **2 of 4 done**. **Dismiss** hides one you'll never
     finish (nothing is deleted; **Show dismissed** brings it back).
2. Click a sheet. Cards appear down the left, and it opens on the first card still to do.
3. Check the eight guides on the card in the middle. Solid lines are the cut edge,
   dashed lines the printed frame.
4. Drag a guide, or tab to one and nudge with the arrow keys — 0.02 mm a press, 0.2 mm
   with Shift. The loupe under the card shows the guide at 6×.
5. **Rotate 90°** if a card came out sideways or upside down; it re-measures in the new
   orientation.
6. **Confirm card**. The verdict shows the worse axis, what PSA grade centering allows, and
   how far it is from the 10 line in mm. When the Confirm that finishes a sheet opened from
   Scan lands, a banner offers **Next scan →**, and the sheet leaves the Scan list. A card cut
   off by the edge of the scan can't hold a sheet back.
   Editing a confirmed card doesn't drop it from the Library: it becomes **Changed**, and the
   Library keeps the confirmed reading until you **Re-confirm**, **Undo changes**, or
   **Withdraw confirmation** (which has its own Undo).
7. **Library** shows every confirmed card with its ratios and grade ceiling. Filter by
   ceiling, sort by how well centred it is, or **Export CSV** to
   `results/library-centering.csv`. Click a card to open it again with its saved guides.

**Export CSV** / **Export JSON** on the measuring screen still write one sheet to
`results/<scan name>-centering.csv`.

### What gets saved, and where

Everything you do to a sheet — guide positions, rotations, straightening, e-Reader,
which cards are confirmed — is saved a moment after you stop, to
`results/sheets/<folder>__<file name>.json`. Reopening the sheet (or re-detecting it)
puts it all back. Those files are tracked by git, so commit them and your Library is on
both machines; scans themselves stay out of the repo. Card pictures for the Library and
the Scan thumbnails are cached in `.thumbs/` (ignored by git) and rebuilt on demand, so a
Library card that came over through git shows up once the scan it came from is on that
machine too.

## Fine-tuning as the database grows

Every card you confirm is also evidence, not just a result. Pressing **Confirm card**
appends a record for it to `results/calibration.jsonl` straight away — no export needed —
and that file is tracked by git, so what you learn on one machine is available on the
other the next time you pull. Confirming the same card again after more adjustment
replaces its earlier record (only the latest one per card counts), and **Withdraw
confirmation** withdraws it.

Two things get learned from it. The first is where to park a guide the auto-trace
couldn't find at all. Every card gets a `kind` — `bordered`, `full-art`, `no-frame`, or
`unreadable` — and a side with no trace and no rough guess starts from a flat,
kind-level number (1.3 mm for full art, 2.4 mm for everything else) that was originally
just a guess of mine. Once three or more sides of that kind have started that same
blind way and been placed by hand on a confirmed card, `/api/tuning` replaces the guess
with the **median** correction actually made, and every card measured afterward starts from that instead —
across sessions and machines, since the log is what's shared, not a model file. The
small `tuned from N confirmed cards` note in the header (hover it) shows the current
numbers and how many corrections built each one.

This is deliberately narrow: it only touches the single fallback number used when
nothing else was found, and only from sides that were genuinely blind (a side the
tracer or its guess did find is excluded, so fixing one doesn't quietly bias the other).
A side you never touched is excluded too: it is still sitting on the guess, and counting
it would only teach the guess to itself.
A card style you photograph often — say, a specific full-foil promo run — will pull that
number toward its own true border width after a handful of confirmations, the way the
Jolteon fix in this repo's history did by hand for one card.

The second is how far off the tracer usually is when it **did** find an edge. For every
traced side on a confirmed card, the difference between the border width the trace
started at and the one you confirmed is a measure of the trace's error; a side you left
alone counts as zero, since you looked and agreed. Once a `kind` has three or more such
sides, the **median** difference is added to every future trace of that kind, moving the
guide out (a wider border) or in. Two guards keep one bad trace from skewing it: a side
corrected by more than 1 mm is skipped, since that was a trace of the wrong thing (a
sleeve, a shadow) rather than a slightly-off trace of the right one, and the shift is
capped at 0.4 mm.

Be clear about what this buys. The same shift on opposite sides mostly cancels out in
the ratio, so it makes the starting guides closer and saves nudging, but it doesn't make
a ratio more accurate on its own: your placement still decides that. And a side-specific
difference — the tracer reading tops worse than bottoms, say — isn't learned; that needs
far more cards before it can be told apart from one card's own printing.

## How the measurement works

Centering is the ratio of opposing border widths: the gap between the card's cut edge
and the edge of the printed frame. Two rectangles, four numbers.

- **Finding cards.** Threshold against the platen, project onto rows and columns, cut at
  the gaps. Each card gets its own crop, grown outward only as far as the background
  stays blank, so it never picks up the card lying next to it.
- **Turning it upright.** Cards scanned sideways are rotated a quarter turn; then each of
  the four edges is fitted with a line and the crop is rotated by the mean, which fixes
  the degree or so of skew that laying a card on glass always introduces.
- **The two rectangles.** A card's border colour runs right up to the cut edge, so both
  rectangles come out of one band of colour: its outside is the cut edge, its inside is
  the frame. The colour is learned from a thin ring on the card being measured — no
  hard-coded Pokémon yellow — sampled at several depths, and the depth that yields a
  63 × 88 mm rectangle is the one that was right. That size check is also what rejects a
  penny sleeve, which reads about a millimetre outside the real edge.
- **Edges off the platen.** An edge that ran past the glass is rebuilt from the opposite
  edge using the 63 × 88 mm card size, and flagged, so you can see the ratio is inferred
  rather than measured.
- **Full art.** The thin holo frame on a full-art card is not a flat colour and the
  artwork bleeds across it, so no colour rule finds it reliably. Those cards come back
  with the inner guides parked where the frame usually runs, for you to place by eye.

## Scanning for good results

- **Unsleeve the cards.** A penny sleeve puts a soft edge a millimetre or two outside the
  real one, and it is the first thing any detector finds.
- **Leave 10 mm of glass around every card.** An edge past the platen has to be inferred.
- **600 dpi is plenty** — 0.042 mm per pixel, an order of magnitude finer than the
  tolerance, and much lighter than 1200.
- **Scan the backs too.** Centering is graded on both faces, and the back tolerance is
  the looser one.

## What the ratio buys you

| Grade | | Front | Back |
|---|---|---|---|
| PSA 10 | Gem Mint | 55/45 | 75/25 |
| PSA 9 | Mint | 60/40 | 90/10 |
| PSA 8 | NM-MT | 65/35 | 90/10 |
| PSA 7 | NM | 70/30 | 90/10 |

These are ceilings, not predictions — a perfectly centred card can still come back a 7 on
surface or corners. Below PSA 7, centering is almost never what caps the grade.

## Layout

    detect.py            measurement: segmentation, deskew, edge and frame tracing
    server.py            local Flask service and JSON API
    static/index.html    the whole UI
    run.ps1              first-run setup and start
    samples/             one scan to work against anywhere
    uploads/             images added through the app (not tracked)
    results/             exports, calibration.jsonl and sheets/ (saved work), tracked
    .thumbs/             thumbnail cache (not tracked)

## The sample sheet

`samples/sheet-4-cards.jpg` is a 1200 dpi scan of four cards, kept at full resolution
because dropping it to 600 dpi visibly degrades one edge trace. It is deliberately an
awkward sheet, and covers most of what the tool has to cope with:

| Card | What it exercises |
|---|---|
| 1 Moltres ex | full art with no traceable frame; sits at +1.0 deg of skew |
| 2 Kyogre | clean measurement, 54.7 / 45.3 and 45.7 / 54.3 |
| 3 Kyogre | clean measurement, right on the PSA 9 line |
| 4 Groudon | runs off the bottom of the scan, so it cannot be scored |

Every card on it also runs slightly off the left edge of the platen, so all four exercise
the reconstruct-from-63x88 path.
