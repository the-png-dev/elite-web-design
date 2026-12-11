#!/usr/bin/env node
/**
 * Valide la structure du skill : frontmatter, fichiers requis, liens relatifs.
 * Aucune dépendance. Sortie 1 si un contrôle échoue.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const checks = [];

function ok(label, condition, detail = "") {
  checks.push({ label, ok: Boolean(condition), detail });
  if (!condition) errors.push(`${label}${detail ? ` — ${detail}` : ""}`);
}

const skillPath = path.join(root, "SKILL.md");
const skill = fs.readFileSync(skillPath, "utf8");
const frontmatter = skill.match(/^---\n([\s\S]*?)\n---/);
ok("frontmatter présent", Boolean(frontmatter));

const fm = frontmatter?.[1] || "";
const name = fm.match(/^name:\s*(.+)$/m)?.[1]?.trim();
const descBlock =
  fm.match(/^description:\s*[>|]?\s*\n([\s\S]*?)(?=^metadata:)/m)?.[1] ||
  fm.match(/^description:\s*(.+)$/m)?.[1] ||
  "";
const description = descBlock.replace(/^\s+/gm, " ").replace(/\s+/g, " ").trim();
const license = fm.match(/^\s+license:\s*(.+)$/m)?.[1]?.trim();
const version = fm.match(/^\s+version:\s*"?([^"]+)"?$/m)?.[1]?.trim();

ok("name = nom du dossier", name === path.basename(root), `${name} ≠ ${path.basename(root)}`);
ok("description ≥ 80 caractères", description.length >= 80, `${description.length} caractères`);
ok("description ≤ 1024 caractères", description.length <= 1024, `${description.length} caractères`);
ok("license déclarée", Boolean(license), license || "absente");
ok("version déclarée", Boolean(version), version || "absente");

const required = [
  "README.md",
  "LICENSE",
  "assets/design-tokens.css",
  "assets/poster-tokens.css",
  "assets/poster-patterns.js",
  "assets/craft-patterns.tsx",
  "assets/animation-patterns.tsx",
  "assets/gsap-patterns.tsx",
  "assets/shaders/README.md",
  "assets/shaders/flow.frag",
  "assets/shaders/grain.frag",
  "assets/shaders/fresnel.vert",
  "assets/shaders/fresnel.frag",
  "assets/shaders/displacement.vert",
  "assets/shaders/noise.glsl",
  "scripts/audit-ui.mjs",
  "scripts/check-contrast.mjs",
  "examples/landing.html",
  "examples/app-shell.html",
  "examples/motion-lab.html",
  "examples/three-scene.html",
  "examples/gsap-lab.html",
  "examples/poster-page.html",
  "references/process-and-brief.md",
  "references/event-and-campaign-pages.md",
  "references/layout-and-composition.md",
  "references/product-ui-and-apps.md",
  "references/media-and-visuals.md",
  "references/typography-and-color.md",
  "references/motion-physics.md",
  "references/animation-direction.md",
  "references/animation-2d.md",
  "references/animation-3d-shaders.md",
  "references/architecture-and-craft.md",
  "references/gsap/README.md",
  "references/gsap/core.md",
  "references/gsap/timeline.md",
  "references/gsap/scrolltrigger.md",
  "references/gsap/plugins.md",
  "references/gsap/utils.md",
  "references/gsap/react.md",
  "references/gsap/performance.md",
  "references/gsap/frameworks.md",
  "references/gsap/LICENSE",
  "references/performance-and-quality.md",
  "references/seo-and-semantics.md",
  "references/copywriting.md",
  "references/accessibility.md",
  "references/theming-and-platform.md",
  "references/stack-astro-vanilla.md",
];
for (const file of required) {
  ok(`fichier requis : ${file}`, fs.existsSync(path.join(root, file)));
}

function markdownTree(dir, prefix = "") {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) return markdownTree(path.join(dir, entry.name), rel);
      return entry.name.endsWith(".md") ? [rel] : [];
    });
}

const markdownFiles = [
  "SKILL.md",
  "README.md",
  ...markdownTree(path.join(root, "references"), "references"),
];

for (const file of markdownFiles) {
  const content = fs.readFileSync(path.join(root, file), "utf8");
  const links = [...content.matchAll(/\]\(([^)]+)\)/g)]
    .map((m) => m[1])
    .filter((href) => !href.startsWith("http") && !href.startsWith("#"));
  for (const href of links) {
    const clean = href.split("#")[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(path.join(root, file)), clean);
    ok(`${file} → ${href}`, fs.existsSync(target));
  }
  const inline = [...content.matchAll(/`(references\/[^`]+\.md|assets\/[^`]+|scripts\/[^`]+|examples\/[^`]+)`/g)]
    .map((m) => m[1]);
  for (const ref of inline) {
    ok(`${file} cite ${ref}`, fs.existsSync(path.join(root, ref)));
  }
}

const lines = skill.split("\n").length;
ok("SKILL.md ≤ 220 lignes", lines <= 220, `${lines} lignes`);

const failed = checks.filter((c) => !c.ok);
if (failed.length) {
  console.error(`❌ ${failed.length} contrôle(s) en échec :`);
  for (const f of failed) console.error(`  - ${f.label}${f.detail ? ` (${f.detail})` : ""}`);
  process.exit(1);
}
console.log(`✅ Skill valide — ${checks.length} contrôles passés.`);
console.log(`   ${required.length} fichiers requis, ${markdownFiles.length} fichiers Markdown, SKILL.md ${lines} lignes.`);
