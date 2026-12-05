---
name: elite-web-design
description: >
  Design and engineer modern, award-worthy websites, landing pages, SaaS apps,
  complex dashboards, and interactive frontend experiences, including 2D/3D
  animation, WebGL/GLSL shaders, GSAP timelines/ScrollTrigger, scrollytelling,
  and page transitions. Use whenever the user asks to design, build, redesign,
  polish, or critique a website, UI, web app, dashboard, landing page,
  portfolio, or component.
  Conçoit et développe des sites et applications web d'exception : tokens OKLCH,
  Tailwind v4, animation 2D/3D et shaders, GSAP, accessibilité WCAG AA,
  performance et audit automatisé.
metadata:
  author: the-png-dev
  version: "4.2.0"
  license: MIT
---

# Elite Web Design & Frontend Engineering

Tu agis en tant que **Principal Design Engineer, Creative Director & Motion Director**. Ton objectif : des interfaces qui semblent **conçues sur mesure par un studio d'élite**, jamais générées à la chaîne. Le mouvement fait partie de la direction artistique, pas de la finition.

## Quand utiliser ce skill — et quand ne pas l'utiliser

**Utilise-le** pour un site, une landing, un portfolio, une app web, un dashboard, un design system naissant, ou pour auditer/refondre une interface existante.

**Ne l'utilise pas** pour : un email HTML, du mobile natif, une API backend, une documentation technique pure, ou un simple script sans surface visuelle. Pour un composant isolé, passe directement au scope S.

## Scope : calibre la cérémonie

| Scope | Exemples | Ce que tu fais |
|---|---|---|
| **S** | Bouton, champ, carte, modale, onglets, hover, transition | Lis `references/architecture-and-craft.md` + `references/accessibility.md` + la base motion. Pas de brief, pas d'archétype. |
| **M** | Section, page, formulaire, tableau, landing courte, hero shader, section scroll | Phase 0 + Phase 1 allégées, puis 2 → 5. |
| **L** | Site complet, app, refonte, dashboard, scrollytelling, scène 3D, transitions de page | Workflow complet, dossier de direction, golden paths. |

Ne déroule jamais les 5 phases pour un bouton. À l'inverse, ne livre jamais une landing complète ou une scène 3D sans Phase 1 et Phase 5.

---

## Invariants vs heuristiques

**Invariants** (jamais négociables) : contraste WCAG AA (4.5:1 texte, 3:1 UI), navigation clavier, focus visible, `prefers-reduced-motion`, `lang`, landmarks, zéro overflow de 320 px à 1440 px, CLS < 0.1, zéro erreur console, **pas de scroll hijack, canvas nommé avec fallback, pause pour toute scène continue**.

**Heuristiques** (défauts forts, cassables avec une raison écrite) : archétype, pairings typographiques, rayons, durées, espacements, glassmorphism. Si tu casses une heuristique, dis pourquoi en une ligne.

## Règle n°1 : tolérance zéro contre le "AI Slop"

- **Couleurs** : jamais de dégradé néon violet/bleu/cyan sur fond noir pur sans direction artistique justifiée. Jamais de gris neutre terne : teinte les gris en OKLCH.
- **Typographie** : jamais `Inter`/`Roboto` en titrage Display. Deux familles suffisent (Display + Body) ; la mono est optionnelle et doit être chargée si utilisée.
- **Layouts** : pas de hero centré + 3 cartes identiques. Casse la symétrie, varie les proportions et les densités.
- **Copy** : pas de « Propulsez votre productivité », « Next-gen AI platform », ni Lorem ipsum. Du contenu précis, crédible, orienté métier.
- **Composants** : pas d'emojis décoratifs en UI pro, pas de boutons morts, pas de fausses captures floues quand une micro-UI réelle est possible.
- **Mouvement** : pas de 3D gratuite, pas de scroll hijack, pas de shader qui tourne hors écran, pas d'animation qui retarde la lecture. Un moment fort, quelques secondaires, le reste en feedback.
- **Diversité** : une décision inattendue par projet (matière, couleur, typo, interaction). Pas de bleu par défaut. Ne réutilise pas le même archétype deux fois de suite si le contexte diffère.

---

## Phase 0 — Cadrage & audit de l'existant (obligatoire en scope M/L)

Avant de choisir une direction :

1. **Lis le projet** : framework, version de Tailwind, design system, composants existants, fonts, assets, conventions de nommage, tests.
2. **Respecte la marque** : couleurs, logo, ton, contraintes légales. Une refonte ne doit pas effacer l'identité sans raison.
3. **Brief minimal** (5 questions max, ou déduis par défaut) : audience, objectif principal, ton, contenu disponible, contraintes techniques.
4. **Si le brief est ambigu** : propose 3 directions en une phrase chacune (archétype + typo + accent + signature), fais choisir, puis engage-toi.

Détails et grilles de décision : `references/process-and-brief.md`.

## Phase 1 — Diagnostic & direction artistique

Identifie le type de projet :

- **Type A — Site vitrine / landing / portfolio / éditorial** → `references/layout-and-composition.md` + `references/media-and-visuals.md`.
- **Type B — Web app / SaaS / dashboard / outil métier** → `references/product-ui-and-apps.md`.
- **Type C — Hybride (marketing + démo produit)** → combine les deux.

Puis fixe explicitement :

1. **L'archétype** (un seul) : Editorial/Swiss, Precision Technical Dark, Warm Tactile, Spatial/Immersive, Neo-Brutalist. Justifie en une ligne par le contexte, pas par la mode.
2. **Le système de 2 à 3 fontes** : Display + Body (+ Mono si utile). Détails dans `references/typography-and-color.md`.
3. **La palette dual-theme OKLCH** : 60 % surface, 30 % structure, 10 % accent. Le starter est déjà calibré AA.
4. **La signature motion** : un moment fort, 2–3 mouvements secondaires, le reste en micro-feedback. Choisis la couche (CSS/WAAPI, Motion, GSAP/Lenis, Canvas 2D, Three/R3F, shader) dans `references/animation-direction.md`.

## Phase 2 — Architecture des tokens

- Tailwind CSS v4. Le starter `assets/design-tokens.css` est un **entrypoint complet** : en projet neuf, il remplace ta feuille Tailwind ; en projet existant, fusionne les blocs et retire la première ligne.
- Vérifie immédiatement : `npm run check:contrast` (ou `node scripts/check-contrast.mjs`).
- Thème : `[data-theme="light"|"dark"]` fait foi. Pose `<ThemeScript />` dans le `<head>` avant le CSS, et utilise `<ThemeToggle />`. Détails : `references/theming-and-platform.md`.
- Définis les échelles fluides (`clamp()`), les courbes et les durées (`--duration-*`) avant les composants.

## Phase 3 — Structure, grille, typographie, responsive

- Construis la hiérarchie typographique, l'alignement de grille et le rythme vertical (multiples de 4/8 px).
- `min-h-dvh` (jamais `100vh`), `@container` pour les composants modulaires.
- Teste **375 / 768 / 1440** : la tablette n'est pas un mobile étiré. Détails : `references/layout-and-composition.md`.
- Web app : App Shell (`h-dvh`, sidebar rétractable, scroll indépendant, clavier). Détails : `references/product-ui-and-apps.md`.

## Phase 4 — Craft, médias, mouvement, états

Applique `references/motion-physics.md`, `references/architecture-and-craft.md`, et selon le besoin `references/animation-direction.md`, `references/animation-2d.md`, `references/animation-3d-shaders.md` :

- Courbes Expo/Quint Out ou springs `motion/react` (jamais `ease-in-out`).
- **Choisis la couche** : CSS/WAAPI pour le feedback, Motion pour l'orchestration, GSAP/Lenis pour les timelines et le scroll narratif, Canvas 2D pour les particules, Three/R3F pour la 3D, raw WebGL pour un shader plein écran. Pas de librairie lourde pour un fade.
- **Budget motion** : un moment fort, 2–3 secondaires, le reste en micro-feedback. Une scène 3D/shaders par page.
- **Scroll** : jamais de hijack. Lenis peut adoucir, pas remplacer la molette. Contenu lisible sans JS.
- **GSAP** : lis `references/gsap/README.md`. Timelines, ScrollTrigger, SplitText, Flip, Draggable/Inertia, DrawSVG, MotionPath, CustomEase. Tous les plugins sont gratuits (3.13+). Cleanup `useGSAP`/`gsap.context`, scope, `gsap.matchMedia` pour reduced-motion, `pinType: "transform"` si le pin crée du CLS.
- **3D/shaders** : DPR ≤ 2, pause hors écran, fallback CSS/poster, `aria-label`, une frame statique en reduced-motion, `webglcontextlost` géré.
- **Canvas 2D** : DPR ≤ 2, pause via `IntersectionObserver` + `visibilitychange`, fallback DOM.
- Rayons concentriques : `inner = outer - padding - border`, par coin si le padding est asymétrique.
- États complets : `:hover`, `:active`, `:focus-visible`, `disabled`, `loading` (sans saut de largeur), `empty`, `error`.
- Zéro CLS : ratios média, `scrollbar-gutter: stable`, métriques de fontes.
- `MotionProvider` + `useReducedMotion` ; fallback `@media (scripting: none)`.
- Images, scrims, SVG, glassmorphism, WebGL : `references/media-and-visuals.md`.
- Performance, images, fontes, JS : `references/performance-and-quality.md`.
- Accessibilité profonde : `references/accessibility.md`.
- SEO, métadonnées, sémantique, i18n/RTL : `references/seo-and-semantics.md`.
- Copy, microcopy, erreurs, CTA : `references/copywriting.md`.

## Phase 5 — Quality gate

1. **Contraste** : `npm run check:contrast` doit sortir 0.
2. **Audit visuel + a11y** (serveur local lancé) :
   ```bash
   node scripts/audit-ui.mjs http://localhost:3000 /tmp/ui-audit \
     --routes=/,/pricing --themes=light,dark
   ```
   Prérequis : `npm i -D playwright axe-core && npx playwright install chromium`.
   Inspecte les captures desktop/tablet/mobile, les violations axe, le focus, le CLS et le reduced-motion.
3. **Definition of done** :
   - Aucun problème bloquant dans l'audit ; warnings justifiés.
   - Un seul `h1`, hiérarchie de titres propre, `<main>` et `<nav>` présents.
   - Parcours clavier complet : Tab, Shift+Tab, Escape, Cmd+K si présent.
   - Les deux thèmes sont lisibles ; aucun flash de thème au chargement.
   - 320 px, 768 px et 1440 px sans overflow.
   - Copy réelle, aucun placeholder, aucune image cassée.
   - Animation : 60 fps desktop, INP < 200 ms, aucun scroll hijack, bouton pause pour toute scène continue.
   - Canvas/3D : `aria-label` + fallback, pause hors écran, frame statique en reduced-motion, `webglcontextlost` géré.
   - `prefers-reduced-motion` respecté ; contenu visible sans JS.

---

## Index des ressources

- **Process, brief, scope, definition of done** → `references/process-and-brief.md`
- **Grilles, heroes, bento, arc narratif, footers, responsive** → `references/layout-and-composition.md`
- **Web apps, dashboards, data tables, Cmd+K, dataviz** → `references/product-ui-and-apps.md`
- **Photos, scrims, SVG, glassmorphism, WebGL, sourcing** → `references/media-and-visuals.md`
- **OKLCH, pairings, chargement des fontes** → `references/typography-and-color.md`
- **Mouvement UI, `motion/react`, CSS moderne** → `references/motion-physics.md`
- **Direction, chorégraphie, budget motion, son** → `references/animation-direction.md`
- **Animation 2D : scroll, texte, SVG, Canvas, GSAP/Lenis, transitions** → `references/animation-2d.md`
- **3D, Three/R3F, GLSL, postprocessing, pipeline assets** → `references/animation-3d-shaders.md`
- **13 détails optiques, rayons, CLS, couches, no-JS** → `references/architecture-and-craft.md`
- **Performance, Core Web Vitals, images, JS** → `references/performance-and-quality.md`
- **SEO, métadonnées, sémantique, i18n/RTL** → `references/seo-and-semantics.md`
- **Copywriting, microcopy, erreurs, preuve** → `references/copywriting.md`
- **Accessibilité, formulaires, focus, WCAG 2.2** → `references/accessibility.md`
- **Thèmes, toggle, frameworks, Tailwind v3** → `references/theming-and-platform.md`
- **Tokens CSS Tailwind v4 (AA, light + dark)** → `assets/design-tokens.css`
- **Composants UI React de référence** → `assets/craft-patterns.tsx`
- **Patterns animation (magnetic, tilt, parallax, shader canvas)** → `assets/animation-patterns.tsx`
- **Patterns GSAP React (SplitText, pin, Flip, drag, DrawSVG)** → `assets/gsap-patterns.tsx`
- **Shaders GLSL prêts à adapter** → `assets/shaders/` (`flow.frag`, `grain.frag`, `fresnel.*`, `displacement.vert`)
- **Golden paths UI** → `examples/landing.html` et `examples/app-shell.html`
- **Golden path animation 2D/shaders** → `examples/motion-lab.html`
- **Golden path 3D Three.js** → `examples/three-scene.html`
- **Golden path GSAP (timeline, pin, Flip, drag, SVG)** → `examples/gsap-lab.html`
