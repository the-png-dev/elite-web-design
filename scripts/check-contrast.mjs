#!/usr/bin/env node
/**
 * Vérifie que les paires texte/fond respectent WCAG AA (4.5:1).
 * Aucune dépendance.
 *
 * Sans --file : vérifie `assets/design-tokens.css` (thèmes light/dark) et,
 * s'il existe, `assets/poster-tokens.css` (encres plates + paires déclarées).
 * Un fichier peut déclarer ses propres paires dans un commentaire :
 *
 *   /* @contrast-pairs
 *   --ink / --rose
 *   --paper / --marine
 *   *\/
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

const defaultFiles = [
  path.resolve(here, "../assets/design-tokens.css"),
  path.resolve(here, "../assets/poster-tokens.css"),
].filter((file) => fs.existsSync(file));

const files = fileArg >= 0
  ? [path.resolve(args[fileArg + 1])]
  : defaultFiles;

/* -------------------------------------------------------------------------- */
/* Parsing                                                                    */
/* -------------------------------------------------------------------------- */

/** Extrait le contenu d'un bloc `selector { ... }` par scan de braces. */
function blockAfter(css, selector, from = 0) {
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

function allVars(css) {
  const vars = {};
  for (const match of css.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

function declaredPairs(raw) {
  for (const match of raw.matchAll(/\/\*([\s\S]*?)\*\//g)) {
    const body = match[1].trim();
    if (!body.startsWith("@contrast-pairs")) continue;
    return body
      .replace(/^@contrast-pairs\s*/, "")
      .split("\n")
      .map((line) => line.replace(/^\s*\*?\s*/, "").trim())
      .filter(Boolean)
      .map((line) => {
        const pair = line.match(/^(.+?)\s*\/\s*(.+)$/);
        return pair ? [pair[1].trim(), pair[2].trim()] : null;
      })
      .filter(Boolean);
  }
  return [];
}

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

const srgbToLinear = (c) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;

function parseOklch(value) {
  const m = value.match(
    /oklch\(\s*([\d.]+%?)\s+([\d.]+%?)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)/i
  );
  if (!m) return null;
  const num = (raw) => (raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw));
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

function parseHex(value) {
  const m = value.match(/^#([\da-f]{3,8})$/i);
  if (!m) return null;
  let hex = m[1];
  if (hex.length === 3 || hex.length === 4) {
    hex = hex.split("").map((c) => c + c).join("");
  }
  if (hex.length !== 6 && hex.length !== 8) return null;
  const channel = (i) => srgbToLinear(parseInt(hex.slice(i, i + 2), 16) / 255);
  return {
    rgb: [channel(0), channel(2), channel(4)],
    alpha: hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1,
  };
}

function parseRgb(value) {
  const m = value.match(
    /rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/i
  );
  if (!m) return null;
  const num = (raw) => (raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw));
  return {
    rgb: [num(m[1]), num(m[2]), num(m[3])].map(srgbToLinear),
    alpha: m[4] ? num(m[4]) : 1,
  };
}

function parseColor(value) {
  const oklch = parseOklch(value);
  if (oklch) {
    return { rgb: oklchToLinearRgb(oklch), alpha: oklch.A };
  }
  return parseHex(value) || parseRgb(value);
}

const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function composite(color, background) {
  if (color.alpha >= 1) return color.rgb;
  const a = Math.max(0, Math.min(1, color.alpha));
  return color.rgb.map((c, i) => c * a + background.rgb[i] * (1 - a));
}

function contrast(fg, bg) {
  const a = luminance(composite(fg, bg));
  const b = luminance(bg.rgb);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

function resolveColor(name, vars) {
  const raw = vars[name] ?? name;
  const value = resolveVars(raw, vars);
  const color = parseColor(value);
  if (!color) {
    throw new Error(`Couleur non reconnue : ${name} = ${value} (oklch, hex ou rgb attendu)`);
  }
  return color;
}

/* -------------------------------------------------------------------------- */
/* Audit d'un fichier                                                         */
/* -------------------------------------------------------------------------- */

function auditFile(cssPath) {
  const raw = fs.readFileSync(cssPath, "utf8");
  const css = raw.replace(/\/\*[\s\S]*?\*\//g, "");
  const vars = allVars(css);
  const results = [];
  const errors = [];

  const pairs = declaredPairs(raw);
  if (pairs.length) {
    for (const [fgName, bgName] of pairs) {
      try {
        const ratio = contrast(resolveColor(fgName, vars), resolveColor(bgName, vars));
        results.push({ theme: "fields", pair: `${fgName} / ${bgName}`, ratio, min: 4.5 });
      } catch (error) {
        errors.push(`${fgName} / ${bgName} — ${error.message}`);
      }
    }
    return { file: cssPath, results, errors };
  }

  /* Mode historique : design-tokens light/dark. */
  const light = { ...vars, ...parseVars(blockAfter(css, ":root {")) };
  const darkBlock = blockAfter(css, ':root[data-theme="dark"]');
  const darkMedia = blockAfter(
    css,
    ":root:not([data-theme])",
    css.indexOf("@media (prefers-color-scheme: dark)")
  );
  const dark = { ...light, ...parseVars(darkMedia), ...parseVars(darkBlock) };

  const token = (varsSet, name) => {
    const rawValue = varsSet[name];
    if (!rawValue) throw new Error(`Token manquant : ${name}`);
    const value = resolveVars(rawValue, varsSet);
    const color = parseColor(value);
    if (!color) throw new Error(`Token non reconnu : ${name} = ${rawValue}`);
    return color;
  };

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

  for (const [themeName, varsSet] of [["light", light], ["dark", dark]]) {
    for (const fgName of TEXT) {
      for (const bgName of SURFACES) {
        try {
          const ratio = contrast(token(varsSet, fgName), token(varsSet, bgName));
          results.push({ theme: themeName, pair: `${fgName} / ${bgName}`, ratio, min: 4.5 });
        } catch (error) {
          errors.push(`${themeName} — ${fgName} / ${bgName} — ${error.message}`);
        }
      }
    }
    try {
      const ratio = contrast(token(varsSet, "--accent-ink"), token(varsSet, "--accent-base"));
      results.push({ theme: themeName, pair: "--accent-ink / --accent-base", ratio, min: 4.5 });
    } catch (error) {
      errors.push(`${themeName} — --accent-ink / --accent-base — ${error.message}`);
    }
  }

  return { file: cssPath, results, errors };
}

/* -------------------------------------------------------------------------- */
/* Sortie                                                                     */
/* -------------------------------------------------------------------------- */

const audited = files.map(auditFile);
const failures = audited.flatMap((entry) =>
  entry.results.filter((r) => r.ratio < r.min)
);
const errorCount = audited.reduce((sum, entry) => sum + entry.errors.length, 0);

if (jsonOut) {
  console.log(JSON.stringify({ files: audited, failures, errors: audited.flatMap((e) => e.errors) }, null, 2));
} else {
  for (const entry of audited) {
    console.log(`Contraste WCAG AA — ${path.relative(process.cwd(), entry.file)}`);
    const themes = [...new Set(entry.results.map((r) => r.theme))];
    for (const theme of themes) {
      if (theme !== "fields") console.log(`[${theme}]`);
      for (const r of entry.results.filter((x) => x.theme === theme)) {
        const mark = r.ratio >= r.min ? "✅" : "❌";
        console.log(`  ${mark} ${r.ratio.toFixed(2).padStart(5)}  ${r.pair}`);
      }
      if (theme !== "fields") console.log("");
    }
    for (const error of entry.errors) console.error(`  ⚠️  ${error}`);
    if (!entry.results.length && !entry.errors.length) {
      console.log("  (aucune paire trouvée — déclare un bloc @contrast-pairs)");
    }
    console.log("");
  }
  if (failures.length) {
    console.error(`${failures.length} paire(s) sous 4.5:1.`);
  } else if (errorCount) {
    console.error(`${errorCount} paire(s) n'ont pas pu être évaluées.`);
  } else {
    console.log("Toutes les paires texte/fond passent AA (4.5:1).");
  }
}

process.exit(failures.length || errorCount ? 1 : 0);
