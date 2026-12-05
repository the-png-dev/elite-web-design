# Changelog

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
