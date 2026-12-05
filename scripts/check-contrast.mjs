#!/usr/bin/env node
/**
 * Vérifie que les paires texte/fond des tokens respectent WCAG AA (4.5:1).
 * Aucune dépendance. Lit assets/design-tokens.css par défaut.
 *
 * Usage :
 *   node scripts/check-contrast.mjs [--file chemin] [--json]
 *
 * Sortie 1 si une paire échoue, 0 sinon. À brancher en CI.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const jsonOut = args.includes("--json");
const fileArg = args.indexOf("--file");
const cssPath = fileArg >= 0
  ? path.resolve(args[fileArg + 1])
  : path.resolve(here, "../assets/design-tokens.css");

const css = fs.readFileSync(cssPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** Extrait le contenu d'un bloc `selector { ... }` par scan de braces. */
function blockAfter(selector, from = 0) {
  const start = css.indexOf(selector, from);
  if (start === -1) return null;
  const open = css.indexOf("{", start);
  if (open === -1) return null;
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  return null;
}

function parseVars(block) {
  const vars = {};
  if (!block) return vars;
  for (const line of block.split("\n")) {
    const m = line.match(/^\s*(--[\w-]+)\s*:\s*([^;]+);/);
    if (m) vars[m[1]] = m[2].trim();
  }
  return vars;
}

const light = parseVars(blockAfter(":root {"));

const darkBlock = blockAfter(':root[data-theme="dark"]');
const darkMedia = blockAfter(":root:not([data-theme])", css.indexOf("@media (prefers-color-scheme: dark)"));
const dark = { ...parseVars(darkMedia), ...parseVars(darkBlock) };

function resolveVars(value, vars, seen = new Set()) {
  let out = value;
  for (let i = 0; i < 12; i++) {
    const m = out.match(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)/);
    if (!m) break;
    const name = m[1];
    if (seen.has(name)) break;
    seen.add(name);
    const replacement = vars[name] ?? m[2] ?? "0";
    out = out.replace(m[0], replacement);
  }
  return out;
}

function parseOklch(value) {
  const m = value.match(
    /oklch\(\s*([\d.]+%?)\s+([\d.]+%?)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)/i
  );
  if (!m) return null;
  const num = (raw) => raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw);
  return { L: num(m[1]), C: num(m[2]), H: parseFloat(m[3]), A: m[4] ? num(m[4]) : 1 };
}

function oklchToLinearRgb({ L, C, H }) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => Math.min(1, Math.max(0, v)));
}

const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function contrast(fg, bg) {
  const a = luminance(oklchToLinearRgb(fg));
  const b = luminance(oklchToLinearRgb(bg));
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

function token(vars, name) {
  const raw = vars[name];
  if (!raw) throw new Error(`Token manquant : ${name}`);
  const color = parseOklch(resolveVars(raw, vars));
  if (!color) throw new Error(`Token non OKLCH : ${name} = ${raw}`);
  return color;
}

const SURFACES = ["--surface-0", "--surface-1", "--surface-2"];
const TEXT = [
  "--ink-primary",
  "--ink-secondary",
  "--ink-muted",
  "--accent-base",
  "--status-success",
  "--status-warning",
  "--status-danger",
];

const results = [];
for (const [themeName, vars] of [["light", light], ["dark", dark]]) {
  for (const fgName of TEXT) {
    for (const bgName of SURFACES) {
      const ratio = contrast(token(vars, fgName), token(vars, bgName));
      results.push({
        theme: themeName,
        pair: `${fgName} / ${bgName}`,
        ratio,
        min: 4.5,
      });
    }
  }
  const ratio = contrast(token(vars, "--accent-ink"), token(vars, "--accent-base"));
  results.push({
    theme: themeName,
    pair: "--accent-ink / --accent-base",
    ratio,
    min: 4.5,
  });
}

const failures = results.filter((r) => r.ratio < r.min);

if (jsonOut) {
  console.log(JSON.stringify({ file: cssPath, failures, results }, null, 2));
} else {
  console.log(`Contraste WCAG AA — ${path.relative(process.cwd(), cssPath)}\n`);
  for (const theme of ["light", "dark"]) {
    console.log(`[${theme}]`);
    for (const r of results.filter((x) => x.theme === theme)) {
      const mark = r.ratio >= r.min ? "✅" : "❌";
      console.log(`  ${mark} ${r.ratio.toFixed(2).padStart(5)}  ${r.pair}`);
    }
    console.log("");
  }
  if (failures.length) {
    console.error(`${failures.length} paire(s) sous 4.5:1.`);
  } else {
    console.log("Toutes les paires texte/fond passent AA (4.5:1).");
  }
}

process.exit(failures.length ? 1 : 0);
