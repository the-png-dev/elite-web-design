# Animation 2D : CSS, SVG, Canvas, Scroll & Transitions

Cette référence couvre le mouvement **2D** : interface, typographie, scroll, SVG, Canvas 2D, transitions de page. Pour la 3D et les shaders, voir `animation-3d-shaders.md`.

---

## 1. Choisir la bonne couche

| Besoin | Outil | Pourquoi |
|---|---|---|
| Hover, focus, ouverture de menu | CSS transition | Zéro JS, composited, respecte reduced-motion via media query |
| Entrée/sortie d'éléments | Motion (`motion/react`) ou WAAPI | Gestion d'état, orchestration, springs |
| Scroll narratif complexe | GSAP ScrollTrigger + Lenis | Précision, pin, scrub, timeline |
| Révélation simple au scroll | `IntersectionObserver` + CSS | Léger, pas de librairie |
| Texte kinétique | GSAP SplitText ou spans maison | Contrôle des lignes/mots/caractères |
| Dessin SVG | `stroke-dasharray` + `stroke-dashoffset` | Net, léger, accessible |
| Particules / traînées | Canvas 2D | Beaucoup d'objets sans DOM |
| Transition de page | View Transitions API | Natif, shared elements, fallback |
| Animation vectorielle complexe | Lottie ou Rive | Fichiers compacts, timeline designer |

**Règle** : la solution la plus simple qui atteint l'intention. Pas de GSAP pour un fade, pas de Canvas pour un bouton.

---

## 2. CSS : le socle

### Transitions utiles
```css
.card {
  transition:
    transform 240ms var(--ease-expo-out),
    box-shadow 240ms var(--ease-expo-out),
    border-color 180ms var(--ease-expo-out);
}
.card:hover { transform: translateY(-3px); }
```

- Anime `transform`, `opacity`, `clip-path`, `filter` (avec parcimonie).
- Évite `width`, `height`, `top`, `left`, `margin`, `padding`.
- `will-change` uniquement pendant l'animation, retiré après.
- Pas de `transition: all` : tu animeras des propriétés que tu ne voulais pas.

### `@starting-style` + `allow-discrete`
```css
dialog[open] {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition: opacity 240ms var(--ease-expo-out),
              transform 280ms var(--ease-expo-out),
              display 240ms allow-discrete;
}
@starting-style {
  dialog[open] { opacity: 0; transform: translateY(8px) scale(0.97); }
}
```

### Scroll-driven natif
```css
@keyframes reveal {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: none; }
}
.reveal {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 10% cover 35%;
}
```

- Excellent pour les révélations légères.
- Pas de pin, pas de scrub complexe.
- Fallback : contenu visible par défaut si `animation-timeline` n'est pas supporté.

### `linear()` easing
```css
--ease-spring-soft: linear(
  0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.281 6.7%, 0.723 12.9%,
  0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159,
  1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%,
  1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%,
  0.997 69.8%, 1.003 76.9%, 1
);
```

---

## 3. Web Animations API (WAAPI)

Pour les animations impératives sans librairie :

```js
const anim = el.animate(
  [
    { opacity: 0, transform: "translateY(18px)" },
    { opacity: 1, transform: "translateY(0)" },
  ],
  {
    duration: 650,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    fill: "both",
  }
);

anim.finished.then(() => {
  el.style.opacity = "1";
  el.style.transform = "none";
  anim.cancel();
});
```

- Annule l'animation après `finished` pour libérer la couche.
- `prefers-reduced-motion` : `matchMedia` et rends l'état final.
- `element.getAnimations()` pour lister/pauser.

---

## 4. Motion (React)

```tsx
import { motion, useReducedMotion } from "motion/react";

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <div>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

- `MotionProvider` à la racine (`reducedMotion="user"`).
- `LazyMotion` + `m` si le bundle est un sujet.
- `layoutId` pour les tabs/pilules ; `AnimatePresence` pour les sorties.
- Ne mets pas `initial={{ opacity: 0 }}` sur du contenu critique sans fallback no-JS.

---

## 5. GSAP + Lenis (scrollytelling)

> Référence complète : `gsap/README.md` et les fichiers `gsap/core.md`, `gsap/timeline.md`, `gsap/scrolltrigger.md`, `gsap/plugins.md`, `gsap/react.md`, `gsap/utils.md`, `gsap/performance.md`. Tous les plugins GSAP sont gratuits (SplitText, MorphSVG, DrawSVG, Inertia…).

| Besoin | Plugin GSAP |
|---|---|
| Séquence de hero | timeline |
| Scroll, pin, scrub, batch | ScrollTrigger |
| Texte ligne/mot/caractère | SplitText |
| Grille ↔ liste, carte qui s'ouvre | Flip |
| Drag, slider, carte jetable | Draggable + Inertia |
| Tracé SVG | DrawSVG |
| Morphing SVG | MorphSVG |
| Objet le long d'un chemin | MotionPath |
| Gestes/wheel normalisés | Observer |
| Courbe sur mesure | CustomEase |

```bash
npm i gsap @gsap/react lenis
```

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function Story() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const onScroll = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onScroll);
    lenis.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      gsap.to(".chapter__media", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: ".chapter",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, root);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onScroll);
      lenis.destroy();
    };
  }, []);

  return <div ref={root}>…</div>;
}
```

Règles :
- Toujours `gsap.context()` + `ctx.revert()` au démontage.
- `lenis.destroy()` et retirer le ticker.
- `scrub: 0.6–1.2`, pas 0 (le scroll doit rester doux).
- `pin` seulement si la scène est conçue pour ; sur mobile, désactive.
- `ScrollTrigger.batch()` pour les listes, pas 50 triggers individuels.
- `prefers-reduced-motion` : ne crée pas Lenis/ScrollTrigger, rends les états finaux.

---

## 6. Typographie kinétique

### Masque ligne par ligne
```html
<h1 class="split">
  <span class="line"><span>Habiter ce qui</span></span>
  <span class="line"><span>existait déjà.</span></span>
</h1>
```
```css
.line { display: block; overflow: hidden; }
.line > span {
  display: block;
  transform: translateY(110%);
  transition: transform 800ms var(--ease-expo-out);
}
.is-visible .line > span { transform: none; }
.line:nth-child(2) > span { transition-delay: 80ms; }
```

### SplitText (GSAP)
```js
const split = new SplitText(".headline", { type: "lines,words" });
gsap.from(split.words, {
  yPercent: 110,
  opacity: 0,
  stagger: 0.03,
  duration: 0.9,
  ease: "expo.out",
});
// split.revert() au démontage
```

- Garde le texte réel dans le DOM pour le SEO et les lecteurs d'écran.
- Ne mets pas chaque caractère dans un élément si ce n'est pas nécessaire.
- `aria-label` sur le conteneur si le découpage casse la lecture.
- Les polices variables peuvent animer `font-variation-settings` (poids, largeur) : coûteux, utilise avec parcimonie.

---

## 7. SVG

### Dessin de trait
```css
.path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  pathLength: 1;
  transition: stroke-dashoffset 1200ms var(--ease-expo-out);
}
.is-visible .path { stroke-dashoffset: 0; }
```

- `pathLength="1"` normalise la longueur.
- Anime `stroke-dashoffset`, pas `d`.
- Morphing : GSAP MorphSVG ou flubber ; limite à 2–3 formes, sinon repense le design.
- Filtres SVG (`feTurbulence`, `feDisplacementMap`) : puissants mais coûteux ; pas sur des surfaces qui scrollent.
- `vector-effect="non-scaling-stroke"` pour garder l'épaisseur.

---

## 8. Canvas 2D

```ts
const canvas = document.querySelector<HTMLCanvasElement>("#field")!;
const ctx = canvas.getContext("2d")!;
let raf = 0;
let running = false;

function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function frame(t: number) {
  if (!running) return;
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  // dessine…
  raf = requestAnimationFrame(frame);
}

const io = new IntersectionObserver(([entry]) => {
  running = entry.isIntersecting;
  cancelAnimationFrame(raf);
  if (running) raf = requestAnimationFrame(frame);
});
io.observe(canvas);
```

- Plafonne le DPR à 2.
- Pause hors écran et quand l'onglet est caché (`visibilitychange`).
- `OffscreenCanvas` + Worker pour les gros calculs.
- Ne mets pas d'information critique uniquement dans le canvas.
- `aria-label` ou fallback DOM.

---

## 9. Curseur, magnétisme, drag, marquee

### Magnétisme
```tsx
const finePointer = matchMedia("(pointer: fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!finePointer || reduce) return null;
```

- Jamais de curseur custom sur mobile/tactile.
- Le curseur natif reste visible sur les champs de formulaire.
- Le magnétisme max 6–10 px, pas 40.

### Drag
- Pointer Events, `setPointerCapture`.
- Contraintes et retour à la position si hors zone.
- Alternative clavier (boutons précédent/suivant) si le drag porte du contenu.

### Marquee
```css
.marquee { overflow: hidden; }
.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee 28s linear infinite;
}
.marquee:hover .marquee__track,
.marquee:focus-within .marquee__track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .marquee__track { animation: none; transform: none; }
}
```

---

## 10. Transitions de page

```ts
function navigate(url: string) {
  if (!document.startViewTransition) {
    location.href = url;
    return;
  }
  document.startViewTransition(async () => {
    const html = await fetch(url).then((r) => r.text());
    const doc = new DOMParser().parseFromString(html, "text/html");
    document.querySelector("main")!.replaceWith(doc.querySelector("main")!);
  });
}
```

- `view-transition-name` unique par élément partagé.
- Restaure le scroll et le focus après navigation.
- Respecte `prefers-reduced-motion` : coupe l'animation, garde la navigation.
- Next.js : `viewTransition` expérimental ou transitions côté client ; Astro : `<ClientRouter />`.
- Fallback : navigation classique, pas d'écran blanc.

---

## 11. Lottie / Rive

- **Lottie** : animations After Effects, JSON ; attention au poids et aux expressions.
- **Rive** : state machines interactives, runtime plus léger pour l'interactif.
- Toujours : `aria-hidden` si décoratif, version statique en reduced-motion, pas d'autoplay infini sur mobile.
- Ne remplace pas une micro-interaction UI par un Lottie de 400 Ko.

---

## 12. Checklist 2D

- [ ] Une intention, un moment fort, pas 12 effets.
- [ ] `transform`/`opacity`/`clip-path` uniquement pour le mouvement.
- [ ] `prefers-reduced-motion` rend les états finaux.
- [ ] Contenu lisible sans JS.
- [ ] Scroll natif, pas de hijack.
- [ ] Canvas : DPR ≤ 2, pause hors écran, fallback accessible.
- [ ] GSAP : `ctx.revert()`, Lenis détruit, ticker retiré.
- [ ] View Transitions avec fallback.
- [ ] 60 fps desktop, pas de jank mobile.
- [ ] Aucune animation ne bloque l'interaction.
