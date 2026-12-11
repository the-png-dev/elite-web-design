# Changelog

## 4.3.0 — 2026-12-11

### Ajouté — sites d'événement, campagnes & archétype Pop Poster

- **6e archétype `Pop Poster / Événementiel`** : encres plates, découpes, matière imprimée, objets diégétiques, DoD dédiée (test à 5 s, niveaux de gris, 320 px, AA par champ).
- **Phase 0.5 — Concept & monde** : phrase-concept, lexique, table objet → fonction, 3–5 dispositifs signature, garde-fous (prix/dates/lieux littéraux). Appliquée dans `SKILL.md` et `references/process-and-brief.md`.
- **`references/event-and-campaign-pages.md`** : anatomie complète (hero, board, billetterie, line-up, programme, galerie, FAQ, last call, newsletter), cycle de campagne, états sold out, JSON-LD Event, contenus à exiger, checklist.
- **`references/stack-astro-vanilla.md`** : matrice de décision (Astro vs Next), îlots, scripts vanilla, contrat CSS↔JS (`--pages`, `--course`), Lenis, budget.
- **`assets/poster-tokens.css`** : palette d'affiche AA, rôles typographiques, `clip-path` tokenisés, rotations, ombres papier, textures, durées d'objet, bloc `@contrast-pairs`.
- **`assets/poster-patterns.js`** : `initBoard` (split-flap), `initCardPile` (distribution + tap), `initCountdown` — vanilla, reduced-motion, cleanup.
- **`examples/poster-page.html`** : golden path événement complet (board, billets, passeport, pile, programme, FAQ, newsletter, JSON-LD), testé 390/1440 sans overflow ni erreur console.

### Modifié — direction, typographie, médias, mouvement

- **Typographie par rôles** : 2 familles par défaut, 3–5 pour un Pop Poster (marque, display, corps, données, manuscrite), ≤ 6 fichiers, ≤ 2 preloads. Remplace la règle « 2–3 familles ».
- **Palette** : OKLCH dual-theme par défaut ; encres plates mono-thème pour l'affiche. AA calculé **par paire encre/fond** (le blanc sur rose/bleu moyen échoue souvent).
- **Titres en SVG** : texte réel + `sr-only`, `aria-hidden` sur le décor, `h1` lisible, limites i18n/poids/SEO. L'exception est intégrée à `seo-and-semantics.md`.
- **Textures print** : grain, trame, misregistration, die-cut, perforation, sticker, avec garde-fous de contraste et de performance.
- **Vidéo hero** : échelle AV1 → HEVC → H.264, poster portrait/paysage, `preload="none"`, démarrage après loader, pause, reduced-motion, budget 2–4 Mo.
- **Objets physiques** : split-flap, pile, billet, passeport, tampon — machine à états, WAAPI, tap tactile, `dl.sr-only`, version statique.
- **Loader** : Act 0, ≤ 2,5 s, toujours skippable, verrou de scroll libéré, no-JS, reduced-motion, pas de faux pourcentage.
- **Composition d'affiche** : lockup, collage, champs de couleur, board, règles de débord/rotation.
- **Craft** : découpes tokenisées, rotations déterministes, matière imprimée, focus ring sur objets clipés.
- **Copy événementiel** : voix, logistique littérale, tiers, FAQ, urgence honnête, microcopy diégétique, honeypot.
- **A11y** : titres-image, split-flap, loader, marquee, parité tap/hover, objets rotationnés.
- **SEO** : JSON-LD `Event`/`MusicEvent`/`Festival`, cycle de campagne, hreflang `x-default`.
- **Performance** : budget fontes par rôles, vidéo, textures.

### Modifié — outillage

- `scripts/check-contrast.mjs` : parse `oklch`, hex et `rgb()`, gère l'alpha, lit les blocs `@contrast-pairs`, vérifie `design-tokens.css` **et** `poster-tokens.css` par défaut, sortie JSON multi-fichiers.
- `scripts/audit-ui.mjs` : nouveaux contrôles — titres sans texte réel, vidéos (poster/playsinline/nom), loader sans bouton passer, scroll verrouillé, budget de familles de fontes.
- `scripts/validate-skill.mjs` : nouveaux fichiers requis.
- `README.md`, `README.en.md`, `examples/README.md` : documentent l'archétype, la stack Astro, le golden path et les nouvelles commandes.

## 4.2.0 — 2026-12-05

### Ajouté — intégration GSAP officielle

- `references/gsap/` : les 8 skills officiels **greensock/gsap-skills** intégrés (vendored) sous licence MIT (core, timeline, ScrollTrigger, plugins, utils, React, performance, frameworks), avec index, licence et note d'attribution.
- `assets/gsap-patterns.tsx` : `SplitHeading` (SplitText), `PinnedStory` (ScrollTrigger pin), `FlipGrid`, `DraggableCards` (Draggable + Inertia), `SvgDraw` (DrawSVG). Cleanup `useGSAP`, `gsap.matchMedia`, reduced-motion.
- `examples/gsap-lab.html` : démo autonome GSAP 3.13 via CDN — SplitText, ScrollTrigger pin horizontal, Flip, Draggable + Inertia, DrawSVG, MotionPath, ScrambleText, contrôles clavier.
- `pinType: "transform"` documenté et utilisé pour éviter le CLS de pin.
- `SKILL.md`, README FR/EN, index, validate-skill et versions mis à jour.

## 4.1.0 — 2026-12-05

### Ajouté — spécialisation animation

- `references/animation-direction.md` : chorégraphie, budget motion, langage par archétype, storyboard, son, accessibilité.
- `references/animation-2d.md` : CSS/WAAPI, scroll-driven, texte kinétique, SVG, Canvas 2D, GSAP + Lenis, View Transitions, curseur/magnétisme, marquee, Lottie/Rive.
- `references/animation-3d-shaders.md` : Three.js, React Three Fiber, GLSL, postprocessing, pipeline GLB/DRACO/KTX2, budgets GPU, context loss.
- `assets/animation-patterns.tsx` : `Magnetic`, `TiltCard`, `Parallax`, `Marquee`, `ShaderCanvas` (WebGL brut, DPR ≤ 2, pause, fallback).
- `assets/shaders/` : `flow.frag`, `grain.frag`, `fresnel.vert/frag`, `displacement.vert`, `noise.glsl`.
- `examples/motion-lab.html` : démo shader + Canvas 2D + CSS 3D + scroll narratif + SVG + bouton pause + reduced-motion.
- `examples/three-scene.html` : scène Three.js (tore noué, shader fresnel, particules, bloom, OrbitControls, contrôles clavier, pause, fallback WebGL).
- Tokens de durée `--duration-*` + classes `duration-instant/fast/base/slow/reveal/cinematic`.
- `animation-3d-shaders.md` : section instancing/particules GPU, physique, GLTF/squelette, textures vidéo, raymarching, WebGPU, tests 3D.

### Modifié

- `SKILL.md` : rôle Motion Director, scope animation, Phase 4 (couches, budget, 3D/shaders), Phase 5 (FPS/INP, canvas, context loss), index.
- `motion-physics.md` : table de routage vers les trois références d'animation, budget motion.
- README FR/EN : section animation, structure, dépendances optionnelles.
- `validate-skill.mjs` : nouveaux fichiers requis.

## 4.0.0 — 2026-12-05

### Corrigé

- **Tokens WCAG AA** : `ink-muted`, accent et couleurs sémantiques recalibrés ; toutes les paires texte/fond passent 4.5:1.
- **Accent par défaut** : ambre (`H=45`) au lieu du bleu (`H=255`), pour éviter le clone Linear par défaut ; le bleu reste disponible et doit être justifié.
- **Variant `dark:`** : aligné sur `[data-theme]` et `prefers-color-scheme` via `@custom-variant`.
- **Typographie** : `line-height` et `letter-spacing` compagnons ajoutés aux tokens `text-*`.
- **Fontes** : tokens `--font-display/sans/mono` exposés ; `font-display`, `font-sans`, `font-mono` générés.
- **Rayons** : tokens `--radius-*` exposés (`rounded-outer`, `rounded-inner`) ; formule documentée avec bordure.
- **Accordéon** : état ouvert + `overflow: hidden` sur l'enfant.
- **SpotlightCard** : halo thémé via `--spotlight`, visible en clair et en sombre.
- **Motion** : `MotionProvider`, `useReducedMotion`, fallback `@media (scripting: none)`.
- **Audit** : axe-core, scroll-through, 3 viewports, 2 thèmes, reduced-motion, 24/44 px, LCP/CLS, focus, rapport JSON.
- **Contraste** : script `check-contrast.mjs` + CI.
- **Documentation** : affirmations corrigées (contraste réellement testé, installations Claude Code/Cursor).

### Ajouté

- `references/process-and-brief.md`, `performance-and-quality.md`, `seo-and-semantics.md`, `copywriting.md`, `accessibility.md`, `theming-and-platform.md`.
- `examples/landing.html` et `examples/app-shell.html` (golden paths autonomes).
- `ThemeScript`, `ThemeToggle`, `Field`, `EmptyState`, `Skeleton` dans `craft-patterns.tsx`.
- `LICENSE` MIT, `package.json`, CI, `scripts/validate-skill.mjs`, `scripts/sync-install.sh`, `README.en.md`.
- Scope S/M/L, Phase 0 d'audit de l'existant, invariants vs heuristiques, règle de diversité, « quand ne pas utiliser », definition of done.

### Modifié

- `SKILL.md` restructuré, `product-ui-and-apps.md` enrichi (Cmd+K, tables, dataviz), `layout-and-composition.md` (responsive tablette), `media-and-visuals.md` (sourcing, licences, alt), `architecture-and-craft.md` (rayons, z-index, no-JS).
