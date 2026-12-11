# Performance, Core Web Vitals & Qualité perçue

Un site « élite » qui met 4 s à afficher son hero n'est pas élite. La performance fait partie du design.

---

## 1. Budgets de référence

| Métrique | Cible | Seuil d'alerte |
|---|---|---|
| **LCP** | < 2,0 s | 2,5 s |
| **INP** | < 150 ms | 200 ms |
| **CLS** | < 0,05 | 0,1 |
| **JS initial** | < 120 Ko gzip | 180 Ko |
| **CSS initial** | < 60 Ko gzip | 100 Ko |
| **Fontes** | 2 fichiers max | 3 |
| **Images hero** | < 200 Ko | 350 Ko |

Mesure sur mobile réel ou Lighthouse mobile, pas sur ton MacBook en Wi-Fi.

---

## 2. Images

- Formats : **AVIF** puis **WebP**, fallback JPEG.
- Toujours `width` + `height` (ou ratio CSS) pour réserver la place.
- `srcset` + `sizes` réels, pas une seule taille téléchargée partout.
- Hero : `fetchpriority="high"` + `loading="eager"` ; le reste : `loading="lazy"` + `decoding="async"`.
- Jamais de lazy loading au-dessus de la ligne de flottaison.
- Placeholder : couleur dominante, LQIP ou blurhash. Pas de spinner qui décale la page.
- Art direction : `<picture>` + `media` pour recadrer entre mobile et desktop.

```html
<img
  src="/hero-1200.avif"
  srcset="/hero-640.avif 640w, /hero-1280.avif 1280w, /hero-1920.avif 1920w"
  sizes="(min-width: 1024px) 60vw, 100vw"
  width="1600" height="1000"
  alt="…"
  fetchpriority="high"
  decoding="async"
/>
```

---

## 3. Fontes

- **2 familles suffisent** pour un produit : Display + Body. Un Pop Poster peut en charger 3 à 5 **par rôles** (marque, display, corps, données, manuscrite) — avec un budget strict : ≤ 6 fichiers réellement utilisés, ≤ 2 preloads.
- Préfère une **variable font** : un fichier, plusieurs poids.
- Subset latin (ou latin-ext), self-host, `font-display: swap`.
- Preload uniquement les fontes du hero (1–2 fichiers max), pas les cinq.
- Évite le CLS de fonte avec `size-adjust`, `ascent-override`, `descent-override` sur la fallback locale.
- Une manuscrite ne se charge que si elle est visible ; un wordmark peut être un SVG, pas une fonte.

```css
@font-face {
  font-family: "Display";
  src: url("/fonts/display.woff2") format("woff2");
  font-weight: 400 800;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153;
}

@font-face {
  font-family: "Display Fallback";
  src: local("Georgia");
  size-adjust: 105%;
  ascent-override: 92%;
  descent-override: 22%;
}
```

### Vidéo

- Hero : 6–10 s en boucle, 720p portrait / 1080p paysage, **2–4 Mo maximum**, pas d'audio.
- Échelle de codecs AV1 → HEVC → H.264 ; poster `fetchpriority="high"` pour le premier paint.
- `preload="none"` + démarrage après le loader ou à l'entrée dans le viewport ; `play()` toujours avec `.catch()`.
- Pause hors écran et sur `visibilitychange` ; reduced-motion = poster seul.
- Une vidéo de fond ne doit jamais retarder le LCP : le poster est peint avant elle.

---

## 4. JavaScript

- Rendu serveur par défaut sur les pages marketing (SSR/SSG).
- `"use client"` seulement au niveau du composant interactif, pas de la page.
- `dynamic import()` pour : WebGL, éditeurs, charts lourds, cartes, vidéo, Cmd+K.
- Pas de librairie d'animation complète pour un seul fade : CSS d'abord.
- Third-party : analytics, chat, A/B test → `defer`, chargement après interaction ou consentement.
- Embeds (YouTube, maps, tweets) : façade statique cliquable, pas d'iframe au chargement.

---

## 5. CSS

- Tailwind v4 détecte les classes par scan : évite les classes construites dynamiquement (`bg-${color}-500`).
- Utilise `@container` plutôt que des media queries pour les composants réutilisables.
- `content-visibility: auto` sur les longues listes/sections hors écran, avec `contain-intrinsic-size` pour éviter les sauts.
- Pas de `filter: blur()` plein écran, pas de `backdrop-filter` sur des surfaces qui scrollent en permanence.
- `will-change` seulement pendant l'animation, retiré ensuite.
- Textures : une seule dominante par page. Grain 0.025–0.04 en overlay `pointer-events: none`, pas de `feTurbulence` animé plein écran, pas de trame sur une zone qui scrolle.

---

## 6. Mesure

```bash
# Lighthouse local (mobile)
npx lighthouse http://localhost:3000 --preset=desktop --view

# Audit du skill : LCP/CLS + axe + focus + reduced-motion
node scripts/audit-ui.mjs http://localhost:3000 /tmp/ui-audit
```

Collecte terrain (à intégrer dans le code) :

```js
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  const lcp = entries[entries.length - 1];
  navigator.sendBeacon("/analytics", JSON.stringify({ lcp: lcp.startTime }));
}).observe({ type: "largest-contentful-paint", buffered: true });

new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (!entry.hadRecentInput) {
      navigator.sendBeacon("/analytics", JSON.stringify({ cls: entry.value }));
    }
  }
}).observe({ type: "layout-shift", buffered: true });
```

---

## 7. Animation, INP & GPU

- **INP < 200 ms** : un handler de clic/pointeur doit rester sous ~50 ms. Pas de layout synchrone dans `pointermove`/`scroll`.
- **Boucles JS** : une seule boucle `requestAnimationFrame` par scène ; pas de `setInterval` pour animer. Pause hors écran et onglet caché.
- **Propriétés composited** : `transform`, `opacity`, `clip-path`. Un `filter`/`backdrop-filter` plein écran qui scrolle coûte cher.
- **Long tasks** : < 50 ms. Utilise `PerformanceObserver` sur `long-animation-frame` pour les détecter.
- **Canvas 2D** : DPR ≤ 2, redraw à 30–60 fps selon le contenu, pas de clear/redraw inutile.
- **3D** : < 100 draw calls desktop / < 50 mobile, < 1 M triangles desktop / < 300 k mobile, textures compressées, une scène par page.
- **Shaders** : compile au chargement, pas au premier scroll ; un plein écran < ~3 ms GPU.
- **Mémoire** : `will-change` retiré après animation, buffers/textures libérés au démontage.
- **Sections épinglées (GSAP pin)** : un pin fixed peut générer du CLS. Mesure ; si besoin, `pinType: "transform"` + `anticipatePin: 1`, ou remplace le pin par un sticky/transform.

```js
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.duration > 50) {
      navigator.sendBeacon("/analytics", JSON.stringify({
        longTask: entry.duration,
        attribution: entry.attribution?.[0]?.name,
      }));
    }
  }
}).observe({ type: "long-animation-frame", buffered: true });
```

---

## 8. Checklist avant livraison

- [ ] LCP < 2,5 s sur mobile Lighthouse.
- [ ] CLS < 0,1 ; aucune image sans dimensions.
- [ ] INP < 200 ms ; aucun handler > 50 ms.
- [ ] Aucune fonte invisible > 100 ms ; fallback métrique définie.
- [ ] JS initial < 180 Ko gzip ; pas de librairie lourde pour un détail.
- [ ] Images AVIF/WebP, `srcset`, `sizes`, lazy hors hero.
- [ ] Pas de third-party bloquant.
- [ ] Canvas/3D : pause hors écran, DPR ≤ 2, fallback, budget GPU.
- [ ] `prefers-reduced-motion` respecté ; scènes statiques.
- [ ] Audit du skill sans problème bloquant.
