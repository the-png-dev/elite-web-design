# Direction & Chorégraphie du Mouvement

Le mouvement n'est pas une décoration : c'est une **mise en scène**. Une page peut avoir 30 micro-interactions et rester plate ; une autre peut n'avoir qu'un seul moment et devenir mémorable.

---

## 1. La règle du moment unique

Chaque page a **un** moment fort, **deux ou trois** mouvements secondaires, et le reste en micro-feedback.

| Niveau | Rôle | Exemple |
|---|---|---|
| **Hero moment** | Signature, mémorable, porteur du propos | Shader plein écran, typographie qui se recompose, caméra 3D lente |
| **Secondary** | Rythme, lecture, continuité | Révélations au scroll, parallaxe discrète, transitions de sections |
| **Micro** | Feedback, précision, plaisir | Bouton qui répond, toggle, hover, focus, copie |

Si tout bouge, rien ne compte. Un site « élite » a une **hiérarchie de mouvement**, pas une collection d'effets.

---

## 2. Choisir une intention, pas une librairie

Avant de coder, écris une phrase :

```
Intention : donner l'impression que la matière du produit est vivante,
mais contrôlée. Le héros respire, le reste obéit au doigt.
```

Puis choisis les couches :

| Intention | Couche principale | À éviter |
|---|---|---|
| Éditorial, luxe, calme | CSS + `animation-timeline: view()` + masques typographiques | 3D gratuite, parallaxe agressive |
| Produit technique, précision | Motion springs + transitions d'état + View Transitions | Rebonds élastiques partout |
| Immersif, storytelling | GSAP ScrollTrigger + Lenis + scène 3D | Scroll hijack, 10 s avant le contenu |
| Tactile, craft | Springs douces + lift + ombre + grain | Mouvement linéaire, verre plastique |
| Objet / affiche / jeu | WAAPI + CSS 3D + machine à états (palette, pile, billet) | Reveals génériques, 3D gratuite |
| Avant-garde | `steps()`, coupes franches, grilles, typo cinétique | Lissage mou qui dilue le propos |

Détails d'implémentation : `animation-2d.md`, `animation-3d-shaders.md` et la référence GSAP `gsap/README.md` (timelines, ScrollTrigger, SplitText, Flip, Draggable, SVG).

---

## 3. Grammaire du mouvement

- **Anticipation** : un léger retrait avant l'action (bouton qui s'enfonce, carte qui recule de 2 px).
- **Follow-through** : l'élément continue un peu après l'arrêt, puis revient (ressort, dépassement contrôlé).
- **Overlap** : les éléments ne s'arrêtent pas tous ensemble ; décale les départs de 30–80 ms.
- **Staging** : un seul objet attire l'œil à la fois. Floute ou atténue le reste.
- **Secondary action** : une ombre, un reflet, une particule qui accompagne le mouvement principal.
- **Timing** : lent = lourd/luxe ; rapide = précis/technique. La durée raconte la matière.
- **Exaggeration** : +5 à 10 %, jamais +100 %. Le cartoon n'est pas le luxe.

---

## 4. Durées & courbes par archétype

| Archétype | Entrée | Sortie | Courbe | Signature |
|---|---|---|---|---|
| Editorial / Swiss | 600–900 ms | 250–350 ms | Expo Out | Masque typographique, filet qui se trace |
| Precision Technical | 180–320 ms | 120–200 ms | Quint Out / spring 500/30 | État qui morphe, data qui se réordonne |
| Warm Tactile | 350–600 ms | 220–320 ms | Spring 300/28 | Lift, squash léger, ombre qui s'adoucit |
| Spatial / Immersive | 800–1600 ms | 400–700 ms | Expo Out / linear (caméra) | Scroll narratif, profondeur, shader |
| Pop Poster / Objet | 400–900 ms | 180–320 ms | `cubic-bezier(.2,.9,.3,1.25)` (impact) / `--ease-paper` | Palette, pile, billet, tampon |
| Neo-Brutalist | 80–160 ms | 60–120 ms | `steps(4)` / linear | Coupe franche, offset, grille |

**Règle de sortie** : une sortie est 25–40 % plus rapide que l'entrée. Une modale qui met 400 ms à partir est une modale qui frustre.

---

## 5. Storyboard d'une séquence

Écris la séquence avant le code :

```
Séquence : Hero → preuve
0 ms      : titre masqué, fond shader en pause
120 ms    : ligne 1 du titre se découvre (clip-path, 700 ms Expo Out)
220 ms    : ligne 2, décalage 80 ms
600 ms    : lede + CTA en fade/translate 12 px
900 ms    : preuve (logos) en fade, stagger 40 ms
scroll 0→1: shader passe de 0.2 à 0.6 d'intensité, parallaxe 0.15
```

Contraintes :

- Le contenu principal est lisible **avant** la fin de l'animation.
- Aucune animation ne bloque le scroll, le clic ou la lecture.
- Le premier rendu (LCP) ne dépend pas d'une scène 3D.

### Act 0 — l'ouverture (loader)

Un loader n'est pas un moment fort : c'est une **porte**. Il est justifié quand il installe un monde (nuages, logo, arrivée), jamais pour masquer un temps de chargement.

Règles :

- **2,5 s maximum** avant le contenu principal ; au-delà, le contenu s'affiche et l'ouverture se termine en parallèle.
- **Toujours skippable** : bouton « passer » visible, focusable, `Escape` si possible.
- **Pas de blocage du scroll** au-delà de l'ouverture ; le verrou (`overflow: hidden`) est retiré dans tous les cas (timeout, erreur, reduced-motion, no-JS).
- **LCP** : le poster/hero est déjà dans le DOM et peint sous le loader ; le loader ne retarde pas le premier paint.
- **Reduced-motion** : pas de séquence, affichage instantané de l'état final.
- **No-JS** : le contenu est visible ; le loader est masqué par `@media (scripting: none)` ou un `<noscript>`.
- **Pas de faux pourcentage** : une barre qui ment est pire qu'une absence de barre.
- Teste en 3G lente : le loader ne doit pas devenir un écran d'attente de 8 s.

```css
html.is-arrivee { overflow: hidden; }
@media (prefers-reduced-motion: reduce), (scripting: none) {
  .loader { display: none; }
  html.is-arrivee { overflow: auto; }
}
```

---

## 6. Scroll : raconter sans hijacker

- **Ne prends jamais le contrôle du scroll** pour un site vitrine. Lenis peut adoucir, pas remplacer la molette.
- `ScrollTrigger` : `scrub: 0.6–1.2`, `pin` seulement si la scène le justifie, `snap` avec parcimonie.
- Une section = une idée. Si le scroll doit expliquer trois choses, fais trois sections.
- Le contenu doit exister sans JS : pas de `opacity: 0` permanent, pas de texte dans un canvas.
- Sur mobile, réduis la parallaxe, désactive le pin, garde le scroll natif.
- `prefers-reduced-motion` : rends les états finaux, pas des états intermédiaires.

---

## 7. Son

- Jamais d'autoplay sonore. Un bouton mute visible, persistant.
- Sons courts (< 300 ms), discrets, cohérents avec la marque.
- Le son ne doit jamais être le seul feedback.
- `prefers-reduced-motion` ne coupe pas le son : prévois un contrôle séparé.
- Web Audio : débloque le contexte après interaction, limite le nombre de voix, coupe hors écran.

---

## 8. Accessibilité du mouvement

- `prefers-reduced-motion: reduce` : supprime parallaxes, zooms, rotations, autoplay, scroll animations.
- Pas de mouvement > 1/3 de l'écran sans contrôle.
- Pas de clignotement > 3 Hz.
- Les animations 3D interactives ont une alternative clavier et un bouton pause.
- Les vidéos ont un bouton pause, pas de son surprise, sous-titres si parole.
- Le contenu critique n'est jamais uniquement dans une animation.
- Teste avec le JS coupé, le son coupé, le mouvement réduit, et au clavier.

---

## 9. QA motion

- [ ] Un moment fort identifiable en 3 secondes.
- [ ] Aucune animation ne bloque le LCP, le scroll ou l'INP.
- [ ] 60 fps desktop, pas de jank sur mobile.
- [ ] `prefers-reduced-motion` rend les états finaux.
- [ ] Bouton pause pour toute scène 3D/autoplay.
- [ ] Canvas avec `aria-label` ou fallback DOM.
- [ ] Aucune info critique uniquement dans le canvas.
- [ ] Aucun scroll hijack.
- [ ] Les transitions de page restaurent le scroll et le focus.
- [ ] Le son est mute par défaut.

---

## 10. Anti-patterns

- Charger une librairie d'animation pour un fade de 200 ms.
- Trois scènes 3D sur la même page.
- Un curseur custom qui masque le curseur natif sur un formulaire.
- Un marquee qui continue en `prefers-reduced-motion`.
- Un shader qui tourne à 60 fps alors qu'il est hors écran.
- Un texte en `opacity: 0` qui attend un IntersectionObserver pour exister.
- Un `scroll-behavior: smooth` global qui casse les ancres et le reduced-motion.
- Une animation de 2 s avant de pouvoir lire le hero.
- Un son de clic à chaque interaction.
- Une parallaxe de 0.8 qui donne le mal de mer.
