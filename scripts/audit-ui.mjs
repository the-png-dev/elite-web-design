#!/usr/bin/env node
/**
 * Script d'auto-audit UI & Accessibilité (Playwright)
 * Usage : node scripts/audit-ui.mjs [URL] [dossier-sortie]
 * Exemple : node scripts/audit-ui.mjs http://localhost:3000 /tmp/ui-audit
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const targetUrl = process.argv[2] || "http://localhost:3000";
const outDir = process.argv[3] || "/tmp/ui-audit";

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  // Le script vit hors des node_modules du projet : on résout playwright
  // depuis le répertoire courant (l'audit se lance à la racine de l'app).
  try {
    const projectRequire = createRequire(path.join(process.cwd(), "package.json"));
    ({ chromium } = projectRequire("playwright"));
  } catch {
    console.error(
      "❌ Playwright n'est pas installé dans cet environnement.\n" +
      "   Lancez l'audit depuis le projet qui l'installe (ex: apps/web)\n" +
      "   ou installez-le via : npm i -D playwright && npx playwright install chromium"
    );
    process.exit(1);
  }
}

fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 375, height: 812 },
];

const report = { url: targetUrl, checks: {} };
const browser = await chromium.launch();

try {
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 25000 });
    await page.evaluate(() => document.fonts.ready);

    // Pause brève pour laisser les transitions d'entrée se stabiliser
    await page.waitForTimeout(600);

    const metrics = await page.evaluate(() => {
      const docEl = document.documentElement;
      const horizontalOverflow = docEl.scrollWidth > window.innerWidth;

      const brokenImages = Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src") || "(sans src)");

      const unlabeledInteractive = Array.from(
        document.querySelectorAll("button, a[href]")
      )
        .filter((el) => {
          const text = (el.textContent || "").trim();
          const aria = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby");
          const title = el.getAttribute("title");
          return !text && !aria && !title;
        })
        .map((el) => el.outerHTML.slice(0, 90));

      const smallTapTargets = Array.from(
        document.querySelectorAll("button, a[href], input, select")
      )
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && (rect.width < 32 || rect.height < 32);
        })
        .slice(0, 10)
        .map((el) => ({
          tag: el.tagName.toLowerCase(),
          text: (el.textContent || "").trim().slice(0, 30),
          size: `${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`,
        }));

      const loadedFonts = Array.from(document.fonts)
        .filter((f) => f.status === "loaded")
        .map((f) => f.family);

      return {
        horizontalOverflow,
        scrollWidth: docEl.scrollWidth,
        innerWidth: window.innerWidth,
        brokenImages,
        unlabeledInteractive,
        smallTapTargets,
        loadedFonts: [...new Set(loadedFonts)],
      };
    });

    const screenshotPath = path.join(outDir, `audit-${vp.name}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    report.checks[vp.name] = {
      ...metrics,
      consoleErrors,
      pageErrors,
      screenshot: screenshotPath,
    };

    await context.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify(report, null, 2));

const hasIssues = Object.values(report.checks).some(
  (c) =>
    c.horizontalOverflow ||
    c.brokenImages.length > 0 ||
    c.consoleErrors.length > 0 ||
    c.pageErrors.length > 0 ||
    c.unlabeledInteractive.length > 0
);

process.exit(hasIssues ? 1 : 0);
