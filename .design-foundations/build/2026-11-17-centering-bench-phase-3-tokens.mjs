#!/usr/bin/env node
// Phase 3 token build + verification for the Centering Bench DNA ("Vanity Compact").
//
// Every colour below is a palette.mjs ramp step: this script loads palette.mjs's own
// source and calls its ramp(), hex(), contrast() and srgbToOklch() unchanged, so the
// values and the WCAG maths are palette.mjs's, not re-implemented. It then
//   1. assembles the light + dark token sets by role (a composition of six palette.mjs runs),
//   2. checks every text/background pair (4.5:1 body, 3:1 large) and non-text pair (3:1),
//   3. checks the guides two ways: analytically (the worst-case ground luminance for a two-ink line,
//      so no colour on ANY border can fail) and against EVERY ~0.25 mm block of the three card
//      borders sampled from the user's scans (2026-11-17-centering-bench-phase-3-border-blocks.json,
//      written by ...-border-blocks.py),
//   4. checks every token against the banned red band (OKLCH hue 15-40 AND chroma > 0.12).
// Exits 2 if anything fails (same convention as palette.mjs).
//
// Usage: node 2026-11-17-centering-bench-phase-3-tokens.mjs [--css] [--json]

import { readFileSync } from "node:fs";

const PALETTE = "C:/Users/gavin/.claude/plugins/cache/rtd/design-for-ai/4.2.0/scripts/palette.mjs";
const src = readFileSync(PALETTE, "utf8") + "\nexport { ramp, hex, contrast, srgbToOklch, parseHex };\n";
const P = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));

// ---- the six palette.mjs runs (same as `node palette.mjs --seed S --chroma C`) ----
const RUNS = {
  plum: { seed: 336, chroma: "muted" },       // dealt hue (Vanity Compact hand) - plum ink, plum grounds
  mist: { seed: 336, chroma: "muted", neutral: true }, // that run's neutral ramp - secondary text
  berry: { seed: 354, chroma: "balanced" },   // pinned berry family (340-5) - accent, miss, error, guide outline
  berryMuted: { seed: 354, chroma: "muted" }, // berry solid step (dusty, not hot pink)
  blush: { seed: 12, chroma: "muted" },       // blush grounds + borders
  rose: { seed: 30, chroma: "muted" },        // reserved rose gold
  cream: { seed: 75, chroma: "muted" },       // cream surfaces + muted functional ramps
};
const step = (run, mode, n) => {
  const r = RUNS[run];
  return P.hex(P.ramp(r.seed, r.chroma, mode, !!r.neutral).steps[n - 1].rgb);
};
const onSolid = (run, mode) => { const r = RUNS[run]; return P.hex(P.ramp(r.seed, r.chroma, mode).onSolid.rgb); };
const fn = (h, mode, n) => P.hex(P.ramp(h, "muted", mode).steps[n - 1].rgb); // palette.mjs FUNCTIONAL hues, muted

// ---- global tokens (name -> {hex, src}) ----
// CONSTANTS hold the same value in both modes (the metal, the guide inks, the cream and blush
// grounds of the light shell). Per-mode ramps follow palette.mjs's own convention: one name,
// a light value in :root and a dark value in [data-theme="dark"].
const R = (run, n, m) => ({ hex: step(run, m, n), src: `${RUNS[run].seed} ${RUNS[run].chroma}${RUNS[run].neutral ? " neutral" : ""} ${m} step ${n}` });
const CONSTANTS = {
  "--cream-1": R("cream", 1, "light"), "--cream-2": R("cream", 2, "light"), "--cream-12": R("cream", 12, "dark"),
  "--blush-2": R("blush", 2, "light"), "--blush-3": R("blush", 3, "light"), "--blush-4": R("blush", 4, "light"),
  "--blush-6": R("blush", 6, "light"), "--blush-10": R("blush", 10, "light"),
  "--rose-gold-6": R("rose", 6, "light"), "--rose-gold-7": R("rose", 7, "light"), "--rose-gold-8": R("rose", 8, "light"),
  "--rose-gold-ink": R("plum", 12, "light"),
  "--berry-12": R("berry", 12, "light"),
  "--berry-ink": R("berry", 3, "dark"),     // guide outline (both modes): deepest berry that keeps a berry hue
};
function perMode(mode) {
  const t = {};
  const put = (name, v) => (t[name] = v);
  if (mode === "light") put("--plum-12", R("plum", 12, "light"));
  else for (const n of [2, 3, 4, 5, 6, 9]) put(`--plum-${n}`, R("plum", n, "dark"));
  put("--mist-11", R("mist", 11, mode));
  put("--berry-3", R("berry", 3, mode));
  put("--berry-9", R("berryMuted", 9, mode));
  put("--berry-10", R("berryMuted", 10, mode));
  put("--berry-11", R("berry", 11, mode));
  put("--berry-on-solid", { hex: onSolid("berryMuted", mode), src: `354 muted ${mode} on-solid` });
  for (const [name, h] of [["success", 145], ["warning", 85], ["info", 240]])
    for (const n of [3, 9, 11]) put(`--${name}-${n}`, { hex: fn(h, mode, n), src: `palette.mjs FUNCTIONAL ${name} (hue ${h}) muted ${mode} step ${n}` });
  return t;
}

// ---- semantic aliases (name -> global) ----
const ALIASES = {
  light: {
    "--background": "--blush-3", "--surface": "--cream-1", "--surface-raised": "--cream-1",
    "--surface-hover": "--blush-2", "--stage": "--cream-2",
    "--border-subtle": "--blush-4", "--border": "--blush-6", "--border-strong": "--blush-10",
    "--text": "--plum-12", "--text-secondary": "--mist-11",
    "--accent-bg-subtle": "--blush-4", "--accent-solid": "--berry-11", "--accent-solid-hover": "--berry-12",
    "--accent-on-solid": "--cream-1", "--accent-text": "--berry-11",
    "--error-3": "--berry-3", "--error-9": "--berry-9", "--error-11": "--berry-11",
    "--verdict-miss": "--berry-11", "--verdict-10-fill": "--rose-gold-8", "--verdict-10-sheen": "--rose-gold-6",
    "--verdict-10-text": "--rose-gold-ink",
    "--guide-core": "--cream-1", "--guide-outline": "--berry-ink", "--guide-active": "--rose-gold-6",
  },
  dark: {
    "--background": "--plum-3", "--surface": "--plum-4", "--surface-raised": "--plum-5",
    "--surface-hover": "--plum-5", "--stage": "--plum-2",
    "--border-subtle": "--plum-5", "--border": "--plum-6", "--border-strong": "--plum-9",
    "--text": "--cream-12", "--text-secondary": "--mist-11",
    "--accent-bg-subtle": "--plum-5", "--accent-solid": "--berry-9", "--accent-solid-hover": "--berry-10",
    "--accent-on-solid": "--berry-on-solid", "--accent-text": "--berry-11",
    "--error-3": "--berry-3", "--error-9": "--berry-9", "--error-11": "--berry-11",
    "--verdict-miss": "--berry-11", "--verdict-10-fill": "--rose-gold-8", "--verdict-10-sheen": "--rose-gold-6",
    "--verdict-10-text": "--rose-gold-ink",
    "--guide-core": "--cream-1", "--guide-outline": "--berry-ink", "--guide-active": "--rose-gold-6",
  },
};

const PM = { light: perMode("light"), dark: perMode("dark") };
const G = { light: { ...CONSTANTS, ...PM.light }, dark: { ...CONSTANTS, ...PM.dark } };
const val = (mode, name) => {
  const a = ALIASES[mode][name];
  const g = G[mode][a ?? name];
  if (!g) throw new Error(`unresolved ${name} (${mode})`);
  return g.hex;
};

// ---- pair checks ----
const rgb = (h) => P.parseHex(h);
const ratio = (a, b) => P.contrast(rgb(a), rgb(b));
const results = [];
const check = (mode, kind, fg, bg, target, fgHex = val(mode, fg), bgHex = val(mode, bg)) => {
  const r = ratio(fgHex, bgHex);
  results.push({ mode, kind, pair: `${fg} on ${bg}`, fg: fgHex, bg: bgHex, ratio: +r.toFixed(2), target, pass: r >= target });
};

for (const mode of ["light", "dark"]) {
  // body text (4.5:1)
  for (const bg of ["--background", "--surface", "--surface-raised", "--surface-hover", "--stage", "--accent-bg-subtle"])
    for (const fg of ["--text", "--text-secondary", "--accent-text"]) check(mode, "text", fg, bg, 4.5);
  check(mode, "text", "--accent-on-solid", "--accent-solid", 4.5);
  check(mode, "text", "--accent-on-solid", "--accent-solid-hover", 4.5);
  check(mode, "text", "--verdict-miss", "--surface", 4.5);
  check(mode, "text", "--verdict-miss", "--stage", 4.5);
  check(mode, "text", "--verdict-10-text", "--verdict-10-fill", 4.5);
  check(mode, "text", "--verdict-10-text", "--verdict-10-sheen", 4.5);
  check(mode, "text", "--verdict-10-text", "--guide-active", 4.5);
  for (const f of ["error", "success", "warning", "info"]) {
    check(mode, "text", `--${f}-11`, `--${f}-3`, 4.5);
    check(mode, "text", `--${f}-11`, "--surface", 4.5);
    check(mode, "text", `--${f}-11`, "--background", 4.5);
  }
  // non-text (3:1): control outlines, solids, the PSA 10 fill against its ground
  for (const bg of ["--surface", "--background"]) {
    check(mode, "non-text", "--border-strong", bg, 3);
    check(mode, "non-text", "--accent-solid", bg, 3);
    check(mode, "non-text", "--error-9", bg, 3);
  }
}

// ---- guides (both modes: the scan is the same; only the stage around it differs) ----
// A guide is a two-ink line: core (lighter) inside an outline (darker). Against a ground of
// luminance Yg it reads when max(core:ground, ground:outline) >= 3 and core:outline >= 3.
// The worst possible ground is where both ratios are equal: Yg* = sqrt((Yc+.05)(Yo+.05)) - .05,
// and there the contrast is sqrt(core:outline). So if core:outline >= 9, NO ground colour of any
// luminance can drop below 3:1 (the analytic floor). The per-block check then confirms it on the
// user's real borders, every ~0.25 mm block, not just summary statistics.
const BLOCKS = JSON.parse(readFileSync(new URL("./2026-11-17-centering-bench-phase-3-border-blocks.json", import.meta.url), "utf8"));
const lum = (h) => { const c = rgb(h).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const greyOf = (Y) => { const v = Y <= 0.0031308 ? 12.92 * Y : 1.055 * Y ** (1 / 2.4) - 0.055; const n = Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0"); return "#" + n + n + n; };
const guide = [], floors = [], blockStats = [];
for (const mode of ["light", "dark"]) {
  const core = val(mode, "--guide-core"), outline = val(mode, "--guide-outline"), active = val(mode, "--guide-active");
  for (const [label, line] of [["idle (white core)", core], ["active (rose gold core)", active]]) {
    const inner = ratio(line, outline);
    const Yx = Math.sqrt((lum(line) + 0.05) * (lum(outline) + 0.05)) - 0.05;
    const floor = (lum(line) + 0.05) / (Yx + 0.05);
    floors.push({ mode, guide: label, core: line, outline, core_vs_outline: +inner.toFixed(2), crossover: greyOf(Yx), crossoverY: +Yx.toFixed(4), floor: +floor.toFixed(3), pass: floor >= 3 && inner >= 3 });
    const grounds = [];
    for (const [name, s] of Object.entries(BLOCKS)) for (const k of ["median", "p5", "p95", "darkest", "lightest"]) grounds.push([`${name} ${k}`, s[k]]);
    grounds.push([`stage (${mode})`, val(mode, "--stage")]);
    for (const [gname, ghex] of grounds) {
      const cLine = ratio(line, ghex), cOut = ratio(outline, ghex);
      guide.push({ mode, guide: label, ground: gname, groundHex: ghex, core_vs_ground: +cLine.toFixed(2), outline_vs_ground: +cOut.toFixed(2), core_vs_outline: +inner.toFixed(2), pass: Math.max(cLine, cOut) >= 3 && inner >= 3 });
    }
    for (const [name, s] of Object.entries(BLOCKS)) {
      let min = Infinity, at = null, below = 0;
      for (const b of s.blocks) { const best = Math.max(ratio(line, b), ratio(outline, b)); if (best < 3) below++; if (best < min) { min = best; at = b; } }
      blockStats.push({ mode, guide: label, border: name, blocks: s.blocks.length, below3: below, minBest: +min.toFixed(2), minAt: at, pass: below === 0 && inner >= 3 });
    }
  }
}

// ---- banned red band: OKLCH hue 15-40 AND chroma > 0.12 ----
const band = [];
for (const [mode, set] of [["both", CONSTANTS], ["light", PM.light], ["dark", PM.dark]]) for (const [name, g] of Object.entries(set)) {
  const o = P.srgbToOklch(...rgb(g.hex));
  const inBand = o.H >= 15 && o.H <= 40 && o.C > 0.12;
  band.push({ mode, name, hex: g.hex, L: +o.L.toFixed(3), C: +o.C.toFixed(3), H: +o.H.toFixed(1), banned: inBand });
}

const fails = [...results.filter((r) => !r.pass), ...guide.filter((g) => !g.pass), ...floors.filter((f) => !f.pass), ...blockStats.filter((b) => !b.pass), ...band.filter((b) => b.banned)];
const args = process.argv.slice(2);
if (args.includes("--json")) console.log(JSON.stringify({ globals: G, aliases: ALIASES, results, guide, floors, blockStats, band }, null, 2));
else if (args.includes("--css")) {
  for (const mode of ["light", "dark"]) {
    console.log(mode === "light" ? ":root {" : ':root[data-theme="dark"] {');
    const own = mode === "light" ? { ...CONSTANTS, ...PM.light } : PM.dark;
    for (const [k, g] of Object.entries(own)) console.log(`  ${k}: ${g.hex}; /* ${g.src} */`);
    for (const [k, v] of Object.entries(ALIASES[mode])) console.log(`  ${k}: var(${v});`);
    console.log("}\n");
  }
} else {
  for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  [${r.mode}] ${r.kind.padEnd(8)} ${r.pair}: ${r.ratio}:1 (target ${r.target}:1)`);
  for (const g of guide) console.log(`${g.pass ? "PASS" : "FAIL"}  [${g.mode}] guide ${g.guide} on ${g.ground} ${g.groundHex}: core ${g.core_vs_ground}:1, outline ${g.outline_vs_ground}:1, core/outline ${g.core_vs_outline}:1 (need max >= 3 and core/outline >= 3)`);
  for (const f of floors) console.log(`${f.pass ? "PASS" : "FAIL"}  [${f.mode}] guide ${f.guide} analytic floor: core/outline ${f.core_vs_outline}:1 -> worst ground ${f.crossover} (Y ${f.crossoverY}) still ${f.floor}:1 (need >= 3)`);
  for (const b of blockStats) console.log(`${b.pass ? "PASS" : "FAIL"}  [${b.mode}] guide ${b.guide} on every ${b.border} block: ${b.blocks} blocks, ${b.below3} below 3:1, weakest ${b.minBest}:1 at ${b.minAt}`);
  const worst = band.reduce((a, b) => (b.H >= 15 && b.H <= 40 && b.C > a.C ? b : a), { C: 0 });
  console.log(`Red band: ${band.filter((b) => b.banned).length} token(s) in hue 15-40 with C > 0.12 (of ${band.length} checked). Highest chroma inside hue 15-40: ${worst.name ?? "none"} ${worst.hex ?? ""} C ${worst.C}.`);
  for (const b of band.filter((b) => b.name.startsWith("--warning"))) console.log(`  warning check [${b.mode}] ${b.name} ${b.hex}: H ${b.H} C ${b.C} ${b.banned ? "BANNED" : "ok"}`);
  console.log(`\n${fails.length ? fails.length + " FAILURE(S)" : "ALL PASS"} - ${results.length} text/non-text pairs, ${guide.length} guide rows, ${floors.length} analytic floors, ${blockStats.reduce((a, b) => a + b.blocks, 0)} block checks, ${band.length} band checks.`);
}
process.exit(fails.length ? 2 : 0);
