# GSAP — référence intégrée

> Contenu repris (vendored) depuis **[greensock/gsap-skills](https://github.com/greensock/gsap-skills)** (MIT, Copyright © 2026 GreenSock), adapté pour `elite-web-design`.
> Licence complète : [LICENSE](LICENSE). En cas de divergence, la documentation officielle GSAP fait foi.

GSAP est le moteur de référence pour les **timelines**, le **scroll narratif**, les **plugins SVG/UI** et les animations qui doivent être **contrôlées, inversées, interrompues ou synchronisées**. Motion/CSS restent préférables pour les micro-interactions d'état.

---

## Index

| Fichier | Sujet |
|---|---|
| [core.md](core.md) | `gsap.to/from/fromTo/set`, eases, stagger, defaults, transforms, `autoAlpha`, `matchMedia` |
| [timeline.md](timeline.md) | Séquençage, position parameter, labels, nesting, playback |
| [scrolltrigger.md](scrolltrigger.md) | ScrollTrigger, scrub, pin, batch, refresh, cleanup, horizontal |
| [plugins.md](plugins.md) | Flip, Draggable, Inertia, Observer, SplitText, ScrambleText, DrawSVG, MorphSVG, MotionPath, CustomEase, physics, GSDevTools |
| [utils.md](utils.md) | `clamp`, `mapRange`, `normalize`, `interpolate`, `random`, `snap`, `toArray`, `wrap`, `pipe` |
| [react.md](react.md) | `useGSAP`, refs, scope, cleanup, SSR |
| [performance.md](performance.md) | Transforms, will-change, batching, listes, ScrollTrigger perf |
| [frameworks.md](frameworks.md) | Vue, Nuxt, Svelte, SvelteKit, lifecycle, cleanup |

---

## Installation

```bash
npm install gsap @gsap/react
# optionnel : lissage du scroll
npm install lenis
```

- **Tous les plugins sont gratuits**, y compris SplitText, MorphSVG, DrawSVG, Inertia, etc. Depuis le rachat par Webflow, il n'y a plus de Club GSAP payant, de token `.npmrc` ni de registre privé.
- Importe les plugins depuis le package public : `gsap/ScrollTrigger`, `gsap/SplitText`, `gsap/Flip`, etc.
- Vérifie la version : GSAP **3.13+** pour SplitText `autoSplit`/`onSplit` et les plugins anciennement Club.

```javascript
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
```

---

## Choisir GSAP dans ce skill

| Besoin | Outil recommandé |
|---|---|
| Hover, focus, couleur, toggle | CSS / Motion |
| Entrée/sortie d'un composant React | Motion (`AnimatePresence`, `layoutId`) |
| Timeline de hero, séquence orchestrée | **GSAP timeline** |
| Scroll narratif, pin, scrub, parallaxe | **GSAP ScrollTrigger** |
| Texte ligne/mot/caractère | **SplitText** |
| Réorganisation de grille/liste | **Flip** |
| Drag, slider, carte jetable | **Draggable + Inertia** |
| Tracé SVG, morphing, motion path | **DrawSVG / MorphSVG / MotionPath** |
| Easing sur mesure | **CustomEase** |
| Compteur, valeur mappée au scroll | **gsap.utils** |

**Quand ne pas utiliser GSAP** : un simple fade CSS, un hover, un accordéon d'état, une transition de thème. Ne charge pas 70 Ko de moteur pour 200 ms d'opacité.

---

## Architecture recommandée

```text
CSS          → micro-feedback, focus, hover, états
Motion       → présence/absence, layout, gestes React
GSAP         → timelines, scroll narratif, plugins, contrôle playback
Lenis        → lissage optionnel du scroll (jamais un hijack)
Three/R3F    → scène 3D, shaders
```

- **Un seul `requestAnimationFrame`** doit driver le scroll lissé : branche Lenis sur `gsap.ticker`, pas sur un second rAF.
- **Une seule scène lourde** par page. ScrollTrigger + 3D + vidéo + canvas = budget GPU à surveiller.
- **Pas de scroll hijack** : Lenis adoucit, il ne remplace pas la molette. `ScrollTrigger` peut pinner une section, jamais toute la page sans intention.

### Lenis + ScrollTrigger

```javascript
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
const update = (time) => lenis.raf(time * 1000);
gsap.ticker.add(update);
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.lagSmoothing(0);

// cleanup
// gsap.ticker.remove(update); lenis.destroy();
```

---

## Règles non négociables

1. **`gsap.matchMedia()`** pour le responsive et `prefers-reduced-motion` : les animations sont revert automatiquement quand la query ne matche plus.
2. **Cleanup** : `useGSAP` (React) ou `gsap.context()` + `ctx.revert()`. Jamais de tween orphelin sur un nœud démonté.
3. **Scope** : sélecteurs limités au conteneur (`{ scope: containerRef }` ou `gsap.context(fn, scope)`).
4. **Plugin registration** : une fois, au niveau de l'app, avant tout usage.
5. **ScrollTrigger** : sur la timeline/tween de haut niveau, jamais sur un enfant de timeline. `ScrollTrigger.refresh()` après un changement de layout/fontes.
6. **Pas de `markers: true` en production.**
7. **Transforms** : `x`, `y`, `scale`, `rotation`, `autoAlpha` plutôt que `left/top/width/height/opacity` quand c'est possible.
8. **Pin & CLS** : un `pin` en `position: fixed` peut générer du CLS mesuré. Si le budget est strict, teste `pinType: "transform"` et `anticipatePin: 1`, ou évite le pin. Mesure avant/après.
9. **Contenu lisible sans JS** : les états finaux doivent être visibles ; ne laisse pas un `autoAlpha: 0` permanent sur du contenu critique.
9. **Pause** : toute timeline ambient/infinie a un contrôle pause, et se coupe hors écran/onglet caché.
10. **Pas de `from()` en cascade** sur la même propriété sans `immediateRender: false` sur les suivants.

---

## Plugins phares (tous gratuits)

| Plugin | Usage | Référence |
|---|---|---|
| **ScrollTrigger** | Scroll, pin, scrub, batch | [scrolltrigger.md](scrolltrigger.md) |
| **SplitText** | Lignes/mots/caractères, `autoSplit`, `onSplit`, masques | [plugins.md](plugins.md) |
| **Flip** | Grille ↔ liste, expansion de carte | [plugins.md](plugins.md) |
| **Draggable + Inertia** | Slider, cartes, knob | [plugins.md](plugins.md) |
| **Observer** | Gestes, wheel, pointer normalisé | [plugins.md](plugins.md) |
| **DrawSVG** | Tracé progressif | [plugins.md](plugins.md) |
| **MorphSVG** | Morphing de formes | [plugins.md](plugins.md) |
| **MotionPath** | Objet le long d'un chemin | [plugins.md](plugins.md) |
| **CustomEase** | Courbe sur mesure | [core.md](core.md) |
| **GSDevTools** | Debug timeline | [plugins.md](plugins.md) |

---

## Synchroniser avec l'upstream

Les fichiers de ce dossier sont une copie adaptée (vendored). Pour mettre à jour :

```bash
git clone --depth 1 https://github.com/greensock/gsap-skills.git /tmp/gsap-skills
# comparer /tmp/gsap-skills/skills/*/SKILL.md avec references/gsap/*.md
# conserver l'en-tête d'attribution et les chemins internes
```

Ne modifie pas les fichiers intégrés sans noter la divergence : la doc officielle reste la source de vérité.
