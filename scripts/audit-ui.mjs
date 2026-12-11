#!/usr/bin/env node
/**
 * Audit UI, accessibilité et qualité perçue (Playwright + axe-core optionnel).
 *
 * Usage :
 *   node scripts/audit-ui.mjs [url] [dossier-sortie] [options]
 *
 * Options :
 *   --routes=/,/pricing,/app     Routes à auditer (défaut : /)
 *   --themes=light,dark          Thèmes à tester (défaut : light,dark)
 *   --ignore-console=regex       Ignore les erreurs console qui matchent
 *   --json                       Sortie JSON uniquement
 *   --help                       Affiche cette aide
 *
 * Dépendances (dans le projet audité ou à la racine du skill) :
 *   npm i -D playwright axe-core && npx playwright install chromium
 *
 * Environnement :
 *   CHROMIUM_PATH=/chemin/vers/chromium   Utilise un Chromium déjà installé
 *                                          (CI hors ligne, build Playwright absent).
 *
 * Sortie 1 si au moins un problème bloquant est détecté.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/* -------------------------------------------------------------------------- */
/* CLI                                                                        */
/* -------------------------------------------------------------------------- */

const argv = process.argv.slice(2);
if (argv.includes("--help")) {
  console.log(
    `Audit UI — Playwright + axe-core\n\n` +
      `Usage : node scripts/audit-ui.mjs [url] [dossier-sortie]\n\n` +
      `  --routes=/,/pricing   Routes relatives à auditer (défaut : /)\n` +
      `  --themes=light,dark   Thèmes testés (défaut : light,dark)\n` +
      `  --ignore-console=re   Regex d'erreurs console à ignorer\n` +
      `  --json                Sortie JSON brute\n` +
      `  --help                Cette aide\n`
  );
  process.exit(0);
}

const positional = argv.filter((a) => !a.startsWith("--"));
const targetUrl = positional[0] || "http://localhost:3000";
const outDir = positional[1] || "/tmp/ui-audit";
const routes = (argv.find((a) => a.startsWith("--routes="))?.split("=")[1] || "/")
  .split(",")
  .map((r) => (r.startsWith("/") ? r : `/${r}`))
  .filter(Boolean);
const themes = (argv.find((a) => a.startsWith("--themes="))?.split("=")[1] || "light,dark")
  .split(",")
  .map((t) => t.trim())
  .filter((t) => t === "light" || t === "dark");
const ignoreConsole = argv.find((a) => a.startsWith("--ignore-console="))?.split("=")[1];
const jsonOnly = argv.includes("--json");

const viewports = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

/* -------------------------------------------------------------------------- */
/* Résolution des dépendances depuis le projet audité, puis depuis le skill.  */
/* -------------------------------------------------------------------------- */

function projectRequire() {
  const pkg = path.join(process.cwd(), "package.json");
  if (!fs.existsSync(pkg)) return null;
  try {
    return createRequire(pkg);
  } catch {
    return null;
  }
}

async function loadPlaywright() {
  const req = projectRequire();
  if (req) {
    try {
      return req("playwright");
    } catch {
      /* continue */
    }
  }
  try {
    return await import("playwright");
  } catch {
    console.error(
      "❌ Playwright introuvable.\n" +
        "   Depuis le projet audité : npm i -D playwright && npx playwright install chromium\n" +
        "   Ou depuis la racine du skill : npm i -D playwright axe-core"
    );
    process.exit(2);
  }
}

function resolveAxe() {
  const req = projectRequire();
  if (req) {
    try {
      return req.resolve("axe-core/axe.min.js");
    } catch {
      /* continue */
    }
  }
  try {
    return createRequire(path.join(here, "../package.json")).resolve("axe-core/axe.min.js");
  } catch {
    return null;
  }
}

const { chromium } = await loadPlaywright();
const axePath = resolveAxe();
fs.mkdirSync(outDir, { recursive: true });

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const slug = (route) =>
  route === "/" ? "home" : route.replace(/^\/+|\/+$/g, "").replace(/[^a-z0-9]+/gi, "-");

async function settle(page) {
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(250);
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const height = () =>
      Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    const step = Math.max(240, Math.floor(window.innerHeight * 0.75));
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    let steps = 0;
    for (let y = 0; y < height() && steps < 24; y += step, steps++) {
      window.scrollTo({ top: y, behavior: "instant" });
      await wait(80);
    }
    // App shells : scrolle aussi les conteneurs internes (main, drawers, tables).
    const scrollables = [...document.querySelectorAll("*")].filter((el) => {
      const style = getComputedStyle(el);
      const scrollable = style.overflowY === "auto" || style.overflowY === "scroll";
      return scrollable && el.scrollHeight > el.clientHeight + 24;
    });
    for (const el of scrollables.slice(0, 6)) {
      const max = el.scrollHeight - el.clientHeight;
      el.scrollTop = max;
      await wait(80);
      el.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.style.scrollBehavior = previous;
    await wait(900);
  });
}

const COLLECT = () => {
  const visible = (el) => {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
  };

  const accessibleName = (el) => {
    const aria = el.getAttribute("aria-label");
    if (aria?.trim()) return aria.trim();
    const labelledBy = el.getAttribute("aria-labelledby");
    if (labelledBy) {
      const text = labelledBy
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent || "")
        .join(" ")
        .trim();
      if (text) return text;
    }
    const text = (el.textContent || "").trim();
    if (text) return text;
    if (el.getAttribute("title")?.trim()) return el.getAttribute("title").trim();
    if (el instanceof HTMLInputElement) {
      if (el.labels?.length) return [...el.labels].map((l) => l.textContent).join(" ").trim();
      if (el.type === "image" && el.alt) return el.alt;
    }
    return "";
  };

  const unlabeledInteractive = Array.from(
    document.querySelectorAll(
      'button, a[href], input, select, textarea, [role="button"], [role="link"], [role="tab"], [role="menuitem"]'
    )
  )
    .filter((el) => visible(el) && !accessibleName(el))
    .slice(0, 12)
    .map((el) => `${el.tagName.toLowerCase()} ${el.outerHTML.slice(0, 80)}`);

  // 44 px pour le tactile (mobile/tablette), 24 px minimum WCAG 2.2 sur desktop.
  const minTarget = window.innerWidth >= 1024 ? 24 : 44;

  const smallTapTargets = Array.from(
    document.querySelectorAll(
      'button, a[href], input, select, textarea, [role="button"], [role="link"], [role="tab"]'
    )
  )
    .filter((el) => {
      if (!visible(el)) return false;
      // Les contrôles décoratifs/honeypot sont exclus du budget tactile.
      if (el.closest('[aria-hidden="true"]')) return false;
      // Les liens inline dans un paragraphe sont exemptés (WCAG 2.2 target size).
      if (el.tagName === "A" && getComputedStyle(el).display === "inline") return false;
      const rect = el.getBoundingClientRect();
      return rect.width < minTarget || rect.height < minTarget;
    })
    .slice(0, 12)
    .map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.textContent || "").trim().slice(0, 32),
        size: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
      };
    });

  const images = Array.from(document.querySelectorAll("img"));
  const brokenImages = images
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => img.getAttribute("src") || "(sans src)");
  const missingAlt = images
    .filter((img) => !img.hasAttribute("alt") && img.getAttribute("aria-hidden") !== "true")
    .map((img) => img.getAttribute("src") || "(sans src)");

  const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) => ({
    level: Number(h.tagName[1]),
    text: (h.textContent || "").trim().slice(0, 60),
  }));
  const headingIssues = [];
  const h1Count = headings.filter((h) => h.level === 1).length;
  if (h1Count === 0) headingIssues.push("aucun h1");
  if (h1Count > 1) headingIssues.push(`${h1Count} h1`);
  for (let i = 1; i < headings.length; i++) {
    if (headings[i].level - headings[i - 1].level > 1) {
      headingIssues.push(`saut h${headings[i - 1].level} → h${headings[i].level}`);
      break;
    }
  }
  if (headings.some((h) => !h.text)) headingIssues.push("titre vide");

  const ids = Array.from(document.querySelectorAll("[id]")).map((el) => el.id);
  const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))].slice(0, 8);

  const hiddenReveals = Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => {
    const style = getComputedStyle(el);
    return parseFloat(style.opacity) < 0.5 || style.visibility === "hidden";
  }).length;

  const metaDescription =
    document.querySelector('meta[name="description"]')?.getAttribute("content") || "";

  const canvasInfo = Array.from(document.querySelectorAll("canvas"))
    .filter(visible)
    .map((canvas, index) => {
      const labelledBy = canvas.getAttribute("aria-labelledby");
      const labelledText = labelledBy
        ? labelledBy
            .split(/\s+/)
            .map((id) => document.getElementById(id)?.textContent || "")
            .join(" ")
            .trim()
        : "";
      const name =
        canvas.getAttribute("aria-label")?.trim() ||
        labelledText ||
        canvas.getAttribute("title")?.trim() ||
        (canvas.textContent || "").trim();
      return {
        index,
        name: name.slice(0, 80),
        role: canvas.getAttribute("role") || "",
        hidden:
          canvas.getAttribute("aria-hidden") === "true" ||
          canvas.getAttribute("role") === "presentation",
        width: canvas.width,
        height: canvas.height,
        shader: canvas.hasAttribute("data-shader"),
        canvas2d: canvas.hasAttribute("data-canvas2d"),
      };
    });

  const animations = document.getAnimations();
  const animationStats = {
    total: animations.length,
    running: animations.filter((a) => a.playState === "running").length,
    infinite: animations.filter(
      (a) => a.effect?.getTiming().iterations === Infinity
    ).length,
    long: animations.filter((a) => {
      const duration = a.effect?.getTiming().duration;
      return typeof duration === "number" && duration > 5000;
    }).length,
  };

  const willChangeCount = Array.from(document.querySelectorAll("*")).filter((el) => {
    const value = getComputedStyle(el).willChange;
    return value && value !== "auto";
  }).length;

  const autoplayVideos = Array.from(document.querySelectorAll("video[autoplay]"))
    .filter((video) => !video.muted)
    .length;

  const svgHeadings = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6"))
    .filter((heading) => heading.querySelector("svg") && !(heading.textContent || "").trim())
    .map((heading) => heading.tagName.toLowerCase())
    .slice(0, 8);

  const videoIssues = Array.from(document.querySelectorAll("video"))
    .map((video) => {
      const problems = [];
      if (!video.getAttribute("poster")) problems.push("poster");
      if (video.autoplay && !video.muted) problems.push("autoplay non muet");
      if (!video.hasAttribute("playsinline")) problems.push("playsinline");
      if (
        video.getAttribute("aria-hidden") !== "true" &&
        !video.getAttribute("aria-label") &&
        !video.getAttribute("title")
      ) {
        problems.push("sans nom/aria-hidden");
      }
      return problems.length
        ? { src: (video.currentSrc || video.getAttribute("src") || "video").slice(0, 60), problems }
        : null;
    })
    .filter(Boolean);

  const loader = (() => {
    const el = Array.from(
      document.querySelectorAll(".loader,[data-loader],[data-arrivee]")
    ).find((node) => {
      if (!visible(node)) return false;
      const rect = node.getBoundingClientRect();
      return (
        getComputedStyle(node).position === "fixed" &&
        rect.width >= window.innerWidth * 0.9 &&
        rect.height >= window.innerHeight * 0.8
      );
    });
    if (!el) return { present: false };
    return {
      present: true,
      skip: Boolean(
        el.querySelector("[data-loader-skip], .loader_passer, [data-skip], button, a[href]")
      ),
      locked: getComputedStyle(document.documentElement).overflow === "hidden",
    };
  })();

  const fontFamilies = [
    ...new Set(
      Array.from(document.querySelectorAll("body *"))
        .filter(visible)
        .map((el) => getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim())
        .filter(Boolean)
    ),
  ].slice(0, 12);

  const audit = window.__audit || { lcp: 0, cls: 0 };

  return {
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    brokenImages,
    missingAlt,
    unlabeledInteractive,
    smallTapTargets,
    minTarget,
    headingIssues,
    duplicateIds,
    hiddenReveals,
    canvases: canvasInfo,
    canvasWithoutName: canvasInfo.filter((c) => !c.name && !c.hidden).length,
    animationStats,
    willChangeCount,
    autoplayVideos,
    svgHeadings,
    videoIssues,
    loader,
    fontFamilies,
    landmarks: {
      main: document.querySelectorAll("main").length,
      nav: document.querySelectorAll("nav").length,
    },
    lang: document.documentElement.lang || "",
    title: document.title || "",
    metaDescription,
    lcp: Math.round(audit.lcp || 0),
    cls: Number((audit.cls || 0).toFixed(4)),
    loadedFonts: [...new Set(Array.from(document.fonts).filter((f) => f.status === "loaded").map((f) => f.family))],
  };
};

async function focusIndicators(page) {
  await page.keyboard.press("Escape").catch(() => {});
  await page.evaluate(() => document.body.focus());
  const seen = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const hasIndicator = (node) => {
        if (!(node instanceof Element)) return false;
        const cs = getComputedStyle(node);
        const outline =
          cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth || "0") > 0;
        const shadow = cs.boxShadow && cs.boxShadow !== "none";
        return Boolean(outline || shadow);
      };
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.textContent || "").trim().slice(0, 30),
        visible: hasIndicator(el) || hasIndicator(el.parentElement),
      };
    });
    if (info) seen.push(info);
  }
  return {
    sampled: seen.length,
    missing: seen.filter((s) => !s.visible).length,
    samples: seen.filter((s) => !s.visible).slice(0, 5),
  };
}

/* -------------------------------------------------------------------------- */
/* Audit principal                                                            */
/* -------------------------------------------------------------------------- */

const report = {
  url: targetUrl,
  routes,
  themes,
  generatedAt: new Date().toISOString(),
  axe: axePath ? "enabled" : "skipped (npm i -D axe-core)",
  checks: {},
  reducedMotion: {},
  issues: [],
  warnings: [],
};
const warnings = report.warnings;
const issues = report.issues;

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}
);

try {
  for (const route of routes) {
    const url = new URL(route, targetUrl).toString();
    report.checks[route] = {};

    for (const theme of themes) {
      report.checks[route][theme] = {};

      for (const vp of viewports) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          colorScheme: theme,
          bypassCSP: true,
        });
        const page = await context.newPage();
        const consoleErrors = [];
        const pageErrors = [];

        page.on("console", (msg) => {
          if (msg.type() !== "error") return;
          const text = msg.text();
          if (ignoreConsole && new RegExp(ignoreConsole).test(text)) return;
          consoleErrors.push(text);
        });
        page.on("pageerror", (err) => pageErrors.push(err.message));

        await page.addInitScript(() => {
          window.__audit = { lcp: 0, cls: 0 };
          try {
            new PerformanceObserver((list) => {
              const entries = list.getEntries();
              if (entries.length) window.__audit.lcp = entries[entries.length - 1].startTime;
            }).observe({ type: "largest-contentful-paint", buffered: true });
          } catch {}
          try {
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) window.__audit.cls += entry.value;
              }
            }).observe({ type: "layout-shift", buffered: true });
          } catch {}
        });

        const key = `${theme}/${vp.name}`;
        try {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
          await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
          await page.evaluate((t) => {
            document.documentElement.dataset.theme = t;
            document.documentElement.style.colorScheme = t;
          }, theme);
          await settle(page);
          const initialMetrics = await page.evaluate(() => ({
            lcp: Math.round(window.__audit?.lcp || 0),
            cls: Number((window.__audit?.cls || 0).toFixed(4)),
          }));
          await autoScroll(page);

          const metrics = await page.evaluate(COLLECT);
          metrics.initialLcp = initialMetrics.lcp;
          metrics.initialCls = initialMetrics.cls;
          const focus = await focusIndicators(page);

          let axeViolations = [];
          if (axePath) {
            try {
              await page.addScriptTag({ path: axePath });
              const results = await page.evaluate(async () => {
                return await window.axe.run(document, {
                  runOnly: {
                    type: "tag",
                    values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
                  },
                  resultTypes: ["violations"],
                });
              });
              axeViolations = results.violations.map((v) => ({
                id: v.id,
                impact: v.impact,
                help: v.help,
                nodes: v.nodes.slice(0, 4).map((n) => n.target.join(" ")),
              }));
            } catch (err) {
              warnings.push(`${route} ${key} — axe n'a pas pu s'exécuter : ${err.message}`);
            }
          }

          await page.evaluate(() => {
            document.activeElement?.blur?.();
            document.documentElement.style.scrollBehavior = "auto";
            window.scrollTo({ top: 0, behavior: "instant" });
            for (const el of document.querySelectorAll("*")) {
              if (el.scrollTop) el.scrollTop = 0;
              if (el.scrollLeft) el.scrollLeft = 0;
            }
          });
          await page.waitForTimeout(350);
          const screenshot = path.join(outDir, `audit-${slug(route)}-${theme}-${vp.name}.png`);
          await page.screenshot({ path: screenshot, fullPage: true });

          report.checks[route][theme][vp.name] = {
            ...metrics,
            focus,
            axeViolations,
            consoleErrors,
            pageErrors,
            screenshot,
          };

          const prefix = `${route} ${key}`;
          if (metrics.horizontalOverflow)
            issues.push(`${prefix} — overflow horizontal (${metrics.scrollWidth}px pour ${metrics.innerWidth}px)`);
          if (metrics.brokenImages.length)
            issues.push(`${prefix} — ${metrics.brokenImages.length} image(s) cassée(s)`);
          if (metrics.missingAlt.length)
            issues.push(`${prefix} — ${metrics.missingAlt.length} image(s) sans alt`);
          if (metrics.unlabeledInteractive.length)
            issues.push(`${prefix} — ${metrics.unlabeledInteractive.length} contrôle(s) sans nom accessible`);
          if (metrics.smallTapTargets.length)
            issues.push(
              `${prefix} — ${metrics.smallTapTargets.length} cible(s) < ${metrics.minTarget}px`
            );
          if (metrics.headingIssues.length)
            issues.push(`${prefix} — titres : ${metrics.headingIssues.join(", ")}`);
          if (metrics.duplicateIds.length)
            issues.push(`${prefix} — id dupliqués : ${metrics.duplicateIds.join(", ")}`);
          if (!metrics.lang) issues.push(`${prefix} — attribut lang manquant`);
          if (metrics.landmarks.main === 0) issues.push(`${prefix} — aucun landmark <main>`);
          if (metrics.hiddenReveals > 0)
            issues.push(`${prefix} — ${metrics.hiddenReveals} élément(s) [data-reveal] encore invisible(s)`);
          if (metrics.canvasWithoutName > 0)
            issues.push(
              `${prefix} — ${metrics.canvasWithoutName} canvas sans nom accessible/fallback`
            );
          if (metrics.autoplayVideos > 0)
            issues.push(`${prefix} — ${metrics.autoplayVideos} vidéo(s) autoplay non muette(s)`);
          if (metrics.svgHeadings.length)
            issues.push(
              `${prefix} — ${metrics.svgHeadings.length} titre(s) sans texte réel (SVG muet) : ${metrics.svgHeadings.join(", ")}`
            );
          if (metrics.videoIssues.length)
            issues.push(
              `${prefix} — vidéo : ${metrics.videoIssues
                .map((video) => `${video.src} (${video.problems.join(", ")})`)
                .join(" ; ")}`
            );
          if (metrics.loader.present && !metrics.loader.skip)
            issues.push(`${prefix} — loader plein écran sans bouton « passer »`);
          if (metrics.loader.present && metrics.loader.locked)
            warnings.push(`${prefix} — scroll verrouillé par le loader au moment de l'audit`);
          if (metrics.fontFamilies.length > 5)
            warnings.push(
              `${prefix} — ${metrics.fontFamilies.length} familles de fontes visibles (> 5) : ${metrics.fontFamilies.join(", ")}`
            );
          if (metrics.animationStats.infinite > 12)
            warnings.push(
              `${prefix} — ${metrics.animationStats.infinite} animations infinies (budget motion dépassé)`
            );
          if (metrics.animationStats.long > 3)
            warnings.push(`${prefix} — ${metrics.animationStats.long} animations > 5 s`);
          if (metrics.willChangeCount > 25)
            warnings.push(
              `${prefix} — ${metrics.willChangeCount} éléments avec will-change (mémoire GPU)`
            );
          if (metrics.initialCls > 0.1)
            issues.push(`${prefix} — CLS initial ${metrics.initialCls} (> 0.1)`);
          if (metrics.initialLcp > 2500)
            warnings.push(`${prefix} — LCP ${metrics.initialLcp}ms (> 2500ms)`);
          if (!metrics.metaDescription)
            warnings.push(`${prefix} — meta description absente`);
          if (metrics.title.length > 65)
            warnings.push(`${prefix} — title long (${metrics.title.length} caractères)`);
          if (focus.sampled > 0 && focus.missing === focus.sampled)
            issues.push(`${prefix} — aucun indicateur de focus visible sur ${focus.sampled} éléments tabulés`);
          if (axeViolations.length)
            issues.push(
              `${prefix} — axe : ${axeViolations.map((v) => `${v.id} (${v.nodes.length})`).join(", ")}`
            );
          if (consoleErrors.length)
            issues.push(`${prefix} — ${consoleErrors.length} erreur(s) console`);
          if (pageErrors.length)
            issues.push(`${prefix} — ${pageErrors.length} erreur(s) page`);
        } catch (err) {
          issues.push(`${route} ${key} — audit impossible : ${err.message}`);
        } finally {
          await context.close();
        }
      }
    }

    /* Passe reduced-motion (desktop uniquement) */
    const rmContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
      bypassCSP: true,
    });
    const rmPage = await rmContext.newPage();
    try {
      await rmPage.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await rmPage.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
      await settle(rmPage);
      const rm = await rmPage.evaluate(() => {
        const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
        const hidden = reveals.filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.5).length;
        const running = document.getAnimations().filter((a) => {
          const duration = a.effect?.getTiming().duration;
          return a.playState === "running" && typeof duration === "number" && duration > 100;
        }).length;
        return {
          supported: matchMedia("(prefers-reduced-motion: reduce)").matches,
          hiddenReveals: hidden,
          runningAnimations: running,
          smoothScroll: getComputedStyle(document.documentElement).scrollBehavior,
          canvases: document.querySelectorAll("canvas").length,
        };
      });
      report.reducedMotion[route] = rm;
      if (!rm.supported) warnings.push(`${route} — prefers-reduced-motion non détecté`);
      if (rm.smoothScroll !== "auto")
        warnings.push(
          `${route} reduced-motion — scroll-behavior "${rm.smoothScroll}" au lieu de "auto"`
        );
      if (rm.hiddenReveals > 0)
        issues.push(`${route} reduced-motion — ${rm.hiddenReveals} révélation(s) invisible(s)`);
      if (rm.runningAnimations > 0)
        issues.push(`${route} reduced-motion — ${rm.runningAnimations} animation(s) > 100ms encore active(s)`);
    } catch (err) {
      issues.push(`${route} reduced-motion — audit impossible : ${err.message}`);
    } finally {
      await rmContext.close();
    }
  }
} finally {
  await browser.close();
}

/* -------------------------------------------------------------------------- */
/* Rapport                                                                    */
/* -------------------------------------------------------------------------- */

const reportPath = path.join(outDir, "report.json");
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

if (jsonOnly) {
  console.log(JSON.stringify(report, null, 2));
} else {
  if (issues.length === 0) {
    console.log("✅ Aucun problème bloquant détecté.");
  } else {
    console.error(`❌ ${issues.length} problème(s) bloquant(s) :`);
    for (const issue of issues) console.error(`  - ${issue}`);
  }
  if (warnings.length) {
    console.log(`\n⚠️  ${warnings.length} avertissement(s) :`);
    for (const warning of warnings) console.log(`  - ${warning}`);
  }
  console.log(`\n📸 Captures : ${outDir}`);
  console.log(`🧾 Rapport : ${reportPath}`);
  if (!axePath) {
    console.log("\nℹ️  axe-core absent : contraste et ARIA non testés. npm i -D axe-core");
  }
}

process.exit(issues.length ? 1 : 0);
