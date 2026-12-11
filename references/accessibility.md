# Accessibilité WCAG 2.2 AA

L'accessibilité n'est pas une couche ajoutée en fin de projet : c'est la structure du composant.

---

## 1. Sémantique d'abord

- Utilise l'élément natif : `<button>`, `<a href>`, `<input>`, `<select>`, `<dialog>`, `<details>`.
- Un `div` cliquable n'est pas un bouton. Si tu dois le faire, ajoute `role`, `tabindex="0"`, les handlers clavier et le focus.
- Un seul `h1`, hiérarchie sans saut.
- `header`, `nav`, `main`, `footer`, `aside` : des landmarks réels.
- Le lien d'évitement (« Aller au contenu ») est le premier élément focusable.

```html
<a href="#main" class="sr-only focus:not-sr-only">Aller au contenu</a>
```

---

## 2. Clavier

- Tout ce qui est cliquable est atteignable au `Tab`, activable avec `Enter`/`Space`.
- Ordre de focus logique, pas de `tabindex` positif.
- `Escape` ferme modales, drawers, menus, popovers.
- Les flèches naviguent dans les tabs, menus, listes, combobox.
- Le focus est piégé dans une modale, puis rendu à l'élément déclencheur à la fermeture.
- `Cmd+K` / `Ctrl+K` : ouvre, filtre, flèches, `Enter`, `Escape`, focus visible.

---

## 3. Focus visible

```css
:focus-visible {
  outline: 2px solid var(--accent-base);
  outline-offset: 3px;
}
```

- Jamais `outline: none` sans remplacement visible.
- Le focus doit être visible sur les deux thèmes et sur les surfaces colorées.
- Ne mets pas `outline` sur `:focus` seul si tu veux éviter l'anneau au clic souris : utilise `:focus-visible`.

---

## 4. Formulaires

- Chaque champ a un `<label for>` visible. Le placeholder n'est pas un label.
- Les hints et erreurs sont liés avec `aria-describedby`.
- L'erreur met `aria-invalid="true"` et un message sous le champ.
- Les erreurs de soumission sont annoncées (`role="alert"` ou `aria-live="polite"`).
- Les groupes de radios/checkbox ont un `<fieldset>` + `<legend>`.
- Le bouton de soumission reste assez large et ne change pas de largeur pendant le chargement.

```tsx
<label htmlFor="email">Adresse e-mail</label>
<input
  id="email"
  type="email"
  aria-invalid={!!error}
  aria-describedby={error ? "email-error" : "email-hint"}
/>
<p id="email-hint">Pour recevoir le rapport.</p>
{error && <p id="email-error" role="alert">{error}</p>}
```

---

## 5. Contenu dynamique

- Toast, résultat de recherche, sauvegarde : `aria-live="polite"` (ou `role="status"`).
- Erreur urgente : `role="alert"` (assertive, à utiliser avec parcimonie).
- Bouton en chargement : garde le label, ajoute `aria-busy="true"`, ne fais pas disparaître le contexte.
- Skeleton : `aria-hidden="true"` ; le conteneur annonce « Chargement ».
- Modale : `role="dialog"`, `aria-modal="true"`, titre lié par `aria-labelledby`.

---

## 6. Contraste & taille

- Texte normal : 4.5:1. Grand texte (≥ 24 px, ou ≥ 18.66 px bold) : 3:1.
- Composants UI, icônes porteuses de sens, bordures d'état : 3:1.
- Ne communique jamais une info par la couleur seule : ajoute un texte, une icône, un motif.
- Cible tactile : **24×24 px minimum WCAG 2.2**, **44×44 px recommandé** pour le tactile.
- Le contraste des placeholders compte aussi : ne les rends pas illisibles.

Le starter `design-tokens.css` est calibré AA ; `scripts/check-contrast.mjs` le vérifie.

---

## 7. Mouvement & médias

- `prefers-reduced-motion: reduce` : coupe les animations non essentielles, les parallaxes, les autoplays.
- Pas de flash > 3 Hz.
- Vidéo autoplay : `muted`, `playsinline`, bouton pause, pas de son surprise.
- Sous-titres pour les vidéos avec parole ; transcription si possible.
- `alt` descriptif pour les images informatives ; `alt=""` pour le décoratif.
- **Titres en SVG** : le texte réel reste dans le DOM (`sr-only` visible par les lecteurs d'écran) ; le SVG décoratif est `aria-hidden="true"`. Un `h1` ne doit pas exister uniquement sous forme de paths.
- **Split-flap / tableau animé** : un `<dl>` (ou un texte `sr-only`) porte les mêmes valeurs que les tuiles ; le visuel est `aria-hidden`.
- **Loader plein écran** : bouton « passer » focusable, `overflow` rendu au document dans tous les cas (timeout, erreur, reduced-motion, no-JS).
- **Marquee / ticker** : la copie dupliquée est `aria-hidden="true"`, la première occurrence reste lisible, pause au hover/focus.
- **Parité tap/hover** : toute information ou action révélée au survol doit être accessible au clic/tap et au clavier.
- **Objets rotationnés/découpés** : le focus ring reste visible (wrapper ou `outline` externe) et la cible tactile reste ≥ 44 px.

---

## 8. Tests

1. **Clavier seul** : Tab/Shift+Tab, Enter, Space, Escape, flèches.
2. **Zoom 200 %** : pas de contenu coupé, pas de scroll horizontal.
3. **Reflow 320 px** : pas d'overflow.
4. **axe-core** : `node scripts/audit-ui.mjs` (violations WCAG 2.0/2.1/2.2 AA).
5. **Lecteur d'écran** : VoiceOver (macOS) ou NVDA (Windows), smoke test sur le parcours principal.
6. **Les deux thèmes** : contraste et focus vérifiés en clair et en sombre. En mono-thème, vérifie chaque paire encre/fond.
7. **Lecteur d'écran sur un titre-image** : le titre est annoncé une fois, avec le texte réel, pas lettre par lettre.
8. **Loader** : `Escape`/bouton passer, contenu accessible après timeout, no-JS.

---

## 9. Échecs fréquents

- `div` cliquable sans rôle ni clavier.
- `outline: none` global.
- Placeholder utilisé comme label.
- Erreur affichée seulement dans un toast qui disparaît.
- Modale sans focus trap ni retour de focus.
- Icône seule sans `aria-label`.
- `alt="image"` ou `alt="photo"` inutile.
- Texte gris clair sur fond blanc (le cas classique).
- `prefers-reduced-motion` ignoré par les animations JS.
- Lien `href="#"` qui ne fait rien.
