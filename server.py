"""Local web service for the centering bench.

Runs on this machine only.  Scans stay on disk; nothing is uploaded.

    centering-bench\\.venv\\Scripts\\python.exe centering-bench\\server.py
"""

from __future__ import annotations

import csv
import hashlib
import io
import json
import os
import re
import statistics
import sys
import time
import webbrowser
from datetime import datetime

import numpy as np
from flask import Flask, jsonify, request, send_file, send_from_directory
from PIL import Image, ImageOps
from werkzeug.utils import secure_filename

import detect
import photo

PORT = int(os.environ.get("BENCH_PORT", "8787"))
HERE = os.path.dirname(os.path.abspath(__file__))
SCANS = os.path.abspath(os.environ.get("BENCH_SCANS", os.path.dirname(HERE)))
SAMPLES = os.path.join(HERE, "samples")     # ships with the repo, so a fresh
RESULTS = os.path.join(HERE, "results")     # clone has something to open
UPLOADS = os.path.join(HERE, "uploads")     # dropped in through the upload modal
SUFFIXES = (".jpg", ".jpeg", ".png", ".tif", ".tiff", ".bmp", ".webp")

# What you did to each sheet -- guides, rotations, which cards are confirmed --
# one small JSON per sheet. Tracked by git like the CSVs, so the Library is the
# same on both machines. This is what tells the Scan inbox a sheet is finished.
STATE_DIR = os.path.join(RESULTS, "sheets")
# Thumbnails are cheap to rebuild and are images, so they stay out of git.
THUMBS = os.path.join(HERE, ".thumbs")
CARD_THUMBS = os.path.join(THUMBS, "cards")

# Fine-tuning: every confirmed card appends a record here (see /api/calibration),
# and /api/tuning mines it for a better starting guess than these hardcoded
# numbers -- see calibrationRow() in static/index.html for what a record holds
# and why only some sides in it are usable evidence.
CALIBRATION_PATH = os.path.join(RESULTS, "calibration.jsonl")
FALLBACK_INSET_MM = {"full-art": 1.3, "no-frame": 2.4, "unreadable": 2.4, "bordered": 2.4}
MIN_TUNING_SAMPLES = 3   # below this, one odd correction could swing the guess too far
# A traced side corrected by more than this was a trace of the wrong thing --
# a sleeve, a shadow -- not a slightly-off trace of the right one, so it says
# nothing about how far off a good trace usually sits.
MAX_TRACE_MISS_MM = 1.0
MAX_TRACE_BIAS_MM = 0.4  # never let the learned shift move a trace further than this

app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 300 * 1024 * 1024  # a phone photo batch, not a mistake
_analysis: dict[str, dict] = {}
_progress: dict[str, str] = {}


def _roots() -> list[tuple[str, str]]:
    """Folders scans may be read from, as (label, path)."""
    found = [("scans", SCANS)]
    if os.path.isdir(SAMPLES) and os.path.abspath(SAMPLES) != SCANS:
        found.append(("samples", SAMPLES))
    if os.path.abspath(UPLOADS) != SCANS:
        found.append(("uploads", UPLOADS))
    return found


def _safe(path: str) -> str:
    """Keep file access inside a folder we are meant to be reading."""
    full = os.path.abspath(path)
    for _, root in _roots():
        try:
            if os.path.commonpath([full, root]) == os.path.abspath(root):
                return full
        except ValueError:
            continue  # different drive
    raise ValueError("that file is outside the scans and samples folders")


def _looks_like_scan(path: str) -> bool:
    """Mostly-blank, near-white background -- a flatbed scan, not a desk or table.

    A real phone photo's background is essentially never this uniformly
    white, even a plain sheet of paper under room light. Cheap on purpose:
    a coarse resize and the same neutral-and-bright test used everywhere
    else in detect.py for platen.
    """
    try:
        sheet = detect.get_sheet(path)
        small = np.asarray(sheet.image.resize((400, max(1, round(400 * sheet.h / sheet.w)))))
        return float(detect._white_mask(small).mean()) > 0.35
    except Exception:
        return False


def _is_photo(path: str) -> bool:
    """Uploaded photos get perspective-corrected, unless the upload is
    actually a flatbed scan someone dropped through the modal instead of
    copying into the scans folder -- that gets the proper multi-card path."""
    if os.path.commonpath([path, os.path.abspath(UPLOADS)]) != os.path.abspath(UPLOADS):
        return False
    return not _looks_like_scan(path)


def _analyse(path: str, refresh: bool = False) -> dict:
    key = _safe(path)
    if refresh or key not in _analysis:
        def report(label: str) -> None:
            _progress[key] = label
            print(f"[analyse] {os.path.basename(key)}: {label}", flush=True)

        start = time.perf_counter()
        try:
            if _is_photo(key):
                card = photo.analyse_photo(key, progress=report)
                if "error" in card:
                    raise ValueError(card["error"])
                _analysis[key] = {
                    "sheet": {"path": key, "name": os.path.basename(key), "dpi": None},
                    "cards": [card],
                }
            else:
                _analysis[key] = detect.analyse_sheet(key, progress=report)
        finally:
            _progress.pop(key, None)
        print(f"[analyse] {os.path.basename(key)} done in "
              f"{time.perf_counter() - start:.2f}s", flush=True)
    return _analysis[key]


def _render(base_image: Image.Image, card: dict) -> Image.Image:
    """The exact upright, deskewed crop that the card's coordinates describe."""
    crop = base_image.crop(tuple(card["cropBox"]))
    for _ in range(card["quarterTurns"] % 4):
        crop = crop.transpose(Image.ROTATE_90)
    if abs(card["skewDeg"]) > 0.01:
        crop = crop.rotate(card["skewDeg"], resample=Image.BICUBIC,
                           fillcolor=(255, 255, 255))
    return crop


def _turn_card(key: str, data: dict, index: int, turns: int) -> dict:
    """Measure one card again with `turns` absolute quarter turns, in place."""
    card = data["cards"][index]
    turns %= 4
    if _is_photo(key):
        cached = photo.get_cached(key)
        margin_mm = cached.get("knownRectMarginMm")
        w0, h0 = cached["crop"].size
        # a quarter turn swaps width and height; known_rect is orientation-specific,
        # so it has to be recomputed for the post-rotation size, not reused as-is.
        post_w, post_h = (h0, w0) if turns % 2 else (w0, h0)
        known_rect = (photo.known_rect_for_size(post_w, post_h, cached["ppmm"], margin_mm)
                      if margin_mm is not None else None)
        fresh = detect._analyse_crop(cached["crop"], cached["ppmm"], quarter_turns=turns,
                                      bg=cached["bg"], lenient=True,
                                      extra_depths=() if known_rect else photo.TOPLOADER_DEPTHS_MM,
                                      known_rect=known_rect)
        if known_rect:
            fresh["refinedFromOversizedTrace"] = True
        # box/cropBox describe a region of the cached (pre-rotation) image, which
        # _render crops before applying quarterTurns -- so these stay in that
        # image's own coordinate space regardless of how many turns were requested.
        fresh.update({"index": index, "box": [0, 0, w0, h0], "cropBox": [0, 0, w0, h0],
                      "dpi": None, "photo": True, "localization": card.get("localization")})
        ppmm = cached["ppmm"]
    else:
        sheet = detect.get_sheet(key)
        region = {"index": index, "box": card["box"], "cropBox": card["cropBox"]}
        fresh = detect.analyse_card(sheet, region, quarter_turns=turns)
        ppmm = sheet.px_per_mm
    if fresh.get("frame"):
        fresh["measurement"] = detect.measure(fresh["cut"], fresh["frame"], ppmm)
    data["cards"][index] = fresh
    return fresh


def _card_jpeg(key: str, index: int, width: int) -> Image.Image:
    data = _analyse(key)
    card = data["cards"][index]
    base = photo.get_cached(key)["crop"] if _is_photo(key) else detect.get_sheet(key).image
    im = _render(base, card)
    return im.resize((width, max(1, round(im.size[1] * width / im.size[0]))), Image.LANCZOS)


# -- where a sheet lives, and what's been done to it ------------------------

def _identify(full: str) -> tuple[str, str]:
    """(source label, file name) -- a sheet's identity, stable across machines.

    The name alone isn't enough: the same file name can sit in both the scans
    folder and uploads/, and they are different sheets.
    """
    folder = os.path.dirname(os.path.abspath(full))
    for label, root in _roots():
        if os.path.abspath(root) == folder:
            return label, os.path.basename(full)
    raise ValueError("that file is not in a folder the bench reads from")


def _root_for(label: str) -> str | None:
    return next((root for lab, root in _roots() if lab == label), None)


def _state_stem(label: str, name: str) -> str:
    return re.sub(r"[^A-Za-z0-9._-]", "_", f"{label}__{name}")


def _state_path(label: str, name: str) -> str:
    return os.path.join(STATE_DIR, _state_stem(label, name) + ".json")


def _load_state(label: str, name: str) -> dict | None:
    path = _state_path(label, name)
    if not os.path.isfile(path):
        return None
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, json.JSONDecodeError):
        return None


def _write_state(label: str, name: str, state: dict) -> None:
    os.makedirs(STATE_DIR, exist_ok=True)
    path = _state_path(label, name)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(state, fh, indent=1)
    os.replace(tmp, path)  # never leave a half-written file for git to pick up


def _all_states() -> list[dict]:
    if not os.path.isdir(STATE_DIR):
        return []
    found = []
    for fname in sorted(os.listdir(STATE_DIR)):
        if not fname.endswith(".json"):
            continue
        try:
            with open(os.path.join(STATE_DIR, fname), encoding="utf-8") as fh:
                found.append(json.load(fh))
        except (OSError, json.JSONDecodeError):
            continue
    return found


def _progress_of(state: dict | None) -> dict:
    """How far through a sheet you are. Done = every card that can be
    confirmed is confirmed; a card cut off by the platen edge can't be, so
    it never holds a sheet back."""
    if not state or not state.get("cards"):  # dismissed-and-restored is still new
        return {"status": "new", "confirmed": 0, "complete": None}
    cards = state.get("cards") or []
    confirmed = sum(1 for c in cards if c.get("confirmed") and c.get("complete", True))
    complete = state.get("completeCount")
    if complete and confirmed >= complete:
        status = "done"
    elif confirmed:
        status = "progress"
    else:
        status = "started"
    return {"status": status, "confirmed": confirmed, "complete": complete}


def _card_thumb_path(label: str, name: str, index: int) -> str:
    return os.path.join(CARD_THUMBS, f"{_state_stem(label, name)}__{index}.jpg")


def _save_card_thumb(key: str, index: int) -> None:
    label, name = _identify(key)
    os.makedirs(CARD_THUMBS, exist_ok=True)
    _card_jpeg(key, index, 360).save(_card_thumb_path(label, name, index), "JPEG", quality=85)


# --------------------------------------------------------------------------

@app.get("/")
def index():
    return send_from_directory(os.path.join(HERE, "static"), "index.html")


@app.get("/static/<path:name>")
def static_file(name):
    return send_from_directory(os.path.join(HERE, "static"), name)


@app.get("/api/inbox")
def inbox():
    """Every image the bench can read that isn't finished yet, newest first.

    Finished sheets drop out (their cards are in the Library), and so do ones
    you dismissed -- those come back with ?dismissed=1 so they can be restored.
    """
    rows, dismissed, done = [], [], 0
    for label, root in _roots():
        if not os.path.isdir(root):
            continue
        for name in os.listdir(root):
            full = os.path.join(root, name)
            if not os.path.isfile(full) or not name.lower().endswith(SUFFIXES):
                continue
            state = _load_state(label, name)
            prog = _progress_of(state)
            if prog["status"] == "done":
                done += 1
                continue
            stat = os.stat(full)
            row = {
                "name": name,
                "path": full,
                "source": label,
                "sizeMb": round(stat.st_size / 1e6, 1),
                "mtime": stat.st_mtime,
                "modified": datetime.fromtimestamp(stat.st_mtime).strftime("%d %b %Y"),
                **prog,
            }
            (dismissed if state and state.get("dismissed") else rows).append(row)
    order = lambda r: (r["source"] == "samples", -r["mtime"])
    rows.sort(key=order)
    dismissed.sort(key=order)
    return jsonify({"folder": SCANS, "sheets": rows,
                    "dismissed": dismissed if request.args.get("dismissed") == "1" else [],
                    "dismissedCount": len(dismissed), "doneCount": done})


@app.get("/api/thumb")
def file_thumb():
    """A small preview of a whole scan or photo, cached so the inbox is quick
    after the first look -- a 1200 dpi scan is far too big to send as-is."""
    try:
        full = _safe(request.args.get("path", ""))
        stat = os.stat(full)
    except (ValueError, OSError):
        return jsonify({"error": "no such file"}), 404
    tag = hashlib.sha1(f"{full}|{stat.st_mtime_ns}|{stat.st_size}".encode()).hexdigest()[:20]
    out = os.path.join(THUMBS, tag + ".jpg")
    if not os.path.isfile(out):
        os.makedirs(THUMBS, exist_ok=True)
        with Image.open(full) as im:
            im.draft("RGB", (800, 800))  # JPEG decodes at a fraction of full size
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.thumbnail((480, 480), Image.LANCZOS)
            im.save(out + ".tmp", "JPEG", quality=82)
        os.replace(out + ".tmp", out)
    resp = send_file(out, mimetype="image/jpeg")
    resp.headers["Cache-Control"] = "max-age=86400"
    return resp


@app.get("/api/sheet-state")
def get_sheet_state():
    try:
        label, name = _identify(_safe(request.args.get("path", "")))
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify(_load_state(label, name) or {})


@app.post("/api/sheet-state")
def put_sheet_state():
    """Save what's been done to a sheet. `thumbs` names cards just confirmed,
    whose upright crop is saved for the Library so it never has to re-measure
    a sheet just to show you a picture of a card."""
    body = request.get_json(force=True)
    try:
        key = _safe(body["path"])
        label, name = _identify(key)
    except (KeyError, ValueError) as exc:
        return jsonify({"error": str(exc)}), 400
    prior = _load_state(label, name) or {}
    state = {
        "sheet": name,
        "source": label,
        "updated": datetime.now().isoformat(timespec="seconds"),
        "dismissed": bool(prior.get("dismissed")) and not body.get("cards"),
        "cardCount": body.get("cardCount", prior.get("cardCount")),
        "completeCount": body.get("completeCount", prior.get("completeCount")),
        "cards": body.get("cards", prior.get("cards", [])),
    }
    _write_state(label, name, state)
    for index in body.get("thumbs", []):
        try:
            _save_card_thumb(key, int(index))
        except Exception as exc:  # a missing thumbnail is cosmetic; the state is saved
            print(f"[thumb] {name} card {index}: {exc}", flush=True)
    return jsonify({"saved": True, **_progress_of(state)})


@app.post("/api/dismiss")
def dismiss():
    """Hide a sheet from the Scan inbox (a blurry photo you'll never finish),
    or bring it back. Nothing is deleted."""
    body = request.get_json(force=True)
    try:
        label, name = _identify(_safe(body["path"]))
    except (KeyError, ValueError) as exc:
        return jsonify({"error": str(exc)}), 400
    state = _load_state(label, name) or {"sheet": name, "source": label, "cards": []}
    state["dismissed"] = bool(body.get("dismissed", True))
    state["updated"] = datetime.now().isoformat(timespec="seconds")
    _write_state(label, name, state)
    return jsonify({"dismissed": state["dismissed"]})


def _library_rows() -> list[dict]:
    rows = []
    for state in _all_states():
        label, name = state.get("source"), state.get("sheet")
        if not label or not name:
            continue
        root = _root_for(label)
        full = os.path.join(root, name) if root else None
        here = bool(full and os.path.isfile(full))
        for card in state.get("cards") or []:
            if not card.get("confirmed"):
                continue
            readout = card.get("readout") or {}
            rows.append({
                "sheet": name, "source": label, "path": full if here else None,
                "index": card.get("index"), "confirmedAt": card.get("confirmedAt"),
                "kind": card.get("kind"), **readout,
                # edited since it was confirmed; the readout above is still the confirmed one
                "changed": bool(card.get("changed")),
            })
    rows.sort(key=lambda r: r.get("confirmedAt") or "", reverse=True)
    return rows


@app.get("/api/library")
def library():
    return jsonify({"cards": _library_rows()})


@app.get("/api/library/thumb")
def library_thumb():
    """The upright crop saved when a card was confirmed. On a machine that
    never saw it confirmed (the state came over through git, the image
    didn't), it's rebuilt once from the scan -- slow, but only the first time."""
    label, name = request.args.get("source", ""), request.args.get("sheet", "")
    index = int(request.args.get("index", "0"))
    out = _card_thumb_path(label, name, index)
    if not os.path.isfile(out):
        root = _root_for(label)
        state = _load_state(label, name)
        if not root or not state or not os.path.isfile(os.path.join(root, name)):
            return jsonify({"error": "scan not on this machine"}), 404
        try:
            key = _safe(os.path.join(root, name))
            data = _analyse(key)
            saved = next((c for c in state.get("cards", []) if c.get("index") == index), {})
            turns = saved.get("quarterTurns")
            if turns is not None and data["cards"][index]["quarterTurns"] != turns:
                _turn_card(key, data, index, turns)
            _save_card_thumb(key, index)
        except Exception as exc:
            return jsonify({"error": str(exc)}), 404
    resp = send_file(_trimmed_to_card(out, label, name, index), mimetype="image/jpeg")
    resp.headers["Cache-Control"] = "no-cache"  # re-confirming after a rotate replaces it
    return resp


def _trimmed_to_card(path: str, label: str, name: str, index: int):
    """The saved thumbnail is the whole working crop, scanner bed and all.
    The Library shows just the card, so trim it to the confirmed cut edges
    (the snapshot taken at Confirm, so a Changed card still shows what was
    confirmed). Falls back to the untrimmed file if there's nothing to go on."""
    state = _load_state(label, name) or {}
    card = next((c for c in state.get("cards", []) if c.get("index") == index), {})
    snap = card.get("snapshot") or card
    g, size = snap.get("g") or {}, snap.get("cropSize")
    try:
        cw, ch = float(size[0]), float(size[1])
        box = [g["ol"] / cw, g["ot"] / ch, g["or"] / cw, g["ob"] / ch]
    except (TypeError, KeyError, IndexError, ValueError, ZeroDivisionError):
        return path
    with Image.open(path) as im:
        w, h = im.size
        # a hair inside the cut edge, so no sliver of scanner bed survives rounding
        inset = 0.004
        left, top = max(0, (box[0] + inset) * w), max(0, (box[1] + inset) * h)
        right, bottom = min(w, (box[2] - inset) * w), min(h, (box[3] - inset) * h)
        if right - left < w * 0.3 or bottom - top < h * 0.3:
            return path
        buf = io.BytesIO()
        im.convert("RGB").crop((round(left), round(top), round(right), round(bottom))).save(
            buf, "JPEG", quality=88)
    buf.seek(0)
    return buf


@app.post("/api/library/export")
def library_export():
    rows = _library_rows()
    os.makedirs(RESULTS, exist_ok=True)
    out = os.path.join(RESULTS, "library-centering.csv")
    cols = ["sheet", "source", "card", "pairing", "lr", "tb", "leftMm", "rightMm", "topMm",
            "bottomMm", "worst", "ceiling", "kind", "confirmedAt", "flags"]
    with open(out, "w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)
    return jsonify({"written": out, "rows": len(rows)})


@app.post("/api/upload")
def upload():
    """Save picked or dropped photos into the uploads folder, from this machine only."""
    os.makedirs(UPLOADS, exist_ok=True)
    saved, skipped = [], []
    for file in request.files.getlist("files"):
        name = secure_filename(file.filename or "")
        if not name or not name.lower().endswith(SUFFIXES):
            skipped.append(file.filename or "(unnamed)")
            continue
        stem, ext = os.path.splitext(name)
        dest = os.path.join(UPLOADS, name)
        n = 1
        while os.path.exists(dest):
            dest = os.path.join(UPLOADS, f"{stem}-{n}{ext}")
            n += 1
        file.save(dest)
        saved.append(os.path.basename(dest))
    if not saved:
        return jsonify({"error": "none of those looked like image files", "skipped": skipped}), 400
    return jsonify({"saved": saved, "skipped": skipped})


@app.get("/api/progress")
def progress():
    try:
        key = _safe(request.args.get("path", ""))
    except ValueError:
        return jsonify({"stage": ""})
    return jsonify({"stage": _progress.get(key, "")})


@app.get("/api/analyse")
def analyse():
    path = request.args.get("path", "")
    try:
        data = _analyse(path, request.args.get("refresh") == "1")
    except (ValueError, FileNotFoundError, OSError) as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify(data)


@app.get("/api/card.jpg")
def card_image():
    path = request.args.get("path", "")
    index = int(request.args.get("index", "0"))
    width = max(100, min(2400, int(request.args.get("w", "900"))))
    im = _card_jpeg(_safe(path), index, width)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=88)
    buf.seek(0)
    return send_file(buf, mimetype="image/jpeg")


@app.post("/api/rotate")
def rotate():
    """Turn one card by a quarter and measure it again in its new orientation.

    `to` sets an absolute orientation instead -- used to put a card back the
    way it was saved when a sheet is reopened."""
    body = request.get_json(force=True)
    path, index = body["path"], int(body["index"])
    key = _safe(path)
    data = _analyse(key)
    card = data["cards"][index]
    turns = int(body["to"]) if "to" in body else card["quarterTurns"] + int(body.get("turns", 1))
    return jsonify(_turn_card(key, data, index, turns))


@app.post("/api/export")
def export():
    body = request.get_json(force=True)
    path = _safe(body["path"])
    rows = body.get("rows", [])
    fmt = body.get("format", "csv")
    # Results live inside the repo so a measured sheet travels with the code.
    os.makedirs(RESULTS, exist_ok=True)
    stem = os.path.splitext(os.path.basename(path))[0]
    out = os.path.join(RESULTS, f"{stem}-centering.{'json' if fmt == 'json' else 'csv'}")
    if fmt == "json":
        with open(out, "w", encoding="utf-8") as fh:
            json.dump({"sheet": os.path.basename(path), "cards": rows}, fh, indent=1)
    else:
        cols = ["card", "label", "pairing", "lr", "tb", "leftMm", "rightMm", "topMm", "bottomMm",
                "worst", "ceiling", "confirmed", "flags"]
        with open(out, "w", encoding="utf-8", newline="") as fh:
            writer = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(rows)
    return jsonify({"written": out, "rows": len(rows)})


@app.post("/api/calibration")
def calibration():
    """Append confirmed-card records (or retractions) for /api/tuning to learn from."""
    body = request.get_json(force=True)
    rows = body.get("rows", [])
    if not rows:
        return jsonify({"written": 0})
    os.makedirs(RESULTS, exist_ok=True)
    stamp = datetime.now().isoformat(timespec="seconds")
    with open(CALIBRATION_PATH, "a", encoding="utf-8") as fh:
        for row in rows:
            fh.write(json.dumps({**row, "loggedAt": stamp}) + "\n")
    return jsonify({"written": len(rows)})


def _read_calibration() -> list[dict]:
    if not os.path.isfile(CALIBRATION_PATH):
        return []
    records = []
    with open(CALIBRATION_PATH, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                records.append(json.loads(line))
            except json.JSONDecodeError:
                continue  # a half-written line from a crashed append; skip it
    return records


def _current_records(records: list[dict]) -> list[dict]:
    """The latest record per sheet + card, minus ones that were retracted.

    The log is append-only (it's tracked by git, and appends merge cleanly
    across machines), so a card confirmed, adjusted and confirmed again shows
    up more than once; only its last reading is evidence. An un-confirm
    appends a `retracted` record, which withdraws the card entirely.
    """
    latest: dict[tuple, dict] = {}
    for i, record in enumerate(records):
        key = (record.get("sheet"), record.get("cardIndex"))
        if None in key:
            key = ("", i)  # can't tell which card it was; let it stand alone
        latest[key] = record
    return [r for r in latest.values() if not r.get("retracted")]


def _compute_trace_bias(records: list[dict]) -> tuple[dict, dict]:
    """How far a traced frame edge typically sits from where you put it, per `kind`.

    The other half of the blind-guess tuning below: that one learns only from
    sides with no trace, this one only from sides that had one. Each traced
    side gives (confirmed border width - border width the trace started at);
    the median of those, once there are enough, is added to every future
    trace of that kind. Positive means the trace sits too far out (the border
    you confirm is wider than the trace said).

    A side left alone on a confirmed card counts as a difference of zero --
    you looked and agreed with the trace, which is evidence too. The start
    is `traceInsetMm`, the raw trace before any learned shift; records from
    before that field existed had no shift applied, so their autoInsetMm is
    the raw trace already.
    """
    by_kind: dict[str, list[float]] = {}
    for record in records:
        placed = record.get("placedByTrace") or {}
        raw = record.get("traceInsetMm") if "traceInsetMm" in record else record.get("autoInsetMm")
        raw = raw or {}
        confirmed = record.get("confirmedInsetMm") or {}
        for side in ("l", "r", "t", "b"):
            start, end = raw.get(side), confirmed.get(side)
            if not placed.get(side) or not isinstance(start, (int, float)) \
                    or not isinstance(end, (int, float)):
                continue
            miss = float(end) - float(start)
            if abs(miss) <= MAX_TRACE_MISS_MM:
                by_kind.setdefault(record.get("kind"), []).append(miss)

    bias, counts = {}, {}
    for kind, misses in by_kind.items():
        counts[kind] = len(misses)
        if len(misses) >= MIN_TUNING_SAMPLES:
            value = max(-MAX_TRACE_BIAS_MM, min(MAX_TRACE_BIAS_MM, statistics.median(misses)))
            bias[kind] = round(value, 3)
    return bias, counts


def _compute_tuning() -> dict:
    """Median confirmed border width per card `kind`, from real corrections only.

    A side only counts here if it started as a flat kind-level guess --
    placedByTrace false -- so a good trace's own accuracy never gets mixed
    into the number meant to replace a guess where there was no trace at all.
    It also has to have been placed by hand (placedByUser): confirming a card
    whose side guides were never touched leaves them on the guess, and
    counting those would "learn" the guess from itself. Records from before
    placedByUser existed don't carry it and are taken as they are.
    """
    records = _current_records(_read_calibration())
    by_kind: dict[str, list[float]] = {}
    for record in records:
        kind = record.get("kind")
        placed = record.get("placedByTrace") or {}
        by_user = record.get("placedByUser")
        confirmed = record.get("confirmedInsetMm") or {}
        for side in ("l", "r", "t", "b"):
            if placed.get(side) or (by_user is not None and not by_user.get(side)):
                continue
            value = confirmed.get(side)
            if isinstance(value, (int, float)) and 0.3 <= value <= 8.0:
                by_kind.setdefault(kind, []).append(float(value))

    inset, counts = {}, {}
    for kind, values in by_kind.items():
        counts[kind] = len(values)
        if len(values) >= MIN_TUNING_SAMPLES:
            inset[kind] = round(statistics.median(values), 2)
    bias, bias_counts = _compute_trace_bias(records)
    return {
        "insetMmByKind": inset,
        "counts": counts,
        "traceBiasMmByKind": bias,
        "traceCounts": bias_counts,
        "fallback": FALLBACK_INSET_MM,
        "totalRecords": len(records),
        "minSamples": MIN_TUNING_SAMPLES,
    }


@app.get("/api/tuning")
def tuning():
    return jsonify(_compute_tuning())


if __name__ == "__main__":
    url = f"http://127.0.0.1:{PORT}/"
    print(f"Centering bench reading scans from {SCANS}")
    print(f"Open {url}")
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    app.run(host="127.0.0.1", port=PORT, debug=False, threaded=True)
