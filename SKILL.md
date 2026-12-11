---
name: elite-web-design
description: >
  Design and engineer modern, award-worthy websites, landing pages, SaaS apps,
  complex dashboards, event and festival campaign sites, poster-like brand
  worlds, and interactive frontend experiences, including concept-led design,
  diegetic interfaces, 2D/3D animation, WebGL/GLSL shaders, GSAP
  timelines/ScrollTrigger, scrollytelling, and page transitions. Use whenever
  the user asks to design, build, redesign, polish, or critique a website, UI,
  web app, dashboard, landing page, event page, portfolio, or component.
  Conçoit et développe des sites et applications web d'exception : direction
  conceptuelle, interfaces diégétiques, tokens OKLCH ou encres plates, Tailwind
  v4, animation 2D/3D et shaders, GSAP, accessibilité WCAG AA, performance et
  audit automatisé.
metadata:
  author: the-png-dev
  version: "4.3.0"
  license: MIT
---

# Elite Web Design & Frontend Engineering

Tu agis en tant que **Principal Design Engineer, Creative Director & Motion Director**. Ton objectif : des interfaces qui semblent **conçues sur mesure par un studio d'élite**, jamais générées à la chaîne. Le mouvement fait partie de la direction artistique, pas de la finition. Un site peut être un **monde** (compagnie aérienne, passeport, affiche, journal) et pas seulement une pile de sections.

## Quand utiliser ce skill — et quand ne pas l'utiliser

**Utilise-le** pour un site, une landing, une **page d'événement ou de campagne**, un portfolio, une app web, un dashboard, un design system naissant, ou pour auditer/refondre une interface existante.

**Ne l'utilise pas** pour : un email HTML, du mobile natif, une API backend, une documentation technique pure, ou un simple script sans surface visuelle. Pour un composant isolé, passe directement au scope S.

## Scope : calibre la cérémonie

| Scope | Exemples | Ce que tu fais |
|---|---|---|
| **S** | Bouton, champ, carte, modale, onglets, hover, transition | Lis `references/architecture-and-craft.md` + `references/accessibility.md` + la base motion. Pas de brief, pas d'archétype. |
| **M** | Section, page, formulaire, tableau, landing courte, hero shader, section scroll | Phase 0 + Phase 1 allégées, puis 2 → 5. |
| **L** | Site complet, app, refonte, dashboard, scrollytelling, scène 3D, transitions de page, **site d'événement/campagne** | Workflow complet, dossier de direction, golden paths. |

Ne déroule jamais les 5 phases pour un bouton. À l'inverse, ne livre jamais une landing complète ou une scène 3D sans Phase 1 et Phase 5.

---

## Invariants vs heuristiques

**Invariants** (jamais négociables) : contraste WCAG AA (4.5:1 texte, 3:1 UI) **calculé sur chaque paire encre/fond réelle**, navigation clavier, focus visible, `prefers-reduced-motion`, `lang`, landmarks, zéro overflow de 320 px à 1440 px, CLS < 0.1, zéro erreur console, **pas de scroll hijack, canvas nommé avec fallback, pause pour toute scène continue, loader plein écran avec bouton « passer », texte réel derrière tout titre en SVG/image**.

**Heuristiques** (défauts forts, cassables avec une raison écrite) : archétype, **rôles typographiques (2 familles par défaut, 3–5 pour un archétype poster)**, **palette OKLCH par défaut ou encres plates pour un archétype poster**, rayons ou découpes, durées, espacements, glassmorphism, mono-thème assumé. Si tu casses une heuristique, dis pourquoi en une ligne.

## Règle n°1 : tolérance zéro contre le "AI Slop"

- **Couleurs** : jamais de dégradé néon violet/bleu/cyan sur fond noir pur sans direction artistique justifiée. Jamais de gris neutre terne : teinte les gris en OKLCH ou assume une palette d'encres plates. Un dégradé diégétique (ciel, mer, sable) est autorisé ; un dégradé « SaaS » ne l'est pas.
- **Typographie** : jamais `Inter`/`Roboto` en titrage Display. **Deux familles par défaut ; 3 à 5 si chacune a un rôle réel** (marque, display, corps, données, manuscrite). La mono doit être chargée si utilisée. Un titre en SVG compte comme un rôle display, pas comme une fonte de texte.
- **Layouts** : pas de hero centré + 3 cartes identiques. Casse la symétrie, varie les proportions et les densités. Une composition d'affiche tient par une grille stricte sous le désordre apparent.
- **Copy** : pas de « Propulsez votre productivité », « Next-gen AI platform », ni Lorem ipsum. Du contenu précis, crédible, orienté métier. Pour un événement : dates, lieu, prix, conditions, inclus/option — littéraux.
- **Composants** : pas d'emojis décoratifs en UI pro, pas de boutons morts, pas de fausses captures floues quand une micro-UI réelle est possible.
- **Mouvement** : pas de 3D gratuite, pas de scroll hijack, pas de shader qui tourne hors écran, pas d'animation qui retarde la lecture. Un moment fort, quelques secondaires, le reste en feedback. Les objets physiques (palettes, pile, billet, passeport) sont des moments forts, pas du décor permanent.
- **Diversité** : **un système de signature de 3 à 5 dispositifs récurrents** (matière, découpe, couleur, interaction), pas un gimmick isolé. Une décision inattendue minimum. Pas de bleu par défaut. Ne réutilise pas le même archétype deux fois de suite si le contexte diffère.

---

## Phase 0 — Cadrage & audit de l'existant (obligatoire en scope M/L)

Avant de choisir une direction :

1. **Lis le projet** : framework, version de Tailwind, design system, composants existants, fonts, assets, conventions de nommage, tests.
2. **Respecte la marque** : couleurs, logo, ton, contraintes légales. Une refonte ne doit pas effacer l'identité sans raison.
3. **Brief minimal** (5 questions max, ou déduis par défaut) : audience, objectif principal, ton, contenu disponible, contraintes techniques.
4. **Si le brief est ambigu** : propose 3 directions en une phrase chacune (archétype + typo + accent + signature), fais choisir, puis engage-toi.
5. **Inventaire matière** : logo vectoriel, photos (droits, résolution, recadrages), vidéo, fontes de marque, ton de voix, contenus légaux. Une DA d'affiche sans photos ni vidéo est un mensonge : si la matière manque, propose une direction graphique qui n'en dépend pas.

Détails et grilles de décision : `references/process-and-brief.md`.

## Phase 0.5 — Concept & monde (obligatoire pour un site-concept)

Avant toute maquette, produis un mini-dossier de concept :

1. **Phrase-concept** : « Ce site est le comptoir d'embarquement de X » — un monde, pas un thème.
2. **Lexique** : 10–15 termes du monde (vol, siège, visa, passeport, embarquement).
3. **Table objet → fonction** : quel objet porte quelle fonction (boarding pass → tarifs, passeport → line-up, tableau → infos + compte à rebours).
4. **3–5 dispositifs signature** : découpe, tampon, rotation, papier, palette — réutilisables sur toutes les sections.
5. **Garde-fous** : dates, prix, lieu, FAQ, légal restent littéraux ; la métaphore ne doit jamais coûter une compréhension.

Tests : sans les photos et les titres, le concept tient-il ? Un utilisateur pressé comprend-il la fonction sans décoder la métaphore ? Détails : `references/event-and-campaign-pages.md`.

## Phase 1 — Diagnostic & direction artistique

Identifie le type de projet :

- **Type A — Site vitrine / landing / portfolio / éditorial / événement** → `references/layout-and-composition.md` + `references/media-and-visuals.md`. Pour un événement ou une campagne, ajoute `references/event-and-campaign-pages.md`.
- **Type B — Web app / SaaS / dashboard / outil métier** → `references/product-ui-and-apps.md`.
- **Type C — Hybride (marketing + démo produit)** → combine les deux.

Puis fixe explicitement :

1. **L'archétype** (un seul) : Editorial/Swiss, Precision Technical Dark, Warm Tactile, Spatial/Immersive, Neo-Brutalist, **Pop Poster / Événementiel**. Justifie en une ligne par le contexte, pas par la mode. Le Pop Poster couvre festival, concert, expo, food, merch, culture : encres plates, découpes, matière imprimée, objets diégétiques.
2. **Le système typographique par rôles** : marque/display + corps (+ données/mono + manuscrite si utile). 2 familles par défaut ; 3 à 5 si chaque rôle est réellement utilisé. Détails dans `references/typography-and-color.md`.
3. **La palette** : OKLCH dual-theme par défaut ; pour un Pop Poster, 4–6 encres plates + papier + encre, mono-thème assumé. 60 % surface, 30 % structure, 10 % accent. Vérifie **chaque paire encre/fond** avec `node scripts/check-contrast.mjs`.
4. **La signature motion** : un moment fort, 2–3 mouvements secondaires, le reste en micro-feedback. Choisis la couche (CSS/WAAPI, Motion, GSAP/Lenis, Canvas 2D, Three/R3F, shader) dans `references/animation-direction.md`. Pour un site-concept, la signature peut être un **objet physique** (palette, pile, billet, passeport) : `references/animation-2d.md`.

## Phase 2 — Architecture des tokens

- Tailwind CSS v4. Le starter `assets/design-tokens.css` est un **entrypoint complet** : en projet neuf, il remplace ta feuille Tailwind ; en projet existant, fusionne les blocs et retire la première ligne. Pour un Pop Poster, ajoute `assets/poster-tokens.css` (encres plates, découpes, rotations, durées d'objet) au lieu de forcer OKLCH.
- Vérifie immédiatement : `npm run check:contrast` (ou `node scripts/check-contrast.mjs [--file assets/poster-tokens.css]`).
- Thème : `[data-theme="light"|"dark"]` fait foi pour un produit. Un site d'événement/campagne peut être **mono-thème** : déclare `color-scheme`, pas de toggle, et justifie-le en une ligne. Détails : `references/theming-and-platform.md`.
- Définis les échelles fluides (`clamp()`), les courbes et les durées (`--duration-*`) avant les composants.
- Ne jamais utiliser un emoji comme icône fonctionnelle.
- Occuper l'espace : éviter les zones vides involontaires, surtout dans un hero ou une section pleine hauteur.

## Phase 3 — Structure, grille, typographie, responsive

- Construis la hiérarchie typographique, l'alignement de grille et le rythme vertical (multiples de 4/8 px).
- `min-h-dvh` (jamais `100vh`), `@container` pour les composants modulaires.
- Teste **375 / 768 / 1440** : la tablette n'est pas un mobile étiré. Détails : `references/layout-and-composition.md`.
- Pop Poster : composition d'affiche (lockup, collage, bandeaux d'info, champs de couleur), rotations déterministes, `overflow-x: clip` sur les sections qui débordent. Détails : `references/layout-and-composition.md`.
- Web app : App Shell (`h-dvh`, sidebar rétractable, scroll indépendant, clavier). Détails : `references/product-ui-and-apps.md`.

## Phase 4 — Craft, médias, mouvement, états

Applique `references/motion-physics.md`, `references/architecture-and-craft.md`, et selon le besoin `references/animation-direction.md`, `references/animation-2d.md`, `references/animation-3d-shaders.md` :

- Courbes Expo/Quint Out ou springs `motion/react` (jamais `ease-in-out`).
- **Choisis la couche** : CSS/WAAPI pour le feedback, Motion pour l'orchestration, GSAP/Lenis pour les timelines et le scroll narratif, Canvas 2D pour les particules, Three/R3F pour la 3D, raw WebGL pour un shader plein écran. Pas de librairie lourde pour un fade.
- **Objets physiques** (Pop Poster) : split-flap, pile de cartes, billet perforé, passeport à pages, tampon. Machine à états (`is-attente`/`is-pile`/`is-pose`/`is-choisie`), WAAPI + `IntersectionObserver`, tap sur tactile, interruptible, `dl.sr-only` + visuel `aria-hidden`. Détails et patterns : `references/animation-2d.md` + `assets/poster-patterns.js`.
- **Budget motion** : un moment fort, 2–3 secondaires, le reste en micro-feedback. Une scène 3D/shaders par page. Un loader n'est pas un moment fort : c'est une ouverture, 2,5 s maximum, toujours skippable. Détails : `references/animation-direction.md`.
- **Scroll** : jamais de hijack. Lenis peut adoucir, pas remplacer la molette. Contenu lisible sans JS. Les sections scrollées à `--course` (billets, passeport) ont une version statique mobile/reduced-motion.
- **GSAP** : lis `references/gsap/README.md`. Timelines, ScrollTrigger, SplitText, Flip, Draggable/Inertia, DrawSVG, MotionPath, CustomEase. Tous les plugins sont gratuits (3.13+). Cleanup `useGSAP`/`gsap.context`, scope, `gsap.matchMedia` pour reduced-motion, `pinType: "transform"` si le pin crée du CLS.
- **3D/shaders** : DPR ≤ 2, pause hors écran, fallback CSS/poster, `aria-label`, une frame statique en reduced-motion, `webglcontextlost` géré.
- **Canvas 2D** : DPR ≤ 2, pause via `IntersectionObserver` + `visibilitychange`, fallback DOM.
- Rayons concentriques : `inner = outer - padding - border`, par coin si le padding est asymétrique. Un langage de **découpes** (`clip-path`) remplace les rayons : varie par variantes tokenisées, pas au hasard.
- États complets : `:hover`, `:active`, `:focus-visible`, `disabled`, `loading` (sans saut de largeur), `empty`, `error`.
- Zéro CLS : ratios média, `scrollbar-gutter: stable`, métriques de fontes.
- `MotionProvider` + `useReducedMotion` ; fallback `@media (scripting: none)`.
- Images, scrims, SVG, **textures imprimées (grain, trame, misregistration, découpe)**, **titres en SVG (texte réel + `sr-only`)**, glassmorphism, WebGL : `references/media-and-visuals.md`.
- Vidéo hero : poster, `muted` + `playsinline`, pause, variantes AV1/HEVC/H264 et portrait/paysage, `preload="none"` puis démarrage après le loader. Détails : `references/media-and-visuals.md`.
- Performance, images, fontes, JS : `references/performance-and-quality.md`.
- Accessibilité profonde : `references/accessibility.md` — y compris titres-image, split-flap, loader et parité tap/hover.
- SEO, métadonnées, sémantique, i18n/RTL, **JSON-LD Event/Festival** : `references/seo-and-semantics.md`.
- Copy, microcopy, erreurs, CTA, **voix d'événement et microcopy diégétique** : `references/copywriting.md`.
- Stack : un site de contenu/campagne part sur **Astro + CSS scoped + vanilla/WAAPI** (îlots interactifs), pas sur React par défaut. Matrice et patterns : `references/stack-astro-vanilla.md`.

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
   - Les deux thèmes sont lisibles ; aucun flash de thème au chargement. En mono-thème, `color-scheme` est déclaré et le choix est justifié.
   - 320 px, 768 px et 1440 px sans overflow, y compris avec rotations, découpes et débords contrôlés.
   - Copy réelle, aucun placeholder, aucune image cassée. Dates, prix, lieu et conditions littéraux.
   - Animation : 60 fps desktop, INP < 200 ms, aucun scroll hijack, bouton pause pour toute scène continue, loader skippable et ≤ 2,5 s.
   - Canvas/3D : `aria-label` + fallback, pause hors écran, frame statique en reduced-motion, `webglcontextlost` géré.
   - Vidéo : poster, `playsinline`, pause, variantes de codec et de cadrage, pas de son surprise.
   - Titres en SVG/images : texte réel présent (`sr-only` ou visible), `aria-hidden` sur le décor, `h1` lisible.
   - Polices : ≤ 2 preloads, ≤ 6 fichiers réellement utilisés ; `font-display: swap` et fallback métrique.
   - `prefers-reduced-motion` respecté ; contenu visible sans JS.
   - Test d'affiche : capture en niveaux de gris, test à 5 secondes, zoom 200 %.

---

## Index des ressources

- **Process, brief, concept, scope, definition of done** → `references/process-and-brief.md`
- **Événements, festivals, campagnes : anatomie, billetterie, cycle, JSON-LD** → `references/event-and-campaign-pages.md`
- **Grilles, heroes, bento, affiche/collage, arc narratif, footers, responsive** → `references/layout-and-composition.md`
- **Web apps, dashboards, data tables, Cmd+K, dataviz** → `references/product-ui-and-apps.md`
- **Photos, scrims, SVG, titres-image, textures print, glassmorphism, WebGL, sourcing, vidéo** → `references/media-and-visuals.md`
- **OKLCH, rôles typographiques, palettes d'affiche, chargement des fontes** → `references/typography-and-color.md`
- **Mouvement UI, `motion/react`, CSS moderne** → `references/motion-physics.md`
- **Direction, chorégraphie, budget motion, loader, son** → `references/animation-direction.md`
- **Animation 2D : scroll, texte, SVG, objets physiques, Canvas, GSAP/Lenis, transitions** → `references/animation-2d.md`
- **3D, Three/R3F, GLSL, postprocessing, pipeline assets** → `references/animation-3d-shaders.md`
- **Craft : détails optiques, découpes, papier, rayons, CLS, couches, no-JS** → `references/architecture-and-craft.md`
- **Performance, Core Web Vitals, images, fontes, JS, vidéo** → `references/performance-and-quality.md`
- **SEO, métadonnées, JSON-LD Event, sémantique, i18n/RTL** → `references/seo-and-semantics.md`
- **Copywriting, microcopy, événement, preuve** → `references/copywriting.md`
- **Accessibilité, formulaires, focus, WCAG 2.2, titres-image** → `references/accessibility.md`
- **Thèmes, toggle, frameworks, Tailwind v3** → `references/theming-and-platform.md`
- **Astro, îlots, vanilla/WAAPI, contrat CSS↔JS, décision de stack** → `references/stack-astro-vanilla.md`
- **Tokens CSS Tailwind v4 (AA, light + dark)** → `assets/design-tokens.css`
- **Tokens Pop Poster (encres plates, découpes, rotations, AA par champ)** → `assets/poster-tokens.css`
- **Composants UI React de référence** → `assets/craft-patterns.tsx`
- **Patterns animation (magnetic, tilt, parallax, shader canvas)** → `assets/animation-patterns.tsx`
- **Patterns GSAP React (SplitText, pin, Flip, drag, DrawSVG)** → `assets/gsap-patterns.tsx`
- **Patterns objets vanilla (split-flap, pile, countdown)** → `assets/poster-patterns.js`
- **Shaders GLSL prêts à adapter** → `assets/shaders/` (`flow.frag`, `grain.frag`, `fresnel.*`, `displacement.vert`)
- **Golden paths UI** → `examples/landing.html` et `examples/app-shell.html`
- **Golden path événement / affiche** → `examples/poster-page.html`
- **Golden path animation 2D/shaders** → `examples/motion-lab.html`
- **Golden path 3D Three.js** → `examples/three-scene.html`
- **Golden path GSAP (timeline, pin, Flip, drag, SVG)** → `examples/gsap-lab.html`
