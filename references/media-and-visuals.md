# Photographie, SVG sur Mesure, Glassmorphism & WebGL

La qualité visuelle d'un site dépend autant du traitement de ses images, vecteurs et textures que de sa typographie.

---

## 1. Photographie & Lisibilité Typographique
Ne pose **jamais** du texte blanc directement sur une photo brute : la luminosité d'une image varie imprévisiblement.

### Scrims Dégradés Multi-Stops (Invisible mais infaillible)
Au lieu d'un voile noir uniforme `bg-black/50` qui ternit toute la photo, utilise un dégradé progressif multi-stops uniquement là où se trouve le texte :
```css
/* Texte posé en bas d'une image */
background: linear-gradient(
  to top,
  oklch(0.1 0.01 250 / 0.88) 0%,
  oklch(0.1 0.01 250 / 0.52) 38%,
  oklch(0.1 0.01 250 / 0.12) 70%,
  transparent 100%
);
```
- **Ratios d'aspect cohérents** : Force toujours un ratio (`aspect-[16/10]`, `aspect-[4/5]` éditorial, `aspect-square`) avec `object-cover`.
- **Protection des visages** : Utilise `object-[50%_25%]` (`object-top` ajusté) sur les portraits pour ne jamais couper le haut des têtes.
- **Transitions d'image** : Un zoom imperceptible au survol sur les cartes éditoriales (`scale-[1.03]` avec `duration-700 ease-expo-out`) donne une sensation luxueuse.
- **LCP (Performance)** : L'image principale du Hero doit avoir `fetchpriority="high"` et `loading="eager"` (jamais `loading="lazy"` au-dessus de la ligne de flottaison).

---

## 2. SVG sur Mesure & Cohérence Iconographique
1. **Cohérence d'épaisseur (`stroke-width`)** :
   - Associe le poids de tes icônes à celui de ta police : texte `Regular/Medium` → icônes `1.5px` (`strokeWidth={1.5}` dans Lucide / Phosphor). Jamais du `2.5px` épais à côté d'une typo fine.
2. **Illustrations Vectorielles & Diagrammes Techniques** :
   - Crée des schémas d'architecture, flux animés (`stroke-dasharray` + `stroke-dashoffset`), ou grilles isométriques directement en **SVG inline propres** stylisés avec les variables CSS (`stroke="var(--border-strong)"`). Avantage : netteté Retina infinie, poids < 3 Ko, et adaptation instantanée Light/Dark mode !
3. **Favicon & Brand Mark SVG** : Toujours inclure un logo géométrique vectoriel net (même minimaliste) plutôt que du texte brut seul dans la navbar.

---

## 3. Glassmorphism Juste (vs Amateur)
Le glassmorphism est catastrophique s'il est appliqué sur toutes les cartes.
- **Où l'utiliser uniquement** : Navbars flottantes au scroll, barres d'outils contextuelles, Command Palette (`Cmd+K`), Popovers et Toasts qui passent *par-dessus* du contenu.
- **La recette exacte** :
  - Fond semi-transparent (ex: `oklch(0.16 0.015 250 / 0.72)` en dark ou `oklch(0.99 0.005 85 / 0.78)` en light).
  - Flou + boost de saturation pour éviter l'effet boueux grisâtre : `backdrop-filter: blur(16px) saturate(160%);`.
  - Bordure hairline spéculaire : `1px solid oklch(1 0 0 / 0.12)` (dark) ou `oklch(0 0 0 / 0.08)` (light).

---

## 4. WebGL, Three.js & Shaders (Sobriété et Performance)
Réserve la 3D et les shaders aux projets immersifs/créatifs où cela renforce le propos (pas sur un CRM comptable).
Si tu intègres un Canvas WebGL / Three.js / Shader GLSL :
1. **Budget GPU strict** : Plafonne le `devicePixelRatio` à `Math.min(window.devicePixelRatio, 2)` (jamais 3x/4x sur mobile).
2. **Pause hors écran** : Utilise un `IntersectionObserver` pour stopper `requestAnimationFrame` dès que le canvas sort du viewport.
3. **Non-bloquant** : Charge la scène 3D en `dynamic import` / lazy chunk avec un fond CSS dégradé ou SVG déjà visible immédiatement (`t = 0ms`) pour ne pas dégrader le LCP.
4. **Accessibilité** : Si `prefers-reduced-motion: reduce` est actif, rends une frame statique élégante et coupe l'animation continue.

Pour la scène complète, les shaders GLSL, le pipeline d'assets et les budgets GPU, voir `animation-3d-shaders.md`. Pour les patterns React (ShaderCanvas, pause, fallback), voir `assets/animation-patterns.tsx`.

---

## 5. Sourcing, Licences & Placeholders

- **Sources** : Unsplash, Pexels, assets client. Vérifie la licence et **self-host** l'image ; ne hotlink jamais une URL externe en production.
- **Crédit** : garde la trace du photographe/studio, même quand la licence ne l'exige pas.
- **Alt** : décris ce que l'image apporte, pas « photo de bureau ». Décoratif → `alt=""`.
- **Placeholder** : couleur dominante, LQIP ou blurhash. Réserve toujours le ratio pour éviter le CLS.
- **Art direction** : `<picture>` + `media` pour recadrer entre mobile et desktop.
- **Screenshots produit** : code une micro-UI réelle plutôt qu'une capture floue.
- **Logos clients** : monochromes, avec autorisation. Pas de faux logo.
- **Vidéo** : poster obligatoire, `muted` + `playsinline` en autoplay, bouton pause, sous-titres si parole.
- **Poids** : hero < 200 Ko, images de contenu < 120 Ko, AVIF/WebP.

```html
<picture>
  <source media="(min-width: 768px)" srcset="/hero-wide.avif" />
  <img src="/hero-square.avif" alt="…" width="1200" height="900" loading="eager" />
</picture>
```

---

## 6. Grain, Textures & Détails

- Grain SVG (`feTurbulence`) à `opacity: 0.02–0.035`, `pointer-events: none`, jamais au-dessus d'un texte interactif.
- `mix-blend-mode` avec parcimonie : vérifie le contraste réel, pas seulement la capture.
- Les dégradés de surface restent subtils : un fond qui « respire » ne doit pas créer de banding.
- Les ombres doivent être cohérentes avec une source de lumière : une seule direction par page.
