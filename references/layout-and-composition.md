# Architecture Spatiale, Grilles & Composition

Les grands designers ne remplissent pas l'écran : ils orchestrent le vide (espace négatif), la tension asymétrique et le rythme de lecture.

---

## 1. Cinq Architectures de Hero (Zéro Cliché)
Évite le sempiternel "Titre centré + 2 boutons + image arrondie en dessous". Choisis selon l'objectif :

1. **Le Split Asymétrique (7 / 5 ou 8 / 4)**
   - Colonne gauche (7 cols) : Eyebrow mono + Titre massif aligné à gauche + sous-titre contraint à `48ch` + CTA unique + preuve sociale discrète.
   - Colonne droite (5 cols) : Élément visuel fort qui **touche ou déborde légèrement** du bord droit de l'écran (`-mr-12` en overflow contrôlé) pour briser la boîte.
2. **Le Poster Éditorial / Swiss Grid**
   - Titre géant traversant toute la largeur (`clamp(3.5rem, 9vw, 8.5rem)`), coupé par des filets horizontaux `1px`.
   - Métadonnées techniques éparpillées aux coins (ex: année en haut à gauche, coordonnées/statut en haut à droite, description + CTA en bas à droite).
3. **Le Sticky Showcase (Scrollytelling Product)**
   - Colonne gauche qui scrolle par étapes narratives (3 ou 4 chapitres).
   - Colonne droite `sticky top-24` contenant une démonstration produit réelle dont l'état change à chaque chapitre.
4. **L'Index Numéroté (Portfolios / Studios / Agences)**
   - Hero épuré avec une courte thèse en haut, suivi immédiatement d'une liste typographique interactive des projets (`01 / Nom — Année — Rôle`), où le survol d'une ligne révèle un aperçu flottant.
5. **L'App-First Window (SaaS Technique)**
   - Titre court et net en haut, suivi d'une fenêtre d'application **réellement interactive** (onglets cliquables, faux terminal ou carte interactive) posée sur un fond architectural subtil.

---

## 2. Les Règles d'Or du Bento Grid
Un Bento Grid réussi repose sur la **variation de rythme**, jamais sur la répétition :
- Utilise une grille de 12 colonnes (ou 4/6 colonnes) : `grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4`.
- **Varie les proportions** : combine une carte large (`lg:col-span-7` ou `8`), une carte haute (`row-span-2`), et des cartes compactes (`lg:col-span-4` ou `5`).
- **Varie la densité interne** :
  - Carte A : un chiffre massif (`tabular-nums`) + une courbe SVG épurée.
  - Carte B : une illustration / micro-UI interactive sans paragraphe long.
  - Carte C : une citation ou un bloc typographique pur sur fond contrasté (surface d'accent ou inversée).
- **Alignement final** : la bordure extérieure de l'ensemble du Bento doit former un rectangle parfait (aucun trou vide en fin de ligne).

---

## 3. Rythme Vertical & Espacements Fluides
- **Sections** : Utilise des espacements généreux entre les grandes sections (`py-20 md:py-32`), mais resserre les éléments liés entre eux (titre + sous-titre : `gap-3` ou `gap-4` ; grille de cartes : `gap-4` ou `gap-5`).
- **Conteneur principal** : `max-w-7xl mx-auto px-5 sm:px-8 lg:px-12` (ou `max-w-[1400px]` pour les layouts éditoriaux larges).
- **Subgrid CSS** : Quand des cartes côte à côte ont des titres de longueurs différentes, utilise `grid-rows-subgrid` pour que les boutons/pieds de cartes restent parfaitement alignés horizontalement.

---

## 4. Arc Narratif d'une Page Marketing qui Convertit
Structure la page comme un film en 5 actes :
1. **Clarté immédiate (Above the fold)** : Qu'est-ce que c'est, pour qui, quel bénéfice concret ? (Compréhensible en 3 secondes).
2. **Preuve & Crédibilité rapide** : Logos clients monochromes sobres (`opacity-60 hover:opacity-100`), chiffres réels ou extrait presse.
3. **Démonstration par le concret** : Montre *comment* ça fonctionne (Bento interactif, onglets par cas d'usage, avant/après).
4. **Réassurance profonde** : Témoignages authentiques avec nom, poste et contexte précis (pas de "John Doe, CEO"), sécurité/performance, ou FAQ claire en accordéon.
5. **Action finale sans friction** : Section CTA dédiée avec rappel clair de la promesse + garantie/détail rassurant (ex: *"Sans carte bancaire · Déployé en 2 minutes"*).

---

## 5. L'Architecture du Footer
Ne bâcle jamais le footer : c'est la dernière impression laissée à l'utilisateur.
- **Version Studio / Éditorial** : 1 ligne supérieure avec liens structurés + coordonnées, suivie d'un **Wordmark géant pleine largeur** (`text-[13vw] leading-[0.82] tracking-tighter`) coupé ou posé tout en bas.
- **Version SaaS / Produit** : Statut système en direct (point vert discret + *"All systems operational"*), 3-4 colonnes max bien hiérarchisées, sélecteur de thème Light/Dark intégré, copyright net.

---

## 6. Responsive : la tablette n'est pas un mobile étiré

- Points de contrôle : **320 / 375 / 768 / 1024 / 1440**. Teste au minimum 375, 768 et 1440.
- Grille : 4 colonnes en mobile, 8 en tablette, 12 en desktop. Ne passe pas directement de 1 à 3 colonnes sans état intermédiaire.
- À 768 px, les heros 7/5 deviennent souvent 100 % avec l'image en dessous ; les sidebars se replient en drawer.
- Les tableaux larges : `overflow-x-auto` avec indication de scroll, ou colonnes prioritaires masquées (jamais de contenu coupé sans recours).
- Typo fluide : `clamp()` avec un minimum lisible à 375 px, pas un hero de 72 px qui déborde.
- Images : `sizes` réel, pas une seule taille 1920 px servie au mobile.
- Container queries pour les composants : un widget dans une sidebar ne doit pas se comporter comme une section pleine largeur.
- Teste le zoom 200 % et le reflow 320 px : pas de scroll horizontal, pas de texte coupé.

```css
/* Exemple de grille progressive */
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(8, 1fr); }
}
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(12, 1fr); }
}
```

---

## 7. Composition d'affiche & collage (Pop Poster)

Une affiche ne se compose pas comme une landing : elle a un **point focal unique**, des aplats, et du désordre contrôlé. Trois compositions suffisent.

### 7.1 Le lockup central

- Marque/logo + tagline manuscrite + CTA, centrés, sur un aplat ou une photo.
- Le lockup occupe 40–60 % de la largeur ; le reste est du vide, pas des cartes.
- Les métadonnées (date, lieu, édition) sont aux coins, en petit, alignées sur une grille invisible.
- Un seul élément peut être rotationné (±3–6°), jamais trois.

### 7.2 Le collage

- 3 à 6 objets qui se chevauchent : photo, billet, sticker, titre découpé.
- Chaque objet a une rotation déterministe (`--rot-1…4`) et une ombre papier cohérente.
- L'ordre de lecture reste vertical : le collage ne doit pas casser le `h1` → contenu → CTA.
- `overflow-x: clip` sur la section, jamais `hidden` sur `body` (casse le sticky).
- Sur mobile, réduis à 2 objets et supprime les rotations > 3°.

### 7.3 Les champs de couleur

- La page est une succession d'aplats pleine largeur, pas une pile de cartes blanches.
- Un dégradé diégétique (ciel → sable) peut servir de fond de page si le contenu reste lisible.
- Une seule zone « forte » par viewport : les autres sections sont plus calmes.
- Les transitions entre champs sont des bords francs ou des vagues SVG, pas des `border-radius`.

### 7.4 Le bandeau d'informations (board)

Le composant le plus utile d'un site d'événement :

```
┌ FESTIVAL AFRO-FRANCOPHONE ─────────────── LA FIBRE AIR ┐
│ VOL          DESTINATION    DATES          BILLETTERIE │
│ LFTRIP27     MALTA          03–06 JUIN 27  OUVERTE     │
│ DÉPART DANS  173 J   17 H   29 MIN   11 S              │
└────────────────────────────────────────────────────────┘
```

- Grille label/valeur, `tabular-nums`, 4 colonnes → 2 sur mobile → 2 rangées.
- Le board est un composant **container query** : il s'adapte à sa colonne, pas au viewport.
- Version accessible : `<dl>` réel + visuel `aria-hidden`.
- Bordure, ombre et typographie du board sont cohérentes avec le reste de l'affiche (pas un widget SaaS).

### 7.5 Règles de débord

- `overflow-x: clip` (pas `hidden`) sur les sections qui débordent ; `body` reste scrollable.
- Tout élément rotationné doit avoir une marge de sécurité : à 320 px, il ne crée pas de scroll horizontal.
- Les stickers/débords ne doivent jamais recouvrir un CTA ou un champ.
- Teste 320 / 375 / 768 / 1440 avec les rotations actives.
