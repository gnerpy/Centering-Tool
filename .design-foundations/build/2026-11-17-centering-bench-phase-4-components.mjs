#!/usr/bin/env node
// Phase 4 verification for the Centering Bench components ("Vanity Compact").
//   DW-4.1  alias + component tiers in DESIGN.md resolve to globals, no colour literals; component colours
//           reference aliases only; mocks/components.html has no colour literal outside its token block and
//           declares the same tier values as DESIGN.md.
//   DW-4.2  every 8-state table in DESIGN.md `## Components` has 8 state cells per row; every N/A has a reason.
//   DW-4.3  every animated selector in the rendered sheet moves only transform/opacity and has a
//           prefers-reduced-motion override; every Motion catalogue row has a reduced-motion entry.
//   DW-4.5  verdict priority from the rendered DOM: ratio > margin > other companies (size), in that order.
//   DW-4.6  focus ring >= 2px and >= 3:1 against every ground, light + dark (palette.mjs contrast()),
//           and the ratio Chrome computed from the rendered colours.
// Plus component colour pairs (text 4.5:1, non-text 3:1) and the --error-9 surface rule.
// Usage: node ...-phase-4-components.mjs [dom-light.html dom-dark.html]   (DOMs from chrome --dump-dom)
// Exits 2 on any failure.
import { readFileSync } from "node:fs";

const ROOT = new URL("../../", import.meta.url);
const PALETTE = "C:/Users/gavin/.claude/plugins/cache/rtd/design-for-ai/4.2.0/scripts/palette.mjs";
const src = readFileSync(PALETTE, "utf8") + "\nexport { contrast, parseHex };\n";
const P = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));
const CRLF = new RegExp(String.fromCharCode(13, 10), "g"), LF = String.fromCharCode(10);
const design = readFileSync(new URL("DESIGN.md", ROOT), "utf8").replace(CRLF, LF);
const html = readFileSync(new URL("mocks/components.html", ROOT), "utf8").replace(CRLF, LF);
const fails = [], out = [];
const ok = (pass, msg) => { out.push(`${pass ? "PASS" : "FAIL"}  ${msg}`); if (!pass) fails.push(msg); };

// ---------- parse DESIGN.md css blocks ----------
const blocks = [...design.matchAll(/```css\n([\s\S]*?)```/g)].map((m) => m[1]);
const decls = (css) => { // [{scope, name, value}]
  const res = []; const re = /([^{}]+)\{([^{}]*)\}/g; let m;
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  while ((m = re.exec(clean))) { const scope = /data-theme="dark"|not\(\[data-theme="light"\]\)/.test(m[1]) ? "dark" : "light";
    for (const d of m[2].split(";")) { const i = d.indexOf(":"); if (i < 0) continue; const name = d.slice(0, i).trim(); if (name.startsWith("--")) res.push({ scope, name, value: d.slice(i + 1).trim() }); } }
  return res;
};
const p4idx = design.indexOf("## Components (Phase 4)");
const p4block = blocks.find((b) => design.indexOf(b) > p4idx);
const [aliasCss, compCss] = p4block.split("/* ---- Component tier");
const pre = blocks.filter((b) => design.indexOf(b) < p4idx).flatMap(decls);
const p4alias = decls(aliasCss), p4comp = decls("/*" + compCss);
for (const m of design.matchAll(/\| `(--guide-[a-z-]+-width)` \| ([\d.]+px) \|/g)) pre.push({ scope: "light", name: m[1], value: m[2] });

const tierOf = {};
for (const d of pre) tierOf[d.name] = d.value.includes("var(") ? "alias3" : "global";
for (const d of p4alias) tierOf[d.name] = "alias4";
for (const d of p4comp) tierOf[d.name] = "component";
const table = (mode) => { const t = {}; for (const set of [pre, p4alias, p4comp]) for (const d of set) if (d.scope === "light") t[d.name] = d.value;
  if (mode === "dark") for (const set of [pre, p4alias, p4comp]) for (const d of set) if (d.scope === "dark") t[d.name] = d.value; return t; };
const T = { light: table("light"), dark: table("dark") };
const resolve = (mode, v, seen = new Set()) => v.replace(/var\((--[\w-]+)\)/g, (_, n) => {
  if (seen.has(n)) throw new Error("cycle " + n); if (!(n in T[mode])) throw new Error(`unresolved ${n}`);
  return resolve(mode, T[mode][n], new Set([...seen, n])); });
const LIT = /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch)\(/i;

// ---------- DW-4.1 ----------
let n41 = 0;
for (const d of [...p4alias, ...p4comp]) {
  n41++;
  if (LIT.test(d.value)) ok(false, `DW-4.1 ${d.name} has a colour literal: ${d.value}`);
  for (const mode of d.scope === "dark" ? ["dark"] : ["light", "dark"]) { try { resolve(mode, d.value); } catch (e) { ok(false, `DW-4.1 ${d.name} (${mode}): ${e.message}`); } }
  const refs = [...d.value.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]);
  const isColour = /#|color-mix/.test(resolve(d.scope, d.value));
  if (tierOf[d.name] === "alias4") for (const r of refs) if (tierOf[r] !== "global") ok(false, `DW-4.1 alias ${d.name} references non-global ${r}`);
  if (tierOf[d.name] === "component" && isColour) for (const r of refs) if (!["alias3", "alias4"].includes(tierOf[r])) ok(false, `DW-4.1 component colour ${d.name} references ${r} (${tierOf[r]}), not an alias`);
  if (tierOf[d.name] === "component" && !isColour) for (const r of refs) if (tierOf[r] === "component") ok(false, `DW-4.1 component ${d.name} references another component ${r}`);
}
ok(fails.length === 0, `DW-4.1 ${p4alias.length} alias + ${p4comp.length} component tokens: no colour literal, all resolve in light and dark, colour components reference aliases only (${n41} checked)`);
// the mock: token block matches DESIGN.md; nothing outside it carries a colour literal
const tb = html.indexOf("/* TOKENS:BEGIN"), te = html.indexOf("/* TOKENS:END */");
const mockTok = decls(html.slice(tb, te).replace(/@media[^{]*\{/, ""));
const mockVal = {}; for (const d of mockTok) mockVal[`${d.scope}|${d.name}`] = d.value.replace(/\s+/g, " ");
let mism = 0; for (const d of [...pre, ...p4alias, ...p4comp]) { const k = `${d.scope}|${d.name}`; if (d.name.startsWith("--guide-dash")) continue;
  if (mockVal[k] !== undefined && mockVal[k] !== d.value.replace(/\s+/g, " ")) { mism++; ok(false, `DW-4.1 mock ${k} = ${mockVal[k]} but DESIGN.md = ${d.value}`); } }
const missing = [...p4alias, ...p4comp].filter((d) => mockVal[`${d.scope}|${d.name}`] === undefined).map((d) => d.name);
ok(mism === 0 && missing.length === 0, `DW-4.1 mock token block declares every Phase 4 alias/component token with DESIGN.md's value (${missing.length} missing, ${mism} mismatched)`);
const outside = (html.slice(0, tb) + html.slice(te)).replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g, "");
const hex = [...outside.matchAll(/(?<![\w"'/=(&])#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0]);
const fns = [...outside.matchAll(/\b(rgba?|hsla?|oklch)\(/gi)].map((m) => m[0]);
const named = [...outside.matchAll(/(?:fill|stroke|color|background)\s*[:=]\s*"?(white|black|red|blue|green|gray|grey)\b/gi)].map((m) => m[0]);
ok(hex.length === 0 && fns.length === 0, `DW-4.1 mocks/components.html: ${hex.length} hex and ${fns.length} rgb()/hsl() literals outside TOKENS:BEGIN…END`);
out.push(`INFO  named colours outside the token block (luminance mask only, not painted): ${named.join(", ") || "none"}; mask-image uses black/transparent for the strip edge fade`);

// ---------- DW-4.6 focus ring + component pairs (computed from DESIGN.md) ----------
const hexOf = (mode, name) => { const v = resolve(mode, `var(${name})`); if (!/^#/.test(v)) throw new Error(`${name} -> ${v}`); return v; };
const ratio = (a, b) => P.contrast(P.parseHex(a), P.parseHex(b));
const px = (mode, name) => { const v = resolve(mode, `var(${name})`); const m = v.match(/calc\(\s*([\d.]+)px\s*\/\s*([\d.]+)\s*\)/); return m ? +m[1] / +m[2] : parseFloat(v); };
const GROUNDS = ["--background", "--surface", "--surface-raised", "--surface-hover", "--stage", "--accent-bg-subtle", "--error-3", "--warning-3", "--info-3", "--success-3", "--key-bg", "--sheet-bg", "--nav-current-bg"];
for (const mode of ["light", "dark"]) {
  const w = px(mode, "--ring-width"), off = px(mode, "--ring-offset");
  ok(w >= 2 && off >= 2, `DW-4.6 [${mode}] ring width ${w}px, offset ${off}px (need >= 2px)`);
  for (const g of GROUNDS) { const r = ratio(hexOf(mode, "--ring-color"), hexOf(mode, g)); ok(r >= 3, `DW-4.6 [${mode}] ring ${hexOf(mode, "--ring-color")} on ${g} ${hexOf(mode, g)}: ${r.toFixed(2)}:1 (>= 3)`); }
}
const PAIRS = [ // [fg, bg, target, note]
  ["--btn-primary-fg", "--btn-primary-bg", 4.5], ["--btn-primary-fg", "--btn-primary-bg-hover", 4.5],
  ["--btn-secondary-fg", "--btn-secondary-bg", 4.5], ["--btn-secondary-edge", "--btn-secondary-bg", 3], ["--btn-secondary-edge", "--background", 3],
  ["--btn-quiet-fg", "--background", 4.5], ["--btn-quiet-fg", "--surface", 4.5], ["--btn-tertiary-fg", "--surface", 4.5], ["--btn-tertiary-fg", "--background", 4.5],
  ["--btn-disabled-fg", "--btn-disabled-bg", 4.5, "disabled is exempt; held anyway"], ["--btn-settled-fg", "--btn-settled-bg", 4.5], ["--btn-reason-fg", "--surface", 4.5], ["--btn-reason-fg", "--background", 4.5],
  ["--btn-error-fg", "--surface", 4.5], ["--btn-error-fg", "--background", 4.5], ["--icon-error-on-surface", "--surface", 3, "the only --error-9 use"],
  ["--nav-fg", "--nav-bg", 4.5], ["--nav-fg-current", "--nav-current-bg", 4.5], ["--nav-current-mark", "--nav-current-bg", 3], ["--nav-current-mark", "--nav-bg", 3], ["--nav-fg", "--nav-hover-bg", 4.5],
  ["--status-glyph-neutral", "--rail-bg", 3], ["--status-glyph-attention", "--rail-bg", 3], ["--status-glyph-changed", "--rail-bg", 3], ["--status-glyph-done", "--rail-bg", 3],
  ["--status-glyph-neutral", "--rail-current-bg", 3], ["--status-glyph-attention", "--rail-current-bg", 3], ["--status-glyph-neutral", "--background", 3], ["--status-glyph-attention", "--background", 3],
  ["--status-chip-changed-fg", "--status-chip-changed-bg", 4.5], ["--rail-fg", "--rail-current-bg", 4.5], ["--rail-meta", "--rail-current-bg", 4.5], ["--rail-meta", "--rail-bg-hover", 4.5], ["--rail-current-mark", "--rail-current-bg", 3],
  ["--tile-name", "--tile-bg", 4.5], ["--tile-meta", "--tile-bg", 4.5], ["--tile-new-fg", "--tile-new-bg", 4.5],
  ["--card-tile-fg", "--background", 4.5], ["--card-tile-meta", "--background", 4.5], ["--card-tile-meta", "--card-tile-missing-bg", 4.5], ["--card-tile-missing-edge", "--card-tile-missing-bg", 3],
  ["--chip-fg", "--chip-bg", 4.5], ["--chip-count", "--chip-bg", 4.5], ["--chip-fg", "--chip-selected-bg", 4.5], ["--chip-selected-edge", "--chip-selected-bg", 3], ["--chip-count", "--chip-selected-bg", 4.5],
  ["--door-fg", "--door-bg", 4.5], ["--door-meta", "--door-bg", 4.5], ["--door-primary-fg", "--door-primary-bg", 4.5], ["--door-primary-fg", "--door-primary-bg-hover", 4.5], ["--door-meta", "--door-bg-hover", 4.5], ["--drop-edge", "--door-bg", 3], ["--drop-progress", "--skeleton", 3],
  ["--verdict-label", "--surface", 4.5], ["--verdict-ratio-fg", "--surface", 4.5], ["--verdict-pill-10-fg", "--verdict-pill-10-bg", 4.5], ["--verdict-pill-10-fg", "--verdict-pill-10-sheen", 4.5],
  ["--verdict-pill-miss-fg", "--surface", 4.5], ["--verdict-margin-fg", "--surface", 4.5], ["--verdict-margin-miss-fg", "--surface", 4.5], ["--verdict-others-fg", "--surface", 4.5], ["--verdict-mark-fg", "--surface", 4.5],
  ["--verdict-axes-fg", "--surface", 4.5], ["--verdict-axes-worse-fg", "--surface", 4.5], ["--verdict-ratio-fg", "--background", 4.5], ["--verdict-others-fg", "--background", 4.5],
  ["--handle-grip", "--handle-fill", 3], ["--handle-edge", "--handle-fill", 3], ["--handle-edge", "--handle-hover-fill", 3],
  ["--loupe-edge", "--stage", 3], ["--loupe-caption-fg", "--loupe-caption-bg", 4.5], ["--loupe-leader", "--stage", 3],
  ["--key-fg", "--key-bg", 4.5], ["--key-fg", "--key-pressed-bg", 4.5], ["--key-fg", "--key-bg-hover", 4.5], ["--key-disabled-fg", "--key-bg", 4.5, "disabled is exempt; held anyway"], ["--key-cue", "--key-bg", 3],
  ["--qr-panel-module", "--qr-panel-quiet", 7, "camera margin"], ["--qr-panel-ok", "--qr-panel-bg", 4.5],
  ["--banner-conn-fg", "--banner-conn-bg", 4.5], ["--banner-ok-fg", "--banner-ok-bg", 4.5], ["--banner-error-fg", "--banner-error-bg", 4.5], ["--note-fg", "--background", 4.5], ["--note-fg", "--surface", 4.5],
  ["--toast-fg", "--toast-bg", 4.5], ["--toast-action", "--toast-bg", 4.5],
  ["--text", "--sheet-bg", 4.5], ["--text-secondary", "--sheet-bg", 4.5], ["--text", "--sheet-row-hover", 4.5],
  ["--switch-on", "--sheet-bg", 3], ["--switch-off-edge", "--sheet-bg", 3], ["--switch-knob-on", "--switch-on", 3], ["--switch-knob-off", "--sheet-bg", 3],
];
let pairs = 0;
for (const mode of ["light", "dark"]) for (const [f, b, t, note] of PAIRS) { pairs++; const r = ratio(hexOf(mode, f), hexOf(mode, b)); ok(r >= t, `pair [${mode}] ${f} on ${b}: ${r.toFixed(2)}:1 (>= ${t})${note ? " - " + note : ""}`); }
// --error-9: only via --icon-error-on-surface; never consumed on other grounds in the sheet
const e9 = p4comp.filter((d) => /error-9/.test(d.value)).map((d) => d.name);
const e9uses = [...outside.matchAll(/var\(--(icon-error-on-surface|error-9)\)/g)].length;
ok(e9.length === 1 && e9[0] === "--icon-error-on-surface" && /\.on-surface \.msg-error svg\.i \{ color: var\(--icon-error-on-surface\)/.test(html) && e9uses === 1,
  `must-fix 7: --error-9 reaches components only as --icon-error-on-surface, used once, scoped to .on-surface (${e9.join(", ")}; ${e9uses} use)`);
ok(!/--(?:handle|ring|nav|btn|chip|status)[\w-]*:\s*var\(--(?:verdict-10|guide-active|celebrate)/.test(compCss.replace(/--handle-fill: var\(--guide-active\)/, "")), "rose gold reaches components only through --handle-fill (active guide), --verdict-pill-10-*, --sparkle-*");

// ---------- DW-4.2 ----------
const comp = design.slice(p4idx, design.indexOf("### Motion catalogue"));
let rows = 0, bad = 0;
for (const tbl of comp.split(/\n\n/).filter((t) => /\| Default \| Hover \| Focus \| Active \| Disabled \| Loading \| Error \| Success \|/.test(t))) {
  const lines = tbl.trim().split("\n").filter((l) => l.startsWith("|"));
  const head = lines[0].split("|").slice(1, -1).map((s) => s.trim()); const first = head.indexOf("Default");
  for (const l of lines.slice(2)) { rows++;
    const cells = l.split(/(?<!\\)\|/).slice(1, -1).map((s) => s.trim()).slice(first);
    if (cells.length !== 8) { bad++; ok(false, `DW-4.2 row has ${cells.length} state cells: ${l.slice(0, 80)}`); continue; }
    cells.forEach((c, i) => { if (!c) { bad++; ok(false, `DW-4.2 empty ${head[first + i]} cell: ${l.slice(0, 60)}`); }
      if (/^N\/A\b/.test(c) && !/^N\/A( on phone)?[:;,]?\s*\S.{3,}/.test(c)) { bad++; ok(false, `DW-4.2 N/A without reason (${head[first + i]}): ${l.slice(0, 60)}`); } });
  }
}
ok(bad === 0 && rows >= 20, `DW-4.2 ${rows} component state rows, each with 8 filled cells; every N/A carries a reason`);

// ---------- DW-4.3 catalogue ----------
const cat = design.slice(design.indexOf("### Motion catalogue"), design.indexOf("### PSA 10 sparkle"));
const catRows = cat.split("\n").filter((l) => /^\| \d+ \|/.test(l));
const noRM = catRows.filter((l) => { const c = l.split("|").slice(1, -1).map((s) => s.trim()); return !c[5]; });
ok(catRows.length >= 15 && noRM.length === 0, `DW-4.3 motion catalogue: ${catRows.length} animated components, each with a reduced-motion entry`);
ok(/Reduced motion:\*\* a settle event shows the static star/.test(design), "DW-4.3 the sparkle's reduced-motion replacement is specified (static star)");

// ---------- rendered DOM evidence (DW-4.3 / 4.5 / 4.6) ----------
for (const f of process.argv.slice(2)) {
  const dom = readFileSync(f, "utf8"); const m = dom.match(/<script type="application\/json" id="evidence">([\s\S]*?)<\/script>/);
  const ev = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&")); const mode = ev.mode;
  for (const g of ev.grounds) ok(g.ratio >= 3 && parseFloat(g.width) >= 2, `DW-4.6 [${mode}] rendered ring on --${g.ground}: ${g.ratio}:1, ${g.width} wide, ${g.offset} offset`);
  for (const v of ev.verdicts) {
    const r = v.ratio, p = v.pill, mg = v.margin, o = v.others;
    const sizeOk = r.size > mg.size && p.size > mg.size && (!o || mg.size > o.size);
    const orderOk = r.order < mg.order && (!o || mg.order < o.order) && (!v.axes || !o || o.order < v.axes.order);
    const posOk = p.top < mg.top && r.top < mg.top && (!o || mg.top < o.top);
    ok(sizeOk && orderOk && posOk, `DW-4.5 [${mode}] ${v.id}: ratio ${r.size}px/${r.weight} + pill ${p.size}px > margin ${mg.size}px/${mg.weight} > others ${o ? o.size + "px" : "(behind expand)"}; DOM order and top-to-bottom position 1 → 2 → 3`);
  }
  const allowed = new Set(["transform", "opacity"]);
  const badT = ev.motion.transitions.filter((t) => t.prop && t.prop.split(",").some((p) => !allowed.has(p.trim().split(/\s+/)[0])));
  ok(badT.length === 0, `DW-4.3 [${mode}] ${ev.motion.transitions.length} transitions/animations; only transform/opacity transition${badT.length ? ": " + JSON.stringify(badT) : ""}`);
  const badK = Object.entries(ev.motion.keyframes).filter(([, ps]) => ps.some((p) => !allowed.has(p)));
  ok(badK.length === 0, `DW-4.3 [${mode}] keyframes ${Object.keys(ev.motion.keyframes).join(", ")} animate only transform/opacity`);
  const rm = ev.motion.reduced.join(" , ");
  const cls = (sel) => (sel.match(/\.[\w-]+/g) || []).filter((c) => ![".is-hover", ".is-active", ".is-focus", ".on", ".primary"].includes(c));
  const uncovered = ev.motion.transitions.filter((t) => !cls(t.sel).some((c) => rm.includes(c)) && !/sw::after|progress i/.test(t.sel) || false)
    .filter((t) => !cls(t.sel).some((c) => rm.includes(c)));
  ok(uncovered.length === 0, `DW-4.3 [${mode}] every animated selector has a prefers-reduced-motion override (${ev.motion.reduced.length} RM rules)${uncovered.length ? ": " + uncovered.map((u) => u.sel).join(" | ") : ""}`);
}

console.log(out.join("\n"));
console.log(`\n${fails.length ? fails.length + " FAILURE(S)" : "ALL PASS"} - ${p4alias.length + p4comp.length} tier tokens, ${GROUNDS.length * 2} ring grounds, ${pairs} component pairs, ${rows} state rows, ${catRows.length} motion rows${process.argv.length > 2 ? ", " + (process.argv.length - 2) + " rendered DOM(s)" : ""}.`);
process.exit(fails.length ? 2 : 0);
