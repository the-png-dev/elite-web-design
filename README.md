# Elite Web Design

Skill pour agents de code qui transforme la génération de sites et d'applications web en travail de **Principal Design Engineer & Creative Director**.

Objectif : des interfaces qui semblent conçues sur mesure par un studio d'élite — pas générées à la chaîne.

> **Langue** : les instructions du skill sont en français. Un aperçu anglais est disponible dans [README.en.md](README.en.md).

## Ce que le skill impose

- **Tolérance zéro contre le "AI Slop"** : pas de dégradés néon violet/cyan sur fond noir, pas d'`Inter` en titrage Display, pas de grille de 3 cartes identiques, pas de copywriting factice, pas d'emojis décoratifs en UI pro.
- **Workflow calibré** : scope S/M/L, audit de l'existant, direction artistique, tokens, structure, craft, quality gate.
- **Système contraint** : 2 à 3 fontes, palette dual-theme OKLCH calibrée WCAG AA, une signature interaction.
- **Animation spécialisée** : direction et chorégraphie, 2D (CSS/WAAPI, scroll, texte, SVG, Canvas, GSAP/Lenis, transitions), 3D (Three/R3F), shaders GLSL, postprocessing, budgets GPU.
- **GSAP officiel intégré** : les 8 skills GreenSock (core, timeline, ScrollTrigger, plugins, utils, React, performance, frameworks) intégrés (vendored) sous licence MIT, avec patterns React et démo complète.
- **Craft vérifiable** : rayons concentriques exacts, courbes Expo/Quint Out, `min-h-dvh`, `tabular-nums`, zéro CLS, tous les états.
- **Qualité outillée** : contraste AA, audit Playwright + axe-core, reduced-motion, focus, thèmes, 375/768/1440, canvas/3D, budget motion.

## Structure

```
elite-web-design/
├── SKILL.md                              # Règles, workflow, index
├── references/
│   ├── process-and-brief.md              # Scope, brief, audit existant, done
│   ├── layout-and-composition.md         # Grilles, heroes, bento, responsive
│   ├── product-ui-and-apps.md            # Dashboards, tables, Cmd+K, dataviz
│   ├── media-and-visuals.md              # Photos, scrims, SVG, WebGL, sourcing
│   ├── typography-and-color.md           # OKLCH, pairings, chargement fontes
│   ├── motion-physics.md                 # Motion UI, courbes, reduced-motion
│   ├── animation-direction.md            # Chorégraphie, budget motion, son
│   ├── animation-2d.md                   # Scroll, texte, SVG, Canvas, GSAP/Lenis
│   ├── animation-3d-shaders.md           # Three/R3F, GLSL, postprocess, perf
│   ├── architecture-and-craft.md         # 13 détails optiques et techniques
│   ├── performance-and-quality.md        # CWV, images, fontes, JS
│   ├── seo-and-semantics.md              # Metadata, JSON-LD, i18n/RTL
│   ├── copywriting.md                    # Voix, microcopy, erreurs, preuve
│   ├── accessibility.md                  # WCAG 2.2, formulaires, focus
│   ├── theming-and-platform.md           # Thèmes, frameworks, Tailwind v3
│   └── gsap/                             # GSAP officiel (MIT) : core, timeline, ScrollTrigger, plugins, React, perf, frameworks
├── assets/
│   ├── design-tokens.css                 # Tokens Tailwind v4, AA, light + dark
│   ├── craft-patterns.tsx                # Composants UI React de référence
│   ├── animation-patterns.tsx            # Magnetic, tilt, parallax, shader canvas
│   ├── gsap-patterns.tsx                 # SplitText, pin, Flip, drag, DrawSVG
│   └── shaders/                          # GLSL : flow, grain, fresnel, displacement
├── examples/
│   ├── landing.html                      # Golden path éditorial autonome
│   ├── app-shell.html                    # Golden path dashboard + Cmd+K
│   ├── motion-lab.html                   # Golden path animation 2D/3D/shaders
│   ├── three-scene.html                  # Golden path Three.js (shader, bloom, pause)
│   └── gsap-lab.html                     # Golden path GSAP (timeline, pin, Flip, drag, SVG)
├── scripts/
│   ├── audit-ui.mjs                      # Audit Playwright + axe
│   ├── check-contrast.mjs                # Vérifie WCAG AA sur les tokens
│   ├── validate-skill.mjs                # Frontmatter, fichiers, liens
│   └── sync-install.sh                   # Sync vers ~/.zcode et ~/.agents
├── package.json
├── CHANGELOG.md
├── README.en.md                          # Aperçu anglais
└── LICENSE                               # MIT
```

## Installation

### ZCode

```bash
git clone https://github.com/the-png-dev/elite-web-design.git \
  ~/.zcode/skills/elite-web-design
```

### Claude Code

```bash
git clone https://github.com/the-png-dev/elite-web-design.git \
  ~/.claude/skills/elite-web-design
```

### Setup partagé

```bash
git clone https://github.com/the-png-dev/elite-web-design.git \
  ~/.agents/skills/elite-web-design
```

Puis, après une modification locale :

```bash
./scripts/sync-install.sh
```

### Cursor

Cursor n'a pas de dossier « skills » natif. Utilise `SKILL.md` comme règle de projet (`.cursor/rules/elite-web-design.mdc`) ou copie son contenu dans les instructions du repo.

## Tokens & contraste

`assets/design-tokens.css` est un **entrypoint complet** Tailwind v4. En projet neuf, il remplace ta feuille Tailwind. En projet existant, fusionne les blocs et retire la première ligne (`@import "tailwindcss";`).

```bash
npm run check:contrast
```

Le script vérifie toutes les paires texte/fond des deux thèmes et sort `1` si une paire descend sous 4.5:1.

## Animation 2D / 3D / shaders

Le skill traite le mouvement comme une couche de direction artistique :

- **Direction & chorégraphie** : `references/animation-direction.md` — un moment fort, 2–3 secondaires, budget motion, son, accessibilité.
- **2D** : `references/animation-2d.md` — CSS/WAAPI, scroll-driven, texte kinétique, SVG, Canvas 2D, GSAP + Lenis, View Transitions, curseur/magnétisme, marquee, Lottie/Rive.
- **GSAP officiel** : `references/gsap/README.md` + 8 docs intégrés (MIT) — core, timeline, ScrollTrigger, plugins, utils, React, performance, frameworks. Patterns React : `assets/gsap-patterns.tsx`. Démo : `examples/gsap-lab.html`.
- **3D & shaders** : `references/animation-3d-shaders.md` — Three.js, React Three Fiber, GLSL, postprocessing, pipeline GLB/DRACO/KTX2, budgets GPU, context loss.
- **Patterns React** : `assets/animation-patterns.tsx` — `Magnetic`, `TiltCard`, `Parallax`, `Marquee`, `ShaderCanvas` (WebGL brut, DPR ≤ 2, pause hors écran, fallback).
- **Shaders** : `assets/shaders/` — `flow.frag`, `grain.frag`, `fresnel.vert/frag`, `displacement.vert`, `noise.glsl`.
- **Démo** : `examples/motion-lab.html` — shader plein écran, Canvas 2D, CSS 3D, scroll narratif, SVG, bouton pause, reduced-motion.

Règles non négociables : pas de scroll hijack, une scène 3D par page, `prefers-reduced-motion` rend les états finaux, canvas avec `aria-label` + fallback, aucune information critique uniquement dans le canvas.

Les patterns 3D supposent `three`, `@react-three/fiber` et éventuellement `@react-three/drei` ; `animation-patterns.tsx` n'a aucune dépendance externe (WebGL brut + React).

## Audit automatisé

Prérequis, dans le projet audité ou à la racine du skill :

```bash
npm i -D playwright axe-core
npx playwright install chromium
```

```bash
node scripts/audit-ui.mjs http://localhost:3000 /tmp/ui-audit \
  --routes=/,/pricing --themes=light,dark
```

L'audit teste : overflow horizontal, images cassées et `alt`, noms accessibles, cibles tactiles, hiérarchie de titres, landmarks, `lang`, ids dupliqués, CLS/LCP, focus visible, reduced-motion, violations axe WCAG 2.0/2.1/2.2 AA, erreurs console, **canvas sans nom/fallback, vidéos autoplay non muettes, budget d'animations et `will-change`**. Il écrit un `report.json` et des captures 375/768/1440 pour les deux thèmes.

## Golden paths

- `examples/landing.html` : landing éditoriale complète (papier chaud, serif, index, footer wordmark).
- `examples/app-shell.html` : dashboard Precision Technical Dark (sidebar, KPI, table, Cmd+K).
- `examples/motion-lab.html` : laboratoire de mouvement (shader WebGL, Canvas 2D, CSS 3D, scroll narratif, SVG, pause, reduced-motion).
- `examples/three-scene.html` : scène Three.js (tore noué, shader fresnel, particules, bloom, OrbitControls, clavier, pause, fallback WebGL).
- `examples/gsap-lab.html` : laboratoire GSAP (SplitText, ScrollTrigger pin, Flip, Draggable + Inertia, DrawSVG, MotionPath, ScrambleText).

Ouvre-les directement dans un navigateur ; aucune installation requise (Three.js et GSAP chargent leurs librairies via CDN).

## Compatibilité

- Tailwind CSS v4 pour les tokens/utilitaires. Voir `references/theming-and-platform.md` pour un fallback v3.
- React 19 + `motion/react` pour les composants d'exemple.
- Les golden paths sont en HTML/CSS/JS natif, sans build.

## Vérifications locales

```bash
npm install
npm run check          # contraste + structure du skill
```

## Licence

MIT — voir [LICENSE](LICENSE).

## Attributions

- `references/gsap/` : documentation issue de **[greensock/gsap-skills](https://github.com/greensock/gsap-skills)**, MIT © 2026 GreenSock. Licence complète dans [`references/gsap/LICENSE`](references/gsap/LICENSE).
- GSAP est une marque de GreenSock / Webflow. Le skill n'est pas affilié à GreenSock.
- Les démos `gsap-lab.html`, `motion-lab.html`, `three-scene.html` chargent leurs librairies via CDN ; en production, bundle-les.
