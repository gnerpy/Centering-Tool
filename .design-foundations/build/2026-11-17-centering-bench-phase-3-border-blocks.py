"""Phase 3 card-border sampler (read-only on the user's scans).

Block-averages each named border region in ~0.25 mm blocks (12 px at 1200 dpi, 6 px at 600 dpi),
so halftone dots blend as the eye sees them, and writes EVERY block's colour to
2026-11-17-centering-bench-phase-3-border-blocks.json. The verification script
(2026-11-17-centering-bench-phase-3-tokens.mjs) checks the guides against every block, not only
summary statistics. Median / p5 / p95 (by luminance) are kept for the DESIGN.md table.

Run with the project venv:
  .venv\\Scripts\\python.exe .design-foundations\\build\\2026-11-17-centering-bench-phase-3-border-blocks.py
"""
import json
import os

import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))

SAMPLES = {
    "yellow": {
        "card": "Kyogre (yellow border), top border",
        "file": "samples/sheet-4-cards.jpg",
        "box_px": [800, 4420, 3400, 4516],
        "block_px": 12,
    },
    "silver": {
        "card": "Jolteon, Prismatic Evolutions (silver border with its printed light-to-dark sheen), left border",
        "file": "C:/Users/gavin/Pictures/Cards/img20260913_17245949.png",
        "box_px": [330, 4700, 402, 8550],
        "block_px": 12,
    },
    "dark": {
        "card": "Mega Rayquaza ex (dark border), left border",
        "file": "uploads/img20261113_17453839.png",
        "box_px": [503, 4250, 527, 5650],
        "block_px": 6,
    },
}


def luminance(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]


def hx(v):
    return "#%02x%02x%02x" % tuple(int(round(x)) for x in v)


out = {}
for name, s in SAMPLES.items():
    path = s["file"] if os.path.isabs(s["file"]) else os.path.join(ROOT, s["file"])
    a = np.asarray(Image.open(path).convert("RGB").crop(tuple(s["box_px"])), dtype=float)
    b = s["block_px"]
    h, w = (a.shape[0] // b) * b, (a.shape[1] // b) * b
    blocks = a[:h, :w].reshape(h // b, b, w // b, b, 3).mean(axis=(1, 3)).reshape(-1, 3)
    order = np.argsort(luminance(blocks))
    pick = lambda q: blocks[order[int(q * (len(order) - 1))]]
    out[name] = {
        **s,
        "block_mm": round(b / (1200 if b == 12 else 600) * 25.4, 3),
        "median": hx(np.median(blocks, axis=0)),
        "p5": hx(pick(0.05)),
        "p95": hx(pick(0.95)),
        "darkest": hx(pick(0.0)),
        "lightest": hx(pick(1.0)),
        "blocks": [hx(v) for v in blocks],
    }
    print(f"{name}: {len(blocks)} blocks, median {out[name]['median']}, p5 {out[name]['p5']}, p95 {out[name]['p95']}, "
          f"range {out[name]['darkest']}..{out[name]['lightest']}")

with open(os.path.join(HERE, "2026-11-17-centering-bench-phase-3-border-blocks.json"), "w") as f:
    json.dump(out, f)
