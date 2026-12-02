# Centering Tool

Measures PSA-style centering ratios from a flatbed scan of trading cards. Point it at a
sheet with several cards on it; it finds each one, turns it upright, straightens it,
traces the cut edge and the printed frame, and gives you `L/R` and `T/B` in the form PSA
prints on the flip — then lets you drag all eight guides before you trust the number.

By default it runs entirely on your machine, reading scans from disk and uploading
nothing. It can also be [hosted](#hosting-it) on a server of your own.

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

## Hosting it

The same app runs on a server in Docker, for anyone to use, with no accounts. The plan
for getting there is in [PLAN-public.md](PLAN-public.md). The server side (phase 1) and
the in-browser Library (phase 2) are built. The installable app (phase 3) is built
too: it installs to a phone's home screen or a computer's app
list and opens full screen, and it opens without a connection (measuring still needs
one). Installing needs HTTPS, which both hosting setups below provide. The in-app
camera (phase 3c) is built too: on a phone, **Take photo** opens a camera inside the
app on the main back lens (never the 0.5× ultra-wide), at 2× where the phone allows,
with a card frame and a bubble level.

The page asks `/api/mode` which Library to use. The owner (at home, or signed in with
the owner key) gets the server's, exactly as before. Everyone else gets one kept in
their own browser (IndexedDB, `static/store.js`): each upload goes to `/api/jobs`, and
once it's measured the analysis and card pictures are copied into the browser, so the
sheet still opens, edits and confirms after the server deletes the picture. Only
turning a card needs the server's copy. The Library page has **Back up** and
**Restore** (one `.json` file, pictures included) and a CSV export. To try the visitor
version at home, open `http://127.0.0.1:8787/?lib=browser`.

**Who can do what.**

- **Visitors** measure pictures through `/api/jobs`. Each upload becomes a job under a
  random id that nothing lists, and it's deleted after 24 h. Visitor limits:
  - 20 MB and 50 MP per picture
  - 10 pictures an hour per address
  - a "busy" answer once 20 jobs are waiting
- **The owner** signs in once at `/owner` with `BENCH_OWNER_KEY`, which sets a
  year-long cookie. The owner has no limits, uses the server-side Library and Scan
  pages, and is the only one whose confirmations feed `/api/tuning`. Visitors' pages
  don't send calibration records, and the server drops any that arrive.

**Measuring in parallel.** Each analysis runs in a worker process, one per CPU core
(at most 8). Each job first reserves an estimate of its memory, at 35 bytes a pixel,
from a budget of 75% of the server's RAM. Phone photos (about 6 MP, about 0.4 GB
reserved) run side by side. A job that doesn't fit waits and reports `waiting`. A full
1200 dpi sheet reserves about 2.3 GB, so on a 4 GB server it runs alone for its
40–60 s. An 8 GB server lets visitors carry on beside it.

**Photo warnings.** A finished job's `analysis.warnings` lists, without blocking the
measurement:

- `ultra-wide-lens`: the photo's EXIF says it came from a 0.5× lens, whose curvature
  `photo.py` can't undo
- `steep-angle`: the card's outline is more than 10% keystoned

**What the server needs.** At least 4 GB of RAM: a 1200 dpi letter-size sheet is
about 400 MB in memory before detection even starts. It also needs a persistent disk,
since jobs, the owner's Library and calibration all live in `/data` inside the
container. A small VPS (Hetzner, DigitalOcean, Linode) with Docker installed and a
domain name pointed at it is enough.

**On the server:**

```sh
git clone <this repo> && cd centering-bench
cp .env.example .env      # set BENCH_DOMAIN and BENCH_OWNER_KEY
docker compose up -d --build
```

`compose.yaml` runs the bench behind [Caddy](https://caddyserver.com), which fetches the
HTTPS certificate for `BENCH_DOMAIN` by itself. Then visit `https://<domain>/owner`
once on each of your devices.

**The API** (all JSON except images):

| Call | What it does |
|---|---|
| `GET /api/mode` | `{owner, hosted, library: server / browser, jobTtlHours, maxUploadMb}` |
| `POST /api/jobs` (form field `file`) | Upload a picture → `{id, expiresInHours}` |
| `GET /api/jobs/<id>` | `{state: queued / waiting / running / done / error, stage, error, analysis}` |
| `GET /api/jobs/<id>/cards/<i>.jpg?w=1500` | A card, upright and deskewed |
| `POST /api/jobs/<id>/cards/<i>/rotate` | `{"turns": 1}` or `{"to": 2}` → the re-measured card |
| `DELETE /api/jobs/<id>` | Delete the picture now |

**Hosted mode** is set by `BENCH_DATA` (the Dockerfile sets it to `/data`):

| Variable | Hosted behaviour |
|---|---|
| `BENCH_DATA` | `results/`, `uploads/`, `jobs/`, `.thumbs/` and a `scans/` folder all live here instead of next to the code |
| `BENCH_OWNER_KEY` | Required. The server refuses to start in hosted mode without one |
| `BENCH_SCANS` | Defaults to `$BENCH_DATA/scans` instead of the folder above the code |
| `BENCH_BEHIND_PROXY` | `1` behind Caddy (set in `compose.yaml`), so per-visitor limits see real addresses |
| `BENCH_VISITOR_MAX_MB`, `BENCH_VISITOR_MAX_MP`, `BENCH_VISITOR_JOBS_PER_HOUR`, `BENCH_MAX_WAITING`, `BENCH_JOB_TTL_HOURS` | Visitor limits; defaults 20, 50, 10, 20, 24 |
| `BENCH_CPUS`, `BENCH_MEMORY` | Read by both compose files: the container's CPU and memory caps, defaults `4` and `4g`. The bench sizes its worker pool and memory budget (75%) from them. Logs are capped at 30 MB |

**Bringing your Library along.** The Library is the JSON in `results/sheets/`, and it
points at the scan files by name. Copy `results/` to the volume, and put the scans
themselves where they were at home: anything from the folder above this one goes into
`scans/`, and anything you uploaded goes into `uploads/`:

```sh
docker compose cp results bench:/data/
docker compose cp uploads bench:/data/
docker compose cp ../my-scans/. bench:/data/scans/
```

For a 100 MB scan, uploading through the app is slow on a home connection. Phone photos
or `scp`-ing scans straight into `scans/` both work better.

**Cloudflare instead of Caddy.** `compose.cloudflare.yaml` swaps Caddy for a Cloudflare
Tunnel: no open ports and no certificate to manage, on a VPS or a PC at home. Create a
tunnel in the Cloudflare dashboard with a public hostname pointing at
`http://bench:8787`, put its token in `.env` as `CLOUDFLARE_TUNNEL_TOKEN`, then run
`docker compose -f compose.cloudflare.yaml up -d --build`. The measuring still runs in
the bench container, since Cloudflare Pages and Workers can't run the Python detection.
Two limits apply: Cloudflare's free plan refuses uploads over 100 MB, so the biggest
1200 dpi scans are better copied into `scans/` directly, and a request may take at most
100 s, which is fine because the page checks a job's progress rather than waiting on it.

**Other hosts.** Anything that runs a Dockerfile with a persistent volume at `/data`
works the same way: Fly.io, Railway, or Render with a disk. Set `BENCH_OWNER_KEY` as a
secret, give it 4 GB of RAM, and make sure the host serves it over HTTPS. Run one
instance only: the worker pool, the memory budget and the owner's open sheet all live
in that one process. Add RAM and cores to grow instead.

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
    server.py            Flask service and JSON API
    jobs.py              hosted measuring: job folders, worker pool, memory budget, photo warnings
    static/index.html    the whole UI
    static/store.js      visitors' Library in the browser (IndexedDB), with backup/restore
    static/camera.js     in-app camera: main back lens, 2x, card frame, bubble level
    static/sw.js         service worker: keeps the app's files for instant and offline opens
    static/manifest.webmanifest, static/icons/   what makes it installable
    run.ps1              first-run setup and start
    Dockerfile           the bench as a container, for hosting
    compose.yaml         bench + Caddy (HTTPS) for a server; settings in .env
    compose.cloudflare.yaml  bench + Cloudflare Tunnel instead of Caddy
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
