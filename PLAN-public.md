# Plan: Centering Bench as a public, installable web app

Status: **phases 1 (server), 2 (Library in the browser) and 3 (installable app) built
and tested on a computer, and 3c (in-app camera) built and tested with a fake camera;
4 and 5 not started.** Written 2026-12-01;
phases 2 and 3 added 2026-12-02.

Phase 3 notes, from building it:
- **Not tested on a real phone yet.** "Done when" needs installing from Chrome on
  Android and Safari on iPhone. That needs the site on HTTPS (Caddy or the Cloudflare
  Tunnel), since a service worker only runs on https or localhost.
- **What was tested** in the desktop browser:
  - the manifest and all four icons are served correctly
  - the service worker caches the app's own files and the fonts, and never an API answer
  - with the server stopped, a reload opens the app from cache and a visitor still sees
    their Library; with nothing cached, the offline page shows
  - home mode under the service worker: Library, Scan list and thumbnails all work
- **Offline start-up.** If `/api/mode` can't be reached, the page uses the Library this
  browser had last time, so an installed app opened with no signal still shows the
  visitor's own cards.
- **Updates.** The page and its scripts are fetched fresh whenever there's a
  connection, so a deploy reaches phones on their next open. Bump `VERSION` in
  `static/sw.js` only to throw every cached copy away.
- **GLM** was asked to draft `sw.js` but produced nothing in 12 minutes (rate limit,
  probably), so it was written here instead.
- **Fonts** come from Google and are cached after the first visit. DESIGN.md's
  self-hosted fonts in `static/fonts/` would make the very first offline open match too.

Phase 2 notes, from building it:
- **Who gets which Library.** `/api/mode` decides. The owner (at home, or with the owner
  cookie) keeps the server-side Library, unchanged. Visitors get the browser one. This
  answers open question 1 for now with the lower-risk option: nothing about home use
  changed, so phase 4 (moving Gavin's Library over) is only needed if he wants one Library
  on the hosted site too. `?lib=browser` lets the owner try the visitor version.
- **What the browser keeps.** Each sheet record holds the job's whole analysis, and the
  card pictures are copied at measuring size (1500 px) as soon as the job finishes, not
  only on Confirm. So any sheet, finished or not, still opens and edits after the job
  expires. Only Rotate needs the job; after expiry it says so and asks for a re-upload.
- **Photo warnings** show on the measuring screen (in the existing note above the card)
  and as one line on the Library tile ("0.5× lens · may be off"). The full approved
  design (Retake and "Keep this reading" buttons) isn't built yet.
- **Split of work.** GLM (via opencode) drafted `static/store.js` from a written spec.
  Review and testing caught one bug in it (Back up always failed) before it shipped.
- **What was tested** (visitor mode on a local hosted server, plus home mode):
  - photo upload → measured → rotate → confirm → Library tile with warning
  - server job deleted → reopened from the Library, edited (Changed), undone; Rotate
    explains the picture has expired
  - two uploads at once show "Measuring…" tiles that turn into "New"
  - a 62 MP scan is refused with the limit message
  - back up → clear → restore gives the same sheets and pictures; restoring again skips
    them all; a wrong file is rejected
  - home mode: Scan list, a 4-card sample sheet and the 11-card Library work as before
- **Not done yet:** the Scan page has no samples for visitors, and there's no delete
  for a sheet (Dismiss hides it). Neither blocks launch.

Phase 1 notes, from building it:
- **What was tested:**
  - rotation results are identical to the old code, for a photo and all 4 cards of a scan
  - four phone photos measured at once in about 10 s, where one alone takes about 6 s
  - visitor limits and owner sign-in
  - the lens warning on an EXIF-tagged ultra-wide photo
  - a job interrupted by a server restart starts again by itself
  - the Docker image with a 3 GB / 4-CPU limit
- **Scan/photo fallback.** `samples/sheet-4-cards.jpg` is packed edge to edge, so the
  white-background test calls it a photo. Jobs now try the other method when the first
  finds no card. Home uploads (`uploads/`, through `_analyse`) now do the same and
  remember which way worked, so rendering, rotating and Re-detect follow it. Files in
  the scans folder keep their old behaviour.
- **Big scans block visitors on small servers.** On a 3–4 GB server, one 1200 dpi
  sheet reserves the whole memory budget, and visitors' photos wait behind it (about
  60 s in the 3 GB test). A server with 8 GB or more avoids that.
- **The steep-angle threshold** (keystone above 0.10) is a first guess and still needs
  tuning against real photos.

## Goal

Anyone can open the bench on their phone or computer, photograph or upload a card,
measure its centering, and keep a Library of their cards. There are no accounts.
It installs to the home screen like an app. The owner (Gavin) keeps a private key
that unlocks full-size scans and is the only source of tuning data.

## Decisions made

| Decision | Choice |
|---|---|
| Accounts | None. Each person's Library lives in their own browser. |
| Where the Library lives | The browser's IndexedDB, not sessionStorage (which is wiped when the tab closes). Export/import file for backup or moving to a new device. |
| What the server keeps | Only what it needs while you measure: a temporary job per upload, deleted after a fixed time. No accounts, no permanent copies of anyone's photos. |
| Tuning (`calibration.jsonl`, `/api/tuning`) | Learns only from cards confirmed with the owner key. Everyone *reads* the tuned guesses. |
| Phone app | Installable web app (PWA), not native. See "Why not native" at the end. |
| Hosting | The Docker + Caddy setup already in the repo (`Dockerfile`, `compose.yaml`). |

## How it fits together

```
 phone / browser                                     server (Docker on a VPS)
 ───────────────                                     ────────────────────────
 IndexedDB                                           jobs/<random id>/      ← deleted after TTL
   sheets: guides, rotations, verdicts                 original upload
   thumbs: card crops (for Library + re-editing)       analysis.json (cached detection)
                                                     results/calibration.jsonl  ← owner only
 index.html ── upload photo ──────────────────────►  POST /api/jobs   → {id}
            ◄─ stage (or "waiting for room") ──────  GET  /api/progress?id=
            ◄─ cards, guides, ratios ──────────────  GET  /api/analyse?id=
            ◄─ card image ─────────────────────────  GET  /api/card.jpg?id=&index=
            ── rotate a card ──────────────────────► POST /api/rotate
            ◄─ tuned starting guesses ─────────────  GET  /api/tuning
            ── confirmed-card record (owner key) ──► POST /api/calibration
```

The random job id is the only key to a job. It is never listed anywhere, so one
visitor can't see another's uploads.

### What happens to each endpoint today

| Endpoint | Public mode |
|---|---|
| `upload` | Replaced by `POST /api/jobs` (size-capped, rate-limited) |
| `analyse`, `progress`, `card.jpg`, `rotate` | Kept, addressed by job id instead of file path |
| `tuning` | Kept, read-only for everyone |
| `calibration` | Kept, but ignored unless the owner cookie is present |
| `inbox`, `thumb`, `dismiss` | Gone. "Waiting" becomes this device's unfinished jobs, from IndexedDB |
| `sheet-state`, `library`, `library/thumb`, `library/export` | Gone. Moved into the browser |
| `export` (per-sheet CSV) | Done in the browser and downloaded, instead of written on the server |

## Phases

### 1. Server: jobs, parallel workers, limits, owner key (`server.py`, maybe a new `jobs.py`)

- **Jobs.** Upload → `DATA/jobs/<128-bit random id>/`. Write the detection result to
  `analysis.json` in the job folder so it survives eviction and restarts. This also fixes
  today's slow reopen. A background sweep deletes jobs older than the TTL (24 h).
- **Memory.** Replace the one-sheet global caches (`_analysis`, `photo._CACHE`,
  `detect.get_sheet`) with a small least-recently-used cache keyed by job id (about 2
  decoded images), so two users can't keep evicting each other's sheets and memory
  can't grow without bound.
- **Run analyses in parallel, budgeted by memory.** Measured on 2026-12-01:

  | Upload | Pixels | Time | Peak memory |
  |---|---|---|---|
  | Phone photo | 6 MP | 5 s | ~230 MB |
  | 4-card flatbed sheet | 62 MP | 39 s | ~1.25 GB |
  | Large single-card scan | 58 MP | 11 s | ~1.85 GB |

  So the cost is roughly 35 bytes per pixel. Run each analysis in a worker process
  (a pool sized to the CPU count), which gets around Python's one-core-at-a-time limit
  and returns the memory when the job ends. The worker writes the upright card crops
  into the job folder, so the web process serves images without holding the scan.
  Before starting a job, reserve its estimated memory (pixels × 35 B) from a budget
  of about 75% of RAM; start it if it fits, otherwise it waits. On a 4 GB / 4-core
  server, about 4 phone photos run at once and the rest wait a few seconds. Only big
  scans ever wait noticeably. `/api/progress` shows "waiting for room" only when a
  job really is waiting.
- **Limits for visitors without the owner key:**
  - uploads capped at about 20 MB
  - decoded images capped at about 50 MP, which also guards against "decompression bomb" images
  - about 10 jobs an hour per IP
  - a cap on the queue length
  - The owner key lifts all of these, so 1200 dpi sheets still work for Gavin.
- **Owner key.** `BENCH_OWNER_KEY` replaces `BENCH_PASSWORD`. Gavin visits `/owner`
  once, enters the key, and gets a long-lived cookie. There's no password prompt for
  anyone else. Hosted mode still refuses to start without a key.
- **Calibration.** `POST /api/calibration` returns 202 and drops the record unless the
  owner cookie is present.
- **Photo-quality warnings** (for every photo, including gallery uploads, so they don't
  depend on the in-app camera). `photo.py` corrects camera angle exactly, but **not
  lens curvature**, so:
  - **Lens.** Read EXIF (`LensModel`, `FocalLengthIn35mmFilm`). If the photo came from
    an ultra-wide lens (35 mm-equivalent under about 18 mm, or a lens model naming the
    ultra-wide), return a warning: "Taken with the 0.5× lens; edges may bend. Retake at
    1× or 2×." Show it on the verdict, and keep it in the Library entry.
  - **Angle.** Derive the camera's tilt from the homography `photo.py` already
    computes. Above a threshold, warn "Shot at a steep angle; the far edge is blurrier.
    Retake more square-on." Tune the threshold against real photos.
  - **Curvature, measured.** Optional, later: check how straight the traced cut edges
    are. Bowed edges after perspective correction mean lens distortion or a bent card,
    whatever EXIF says.
  - Warnings never block a measurement. They tell the user how far to trust it.
- **Done when:**
  - an ultra-wide test photo gets the lens warning, and a 1× photo doesn't
  - several browsers can measure different photos at the same time without interfering
  - a job that doesn't fit in the memory budget waits and says so, then runs
  - oversized uploads and request floods are refused with clear messages
  - jobs disappear after the TTL
  - tested in the Docker image

### 2. Client: Library in the browser (`static/index.html`, maybe `static/store.js`)

- A small storage module over IndexedDB with two stores:
  - **sheets:** job id, file name, created, per-card guides, rotation, straighten
    angle, confirmed readout, Changed state
  - **thumbs:** card crops
- When a card is confirmed, save its upright crop at measuring resolution, so the
  Library can reopen and edit the guides after the server job has expired. Rotating an
  expired card asks the user to re-upload.
- Call `navigator.storage.persist()` so the browser is less likely to clear it.
  **iOS Safari deletes website data after 7 days without a visit unless the site is
  installed to the home screen.** The app should say so and nudge people to install.
- The Library, the "Waiting" list and the "Changed / Re-confirm / Withdraw" flow read
  and write the store instead of the server.
- **Export / Import Library:** one `.json` file with thumbnails embedded. Also CSV
  export of the Library, generated in the browser.
- **Done when:**
  - a full Scan → measure → Confirm → Library → reopen → edit round trip works with
    the server's job deleted
  - export → clear site data → import restores everything

### 3. Installable app (PWA)

- **Built 2026-12-02** (see the notes under this phase's heading for what's left):
  `static/manifest.webmanifest` and `static/sw.js` (both served from the site root by
  `server.py`), icons in `static/icons/` made from the mascot on plum (`--plum-3`),
  the head tags, an Install row on Home (Chrome/Edge prompt, or Share › Add to Home
  Screen instructions on iPhone), and an offline banner.
- `static/manifest.json`, icons (192, 512, maskable, Apple touch icon) and theme
  colour from `DESIGN.md`.
- `static/sw.js`: cache the app shell so it opens instantly; show a clear offline
  message. Never cache API responses.
- In `index.html`: manifest link, `theme-color` and Apple meta tags.
- A phone-width (375 px) measuring screen, part of the redesign. Guide dragging needs
  the loupe and nudge buttons to work well by thumb.
- **Done when:** it installs from Chrome on Android and from Safari on iOS and opens
  full screen.

### 3c. In-app camera (`index.html`, maybe `static/camera.js`)

**Built 2026-12-02** as `static/camera.js`, to the approved mock. On phones and tablets
(touch screen, camera available) Scan leads with **Take photo**; desktops keep Upload.
A photo warning on the measuring screen has a **Retake** button.
Tested in a desktop browser with a fake camera feed and fake tilt readings:
- given iPhone-style lens names, it switched from "Back Dual Wide Camera" (what
  `facingMode` picks) to "Back Camera", and set 2× zoom
- the tips sheet shows once and again from "?"; tilted and level states match the mock
- shutter → photo → upload → measured (51.4 / 48.6); a double tap takes one photo
- refused camera, gallery route, Escape to close, desktop hides Take photo
**Still needed:** a real iPhone (Pro and non-Pro) and Android phone, as this section's
"Done when" says, since lens names, zoom and the motion permission only show up there.
GLM was asked to draft it but hung (no output in 15 minutes, as with `sw.js`), so it was
written here.

The phone's own camera app, opened through `<input capture>`, can't be controlled at
all, and recent iPhone Pros switch to the ultra-wide (macro) lens on their own when
held close to a card. So **Take photo** opens a camera view inside the app
(`getUserMedia`) instead:

- **Lens.** List the cameras and pick the main back camera ("Back Camera" on iOS),
  not the ultra-wide and not the combined multi-camera device that switches lenses by
  itself. If the names aren't readable, fall back to `facingMode: "environment"`.
  Browsers name lenses differently, so test on a real iPhone (Pro and non-Pro) and an
  Android phone before trusting it.
- **Distance and zoom.** Ask for about 2× zoom where the `zoom` constraint is supported
  (Chrome on Android). Draw a card-shaped frame over the middle ~60% of the view, so
  people stand back and keep the card in the centre, where any lens bends least.
- **Level.** A bubble level from `DeviceOrientationEvent` (iOS asks permission once,
  on a tap). The shutter shows green when the phone is within about 2° of flat.
- **Resolution.** Ask for the highest resolution available. Use
  `ImageCapture.takePhoto()` for a full-resolution still where it exists (Chrome on
  Android). Elsewhere, including iPhone Safari, capture a frame from the video, which
  is lower resolution than the native camera; say so in the tips.
- **Later:** auto-capture when the phone is level, the card is detected in the frame,
  and the image is sharp.
- **Always offer "Choose from gallery"** as well. The server's lens and angle warnings
  (phase 1) cover those photos.
- **Tips** shown once: lay the card flat, take it out of curved toploaders, avoid glare,
  use 1× or 2× and never 0.5×.
- **Done when:** on a real iPhone and Android phone, the view opens on the main back
  lens (not the ultra-wide), the level responds, the photo gets measured, and the
  gallery fallback works.

### 4. Bring Gavin's existing Library over

- A one-off script that turns `results/sheets/*.json` and `.thumbs/cards/*` into a
  Library export file, imported once on each device Gavin uses.
- Existing `calibration.jsonl` records stay as owner data.

### 5. Before sharing the link

- A short "About / privacy" note: photos are deleted after 24 h, the Library stays on
  your device, and the ratios are estimates, not PSA's grade.
- Remove copy that says "nothing leaves your computer" (already passed to the
  redesign session).
- Watch server memory and CPU for the first week. A 4 GB / 4-core server measures
  about 4 phone photos at once. If people regularly wait, a bigger server raises that
  with no code changes, since the budget follows the RAM and the pool follows the cores.

## Order and who does what

```
redesign session (index.html layout + copy) ──────────┐
                                                      ├─► 2. Library in browser ─► 3b. PWA bits + 3c. camera in index.html
1. server jobs/queue/limits (server.py) ──────────────┘          │
3a. manifest, icons, sw.js (new files) ── any time               └─► 4. migrate Gavin's Library ─► 5. launch
```

- **Phase 1** touches only `server.py`, `photo.py`/`detect.py` caches and Docker, so it
  can run **now, in parallel with the redesign**.
- **Phase 3a** is new files only, so it can run at any time.
- **Phases 2, 3b and 3c** rewrite parts of `index.html`, so they start after the
  redesign's build lands. Ideally the same session does them, since it will know the
  new layout. The camera *screen* should be designed with the phone layout now, even
  though its code comes later.
- The **lens and angle warnings** are server work, so they belong in phase 1.

## Open questions for Gavin

1. **Home use.** Recommended: the local `run.ps1` version uses the same in-browser
   Library, so there's one code path. Today's git-synced Library across your two
   machines would be replaced by export/import, or simply by using the hosted site.
   The alternative is keeping the server-side Library for local mode only, which means
   two data layers in the client to maintain.
2. **Job lifetime.** Is 24 h right? Longer means more disk use and more of other
   people's photos sitting on the server.
3. **Visitor upload cap.** Phone photos only (about 20 MB), or should visitors be
   allowed full flatbed scans too, with a longer queue?
4. **Name and domain** for the public site.

## Why not native

The detection is about 2,600 lines of Python (NumPy, OpenCV). A native app would mean
rewriting and re-validating it in Swift and Kotlin. Full 1200 dpi sheets also need
about 400 MB of memory, which iOS won't give an app. A PWA reuses all of it today. The
one thing native does better is a live camera guide that auto-captures when the card is
square and sharp. That can come later, in the browser or as a native shell, if phone-
photo accuracy turns out to be the weak spot.
