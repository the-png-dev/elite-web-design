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

### 2.1 Typographie-image (titres en SVG)

Un titre découpé, c'est un **rôle display**, pas une image décorative. Utilise-le pour un nom d'événement, une édition, un wordmark — jamais pour du contenu CMS ou un paragraphe.

**Recette**

1. Vectorise le titre (une lettre = un `<path>` ou un `<g>`), `viewBox` propre, `fill: currentColor`.
2. Le texte réel reste dans le DOM : `<h1><span class="sr-only">Nom complet</span><svg aria-hidden="true">…</svg></h1>`.
3. Pour un logo seul, `role="img"` + `aria-label` sur le SVG ; pour un titre de section, `aria-hidden` + texte `sr-only`.
4. Anime les lettres avec `transform`/`opacity` (masque, translation, rotation légère), `transform-box: fill-box`, stagger court. En reduced-motion, rends l'état final.
5. Prévois un fallback : si le SVG ne charge pas, le `sr-only` reste lisible ; si la fonte display est disponible, un titre texte ombré peut suffire.

**Limites**

- Le texte n'est ni sélectionnable ni traduisible : re-outline par langue, ou garde un titre texte pour l'i18n.
- Poids : 15–25 Ko par titre. Au-delà, repasse en fonte + `clip-path`.
- Pas de titre-image pour une information critique (prix, date, lieu) : garde du texte réel visible.
- Un `h1` uniquement en SVG est fragile pour le SEO : garde une vraie chaîne dans le `h1` ou dans un `sr-only`.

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

### Vidéo hero cinématique

Pour un hero vidéo qui porte la DA (festival, lieu, produit en mouvement) :

```html
<video muted loop playsinline preload="none" aria-hidden="true"
       disablepictureinpicture disableremoteplayback
       poster="/hero-16x9.webp">
  <source src="/hero-1080-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="/hero-1080-hevc.mp4" type='video/mp4; codecs="hvc1.1.6.L120.B0"'>
  <source src="/hero-900-h264.mp4" type='video/mp4; codecs="avc1.640028"'>
</video>
```

- **Échelle de codecs** : AV1 → HEVC → H.264. Le navigateur prend le premier qu'il sait lire.
- **Art direction** : un poster `<picture>` portrait/paysage, et si besoin deux montages vidéo (9:16 / 16:9) choisis par `matchMedia("(orientation: portrait)")`.
- **Démarrage** : `preload="none"`, puis `video.play().catch(() => {})` après le loader / à l'`IntersectionObserver`. Jamais de `play()` qui bloque le rendu.
- **Pause** : hors écran (`IntersectionObserver`) et sur `visibilitychange`. Respecte `prefers-reduced-motion` : affiche le poster, ne joue pas.
- **Budget** : 6–10 s en boucle, 720p portrait / 1080p paysage, 2–4 Mo maximum pour le hero, pas d'audio. Un poster LQIP couvre le premier paint.
- **A11y** : `aria-hidden` si purement décoratif, pas de parole sans sous-titres, bouton pause visible si la vidéo dure plus de 5 s.

---

## 6. Grain, Textures & Détails

- Grain SVG (`feTurbulence`) à `opacity: 0.02–0.035`, `pointer-events: none`, jamais au-dessus d'un texte interactif.
- `mix-blend-mode` avec parcimonie : vérifie le contraste réel, pas seulement la capture.
- Les dégradés de surface restent subtils : un fond qui « respire » ne doit pas créer de banding.
- Les ombres doivent être cohérentes avec une source de lumière : une seule direction par page.

### Textures d'impression (Pop Poster)

Une affiche n'est pas un dégradé : c'est de l'encre sur du papier. Ajoute **une** matière dominante, pas cinq.

| Texture | Recette | Garde-fou |
|---|---|---|
| **Grain papier** | `feTurbulence` en overlay ou PNG tiling, opacité 0.025–0.04 | `pointer-events: none`, jamais sur un champ de saisie |
| **Trame / halftone** | `radial-gradient(circle, var(--ink) 0.8px, transparent 1px) 0 0 / 3px 3px` en `mask` ou fond d'un aplat | Réserve aux aplats décoratifs ; le texte garde un fond net |
| **Misregistration** | Deux copies décalées de 1–2 px, `mix-blend-mode: multiply`, couleurs complémentaires | Décoratif uniquement ; ne dégrade pas la lisibilité |
| **Découpe / die-cut** | `clip-path` irrégulier + bord papier (`filter: drop-shadow(0 0 0 var(--paper))` ou double wrapper) | Le focus ring reste visible ; cible ≥ 44 px |
| **Perforation** | `radial-gradient` répété en bord de billet, ou `border-image` | Purement décoratif ; pas de zone cliquable dessus |
| **Sticker** | Rotation déterministe, ombre papier, bord blanc | 3 rotations max, pas sur du texte long |

- La texture ne remplace pas la hiérarchie : une affiche lisible en niveaux de gris fonctionne.
- Vérifie le contraste **après** texture : un grain à 0.04 peut faire passer un texte limite sous AA.
- Pas de texture plein écran qui scrolle : coût GPU et lisibilité.
