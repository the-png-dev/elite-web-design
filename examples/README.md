# Golden paths

Six pages complètes, sans build, qui montrent le niveau attendu :

- `landing.html` — landing éditoriale (papier chaud, serif, index de projets, footer wordmark).
- `app-shell.html` — dashboard Precision Technical Dark (sidebar, KPI, table, Cmd+K).
- `poster-page.html` — événement / affiche (board split-flap, billets, passeport, pile, FAQ, newsletter, 390/1440).
- `motion-lab.html` — laboratoire de mouvement (shader WebGL, Canvas 2D, CSS 3D, scroll narratif, SVG, pause, reduced-motion).
- `three-scene.html` — scène Three.js (tore noué, shader fresnel, particules, bloom, OrbitControls, clavier, pause, fallback WebGL).
- `gsap-lab.html` — laboratoire GSAP (SplitText, ScrollTrigger pin, Flip, Draggable + Inertia, DrawSVG, MotionPath, ScrambleText).

## Pourquoi du HTML/CSS vanilla ?

Les exemples doivent s'ouvrir dans un navigateur, hors ligne, sans `npm install`. Ils utilisent les **mêmes tokens** que `assets/design-tokens.css` et les mêmes principes que les composants React. En production, transpose les classes en Tailwind v4 (`bg-surface-1`, `text-ink-muted`, `rounded-outer`, etc.).

## Ce qu'ils démontrent

- Hiérarchie typographique, grille, espace négatif.
- Tokens light/dark, `color-scheme`, toggle persistant, anti-FOUC.
- Révélations au scroll avec `prefers-reduced-motion` et fallback no-JS.
- Table de données lisible, alignement des chiffres, focus visible.
- Cmd+K natif (`<dialog>`), navigation clavier.
- Shader WebGL brut, Canvas 2D, CSS 3D, scène Three.js, bloom, particules.
- GSAP : SplitText, ScrollTrigger pin, Flip, Draggable + Inertia, DrawSVG, MotionPath.
- Pop Poster : encres plates, découpes, board split-flap, billets, passeport, pile de cartes, AA par champ.
- Pause, contrôles clavier, fallback WebGL, budgets DPR/draw calls.
- Copy réelle, états vides, preuves concrètes.
- Responsive 390 / 768 / 1440.

## Limites assumées

- Ce sont des références statiques, pas des templates de production.
- Les images sont des SVG/CSS ; remplace-les par tes assets.
- Le JS est volontairement minimal et non framework.
- `three-scene.html` charge Three.js via CDN (import map) ; en production, installe `three` et bundle-le.
