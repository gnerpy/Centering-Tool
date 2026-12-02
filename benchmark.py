"""Compare this tool's centering against cards with a known professional grade.

    .venv\\Scripts\\python.exe benchmark.py

Reads benchmarks/graded.json. For every scan listed there it reports two
readings of the same card next to the grader's numbers:

  auto    what the tool finds on its own -- the strict frame trace where it
          found one, else the rough per-side frame guess the UI starts the
          guides from. "-" when neither found all four sides of an axis.
  saved   the guides last saved for that scan in the app (results/sheets),
          i.e. after a person checked and moved them. "-" if never saved.

Deltas are in percentage points on the first-named side (left, top), so
+1.0 means the tool put one point more of the border on that side than the
grader did. Back centering is listed in graded.json but only checked once a
back scan is added there.
"""

from __future__ import annotations

import glob
import json
import os
import sys

import detect

HERE = os.path.dirname(os.path.abspath(__file__))


def split(a, b):
    if a is None or b is None or a + b <= 0:
        return None
    return round(100 * a / (a + b), 1)


def ratios_from_widths(l, r, t, b):
    return split(l, r), split(t, b)


def auto_reading(card: dict):
    """Left and top share from the trace, falling back to the frame guess."""
    ppmm, cut = card["pxPerMm"], card["cut"]
    frame = card.get("frame") or {}
    guess = card.get("frameGuess") or {}
    pos = {s: frame.get(s) if frame.get(s) is not None else guess.get(s) for s in detect.SIDES}

    def width(side):
        if pos[side] is None or cut.get(side) is None:
            return None
        return abs(pos[side] - cut[side]) / ppmm

    source = "trace" if frame and all(frame.get(s) is not None for s in detect.SIDES) else "guess"
    return ratios_from_widths(width("left"), width("right"), width("top"), width("bottom")), source


def saved_reading(scan_file: str, index: int):
    """The person's own guides for this card, from whatever the app last saved."""
    stem = os.path.splitext(os.path.basename(scan_file))[0]
    best = None
    for path in glob.glob(os.path.join(HERE, "results", "sheets", f"*__{stem}*.json")):
        with open(path, encoding="utf-8") as fh:
            state = json.load(fh)
        for c in state.get("cards", []):
            g = c.get("g") or {}
            placed = g.get("placed") or {}
            if c.get("index") != index or not all(placed.get(k) for k in "lrtb"):
                continue
            rank = (bool(c.get("confirmed")), state.get("updated", ""))
            if best is None or rank > best[0]:
                pm = c["pxPerMm"]
                widths = ((g["il"] - g["ol"]) / pm, (g["or"] - g["ir"]) / pm,
                          (g["it"] - g["ot"]) / pm, (g["ob"] - g["ib"]) / pm)
                best = (rank, ratios_from_widths(*widths), os.path.basename(path))
    return (best[1], best[2], best[0][0]) if best else ((None, None), None, False)


def fmt(v):
    return "   -  " if v is None else f"{v:5.1f} "


def delta(v, truth):
    return "      " if v is None else f"{v - truth:+5.1f} "


def main() -> int:
    with open(os.path.join(HERE, "benchmarks", "graded.json"), encoding="utf-8") as fh:
        spec = json.load(fh)
    errors = {"auto": [], "saved": []}
    sheets: dict[str, dict] = {}
    for entry in spec["cards"]:
        print(f"\n{entry['name']} {entry['number']} -- {entry['grader']} {entry['grade']}")
        for scan in entry["scans"]:
            if scan["side"] not in entry:
                continue
            truth = entry[scan["side"]]
            t_l, t_t = truth["lr"][0], truth["tb"][0]
            path = os.path.join(HERE, scan["file"])
            if not os.path.exists(path):
                print(f"  {scan['file']}: missing, skipped")
                continue
            if path not in sheets:
                sheets[path] = detect.analyse_sheet(path)
            card = sheets[path]["cards"][scan["card"]]
            (a_l, a_t), source = auto_reading(card)
            (s_l, s_t), saved_from, confirmed = saved_reading(scan["file"], scan["card"])
            print(f"  {scan['file']} card {scan['card']} ({scan['side']})")
            print(f"    {'':14s} left%   d     top%    d")
            print(f"    {entry['grader']:14s}{t_l:5.1f}         {t_t:5.1f}")
            print(f"    {'auto ('+source+')':14s}{fmt(a_l)}{delta(a_l, t_l)}  {fmt(a_t)}{delta(a_t, t_t)}")
            label = "saved" + (" (conf.)" if confirmed else "") if saved_from else "saved"
            print(f"    {label:14s}{fmt(s_l)}{delta(s_l, t_l)}  {fmt(s_t)}{delta(s_t, t_t)}")
            for kind, vals in (("auto", (a_l, a_t)), ("saved", (s_l, s_t))):
                for v, tv in zip(vals, (t_l, t_t)):
                    if v is not None:
                        errors[kind].append(abs(v - tv))
    print()
    for kind, errs in errors.items():
        if errs:
            print(f"{kind:5s}: mean |delta| {sum(errs) / len(errs):.2f} pts, "
                  f"worst {max(errs):.2f} pts over {len(errs)} axis readings")
        else:
            print(f"{kind:5s}: no readings")
    return 0


if __name__ == "__main__":
    sys.exit(main())
