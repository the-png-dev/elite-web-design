# Physique du Mouvement & Micro-interactions

> "Une excellente animation ne se remarque pas comme un effet spécial : elle donne l'impression que l'interface a une masse physique réelle et répond instantanément à l'intention de l'utilisateur."

## 0. Où chercher quoi

| Sujet | Référence |
|---|---|
| Direction, chorégraphie, budget motion, son | `animation-direction.md` |
| CSS, WAAPI, scroll, texte, SVG, Canvas 2D, GSAP/Lenis, view transitions | `animation-2d.md` |
| GSAP : timelines, ScrollTrigger, SplitText, Flip, Draggable, SVG, utils, React | `gsap/README.md` |
| Three.js, R3F, GLSL, postprocessing, pipeline 3D | `animation-3d-shaders.md` |
| Composants : magnetic, tilt, parallax, marquee, shader canvas | `assets/animation-patterns.tsx` |
| Démo complète (shader + canvas + scroll + SVG + pause) | `examples/motion-lab.html` |

Ce fichier reste la **base UI** : courbes, durées, springs, règles GPU, reduced-motion. Les deux références d'animation vont plus loin.

## 1. Bannir les courbes paresseuses
N'utilise **jamais** `ease`, `ease-in-out` ou `linear` (sauf rotations continues) pour des transitions UI. L'œil humain attend une réaction immédiate au clic/entrée, suivie d'un ralentissement soyeux.

### Courbes CSS Maîtresses
- **Expo Out (Entrées, Révélations, Hero)** : `cubic-bezier(0.16, 1, 0.3, 1)` — départ fulgurant, arrêt ultra-doux.
- **Quint Out (Drawers, Modales, Menus)** : `cubic-bezier(0.22, 1, 0.36, 1)`.
- **iOS / Vaul Morph (Toggles, Tabs, Sheets)** : `cubic-bezier(0.32, 0.72, 0, 1)`.
- **Sortie discrète (Exit)** : Les sorties doivent être **25% plus rapides** que les entrées (ex: entrée `350ms`, sortie `200ms`).

### Durées de référence
- Micro-hover / couleur / opacité : `150ms`
- Bouton tactile / Switch : `180ms - 220ms`
- Dropdown / Popover / Tooltip : `200ms` (avec un petit `scale(0.96)` -> `scale(1)`)
- Modale / Drawer : `320ms - 400ms`
- Révélation éditoriale au scroll : `600ms - 800ms` (stagger max `50ms` entre éléments, jamais plus de 400ms de délai cumulé pour ne pas frustrer la lecture).

### Tokens de durée (design-tokens.css)

| Token | Valeur | Usage | Classe Tailwind |
|---|---|---|---|
| `--duration-instant` | `100ms` | feedback press, toggle | `duration-instant` |
| `--duration-fast` | `160ms` | hover, couleur, focus | `duration-fast` |
| `--duration-base` | `240ms` | UI, popover, tabs | `duration-base` |
| `--duration-slow` | `400ms` | modale, drawer | `duration-slow` |
| `--duration-reveal` | `700ms` | scroll reveal, hero | `duration-reveal` |
| `--duration-cinematic` | `1200ms` | caméra, shader, scène | `duration-cinematic` |

En CSS pur : `transition-duration: var(--duration-base)`. En Tailwind : `duration-base`. Ne code pas `240ms` en dur : le token garde le système cohérent.

---

## 2. Configuration Springs avec `motion/react`
Import moderne : `import { motion, AnimatePresence } from "motion/react"`.

- **Feedback Tactile (Boutons, Cartes cliquables)** :
  `transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.8 }}`
  Toujours accompagner d'un léger `whileTap={{ scale: 0.97 }}`.
- **Layout Morphing (`layoutId` pour pillule de navigation, tabs)** :
  `transition={{ type: "spring", stiffness: 380, damping: 32 }}`
- **Conteneur souple (Accordion, Notifications)** :
  `transition={{ type: "spring", stiffness: 300, damping: 28 }}`

---

## 3. Règle GPU & Performance 60/120fps
1. **Propriétés autorisées uniquement** : `transform` (`translate3d`, `scale`, `rotate`), `opacity`, `clip-path`.
2. **Propriétés interdites en animation** : `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width` (provoquent du Layout Reflow et saccadent sur mobile).
   - *Astuce pour les accordéons CSS purs sans JS* : animer `grid-template-rows: 0fr` vers `1fr` sur un wrapper CSS Grid !
3. **Animations CSS Natives Modernes** :
   - Utilise `@starting-style` + `transition-behavior: allow-discrete` pour animer l'apparition d'éléments `display: none` -> `block` ou des `<dialog>` natifs.
   - Utilise `animation-timeline: view()` pour des parallaxes/révélations légères sans écouter l'événement `scroll` en JS.
4. **GSAP + Lenis** (uniquement pour les sites immersifs/scrollytelling complexes) :
   - Toujours encapsuler dans `gsap.context()` avec `ctx.revert()` au démontage React.
   - Désactiver les parallaxes lourdes sur mobile si elles nuisent au scroll natif.

---

## 4. Accessibilité Obligatoire
Toujours inclure :

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- En React avec `motion/react`, envelopper l'application dans `<MotionConfig reducedMotion="user">`. Le `<MotionProvider>` de `craft-patterns.tsx` le fait.
- Les animations JS ne sont **pas** arrêtées par le bloc CSS `prefers-reduced-motion` : `MotionConfig` (ou `useReducedMotion`) est obligatoire.
- Le contenu animé ne doit pas être invisible sans JS : `data-reveal` + fallback `@media (scripting: none)`.

---

## 5. Intégration robuste

- **Un seul provider** à la racine ; ne recrée pas `MotionConfig` par page.
- **Bundle** : `LazyMotion` + `m` si la librairie pèse trop lourd ; `motion` complet seulement si tu utilises les gestes/layout animations partout.
- **Scroll** : pour les révélations, `whileInView` + `viewport={{ once: true }}` ; pour les parallaxes lourdes, `animation-timeline: view()` ou GSAP/Lenis, pas un listener `scroll` React.
- **Cleanup** : `gsap.context()` + `ctx.revert()` au démontage ; annule les `requestAnimationFrame`.
- **Performance** : transform/opacity/clip-path uniquement ; pas de `width`/`height`/`top`/`left` animés.
- **Test** : coupe le JS, active `prefers-reduced-motion`, vérifie que le contenu reste lisible et que l'interface reste utilisable.
- **Budget** : un moment fort, 2–3 mouvements secondaires, le reste en micro-feedback. Une scène 3D/shaders par page, avec bouton pause.
- **Canvas/3D** : `aria-label` + fallback DOM, pause hors écran, DPR ≤ 2, une frame statique en reduced-motion.
