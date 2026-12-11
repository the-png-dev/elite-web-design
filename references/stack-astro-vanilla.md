# Stack : Astro, Îlots & Vanilla/WAAPI

Le skill est souvent utilisé pour des **sites de contenu, campagnes et événements** : le bon défaut n'est pas React, c'est **Astro + CSS scoped + JavaScript vanilla**. Moins de JS, un LCP propre, et des objets interactifs isolés.

---

## 1. Choisir la stack

| Projet | Stack par défaut | Pourquoi |
|---|---|---|
| Site vitrine, événement, campagne, portfolio, blog | **Astro (SSG)** + CSS scoped + vanilla TS | HTML servi, JS à la demande |
| Marketing avec démo produit interactive | Astro + une île React | La démo est un composant, pas la page |
| App / dashboard / SaaS authentifié | **Next.js ou Remix** + React + Tailwind | État, routing, formulaires, auth |
| Blog/documentation | Astro Starlight ou équivalent | Contenu, recherche, MDX |
| Landing jetable / prototype | HTML autonome (golden path) | Zéro build |

Ne choisis jamais React « par habitude » pour une page majoritairement statique : chaque îlot coûte de l'hydratation.

---

## 2. Structure Astro

```
src/
├── pages/
│   ├── index.astro
│   ├── line-up.astro
│   └── en/index.astro
├── layouts/
│   └── Base.astro          # <head>, skip link, nav, footer, JSON-LD
├── components/
│   ├── Hero.astro
│   ├── Board.astro         # <dl> + visuel aria-hidden
│   ├── Tickets.astro
│   ├── Lineup.astro
│   ├── Faq.astro
│   └── newsletter.astro
├── scripts/
│   ├── board.js            # split-flap + countdown
│   ├── pile.js             # cartes
│   └── lenis.js            # optionnel
└── styles/
    ├── tokens.css          # design-tokens ou poster-tokens
    └── global.css
```

Règles :

- Un composant Astro par section ; les styles dans `<style>` scoped, les tokens en variables globales.
- Pas de `client:*` sur une section statique. Le HTML doit être complet sans JS.
- Les données (line-up, programme, FAQ) viennent de fichiers JSON/MD ou d'un CMS, pas de tableaux en dur dans le template.

---

## 3. Îlots interactifs

| Interaction | Directive | Exemple |
|---|---|---|
| Board / compte à rebours | `client:visible` | Split-flap, timer |
| Galerie / lightbox | `client:visible` | `<dialog>` + flèches |
| Filtres de programme | `client:idle` | Boutons `aria-pressed` |
| Démo produit lourde | `client:only="react"` | Éditeur, carte, 3D |
| Nav mobile | `client:idle` ou vanilla | `<details>`/dialog natif |

- Préfère le HTML natif : `<details>`, `<dialog>`, `<search>`, `popover`, `:has()`.
- Une île = une frontière de chargement. Ne mets pas toute la page dans un composant React.
- Si un objet ne nécessite que 60 lignes de JS, écris un script vanilla dans `src/scripts/` et importe-le dans le composant.

---

## 4. Scripts vanilla par section

```astro
---
// Board.astro
---
<div class="board" data-board>…</div>
<dl class="sr-only">…</dl>
<script>
  import { initBoard } from "../scripts/board.js";
  initBoard(document.querySelector("[data-board]"));
</script>
```

- Un script par section, `type="module"`, pas de bundle global.
- Hooks `data-*` (`data-board`, `data-card`, `data-flap-tile`), jamais des classes de style.
- Nettoyage : `AbortController` pour les listeners, `IntersectionObserver.disconnect()`, `matchMedia` pour les branches.
- Pas de dépendance à `window` au niveau module : initialise dans une fonction.
- Guarde `prefers-reduced-motion` et `(pointer: coarse)` dans le script, pas seulement en CSS.

```js
const ac = new AbortController();
const { signal } = ac;
addEventListener("pointerdown", onPointer, { signal, passive: true });
export const destroy = () => ac.abort();
```

---

## 5. Le contrat CSS ↔ JS

Les sections scrollées et les objets se pilotent par **variables CSS**, pas par styles inline dispersés.

```css
.section-lineup {
  --pages: 7;
  --doubles: 4;
  --course: calc(100svh * (0.55 + 0.65 * var(--doubles)));
}
.lineup-track { height: calc(100svh + var(--course)); }
```

- Le JS calcule la progression et écrit `--progress` / `--retrait` sur le conteneur.
- Le CSS fait le rendu (transform, opacity, clip-path). Une seule écriture par frame.
- Les compteurs de caractères (`--n-vol`, `--n-destination`) dimensionnent le board via `container-type: inline-size`.
- Ne mesure pas le DOM à chaque frame : mets en cache les offsets au resize.

---

## 6. Lenis (optionnel)

- Lenis adoucit le scroll, il ne le remplace pas. Jamais de `preventDefault` sur la molette.
- Une seule instance, détruite au démontage ; `data-lenis-prevent` sur les zones scrollables internes.
- `prefers-reduced-motion` : ne l'initialise pas.
- Avec des sections `sticky`/`--course`, teste le pin : le scroll natif suffit souvent.

```js
import Lenis from "lenis";
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
```

---

## 7. Images, fontes, vidéo

- Images : composant `<Image>` d'Astro, `srcset` réel, `sizes` par contexte, AVIF/WebP, `loading="lazy"` sauf hero.
- Fontes : self-host, subset, `font-display: swap`, 1–2 preloads. Pour un Pop Poster, 3–5 rôles maximum.
- Vidéo : poster dans le HTML, `<source>` AV1/HEVC/H.264, `preload="none"`, démarrage après le loader ou à l'entrée dans le viewport.
- Un fichier lourd (3D, vidéo) se charge en `dynamic import()` ou après interaction.

---

## 8. Budget & mesure

| Métrique | Cible |
|---|---|
| JS initial | < 60 Ko gzip (hors 3D/vidéo) |
| JS par îlot | < 20 Ko gzip |
| CSS | < 50 Ko gzip |
| LCP | < 2,5 s mobile |
| CLS | < 0,1 |
| Fontes | ≤ 6 fichiers, ≤ 2 preloads |

Mesure avec `node scripts/audit-ui.mjs`, Lighthouse mobile, et un test 3G lente sur le hero.

---

## 9. Checklist

- [ ] La page est complète sans JS (contenu, nav, FAQ, liens).
- [ ] Chaque îlot a une directive `client:*` justifiée.
- [ ] Pas de `client:load` sur une section sous la ligne de flottaison.
- [ ] Les scripts sont scopés, nettoyés, et ne fuient pas.
- [ ] Les variables CSS sont le seul contrat JS → rendu.
- [ ] Le hero ne dépend ni de la vidéo ni de la 3D pour son LCP.
- [ ] `prefers-reduced-motion` et `(pointer: coarse)` sont testés.
- [ ] Les images ont un `sizes` réel et un ratio réservé.

---

## 10. Golden path

`examples/poster-page.html` montre l'archétype complet en HTML/CSS/JS natif : board, billets, passeport, pile, FAQ, footer. C'est la version « zéro build » de cette stack ; transpose les sections en composants Astro pour un vrai projet.
