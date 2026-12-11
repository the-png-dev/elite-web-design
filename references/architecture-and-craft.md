# Les Détails Invisibles des Grands Designers

Ce qui sépare un bon template d'un site d'exception réside dans la somme de micro-décisions optiques et techniques :

1. **Lumière Zénithale (Hairline & Specular Highlight)**
   En mode sombre, les vraies surfaces reçoivent la lumière du haut. Sur une carte ou un bouton surélevé, ajoute un léger reflet sur le bord supérieur :
   `box-shadow: inset 0 1px 0 0 oklch(1 0 0 / 0.08), 0 8px 24px -8px oklch(0 0 0 / 0.5);`
   En mode clair, préfère une bordure ultra-fine `1px solid oklch(0 0 0 / 0.07)` combinée à une ombre très diffuse à plusieurs couches plutôt qu'une grosse ombre grise sale.

2. **Rayons Concentriques Mathématiques**
   La formule complète est `inner = outer - padding - border`, **par coin** si le padding est asymétrique. Si le résultat est négatif, mets `0`.
   Exemple : carte `border-radius: 20px`, `padding: 8px`, `border: 1px` → enfant `11px` (et non 12). Si le padding dépasse le rayon, l'enfant est carré.
   Deux rayons identiques imbriqués créent une épaisseur visuelle disgracieuse dans les coins.
   **Exception** : un langage de découpes (`clip-path`) n'a pas de rayons. La règle devient alors « l'enfant s'inscrit dans la découpe du parent avec un retrait de padding », et le focus ring doit être dessiné à l'extérieur de la découpe.

3. **Alignement Optique (Optical Alignment)**
   Les mathématiques pures trompent l'œil :
   - Une icône "Play" triangulaire centrée géométriquement dans un cercle paraît décalée à gauche → ajoute `translate-x-[1.5px]`.
   - Un bouton contenant un texte + une icône à droite paraît déséquilibré si le padding est symétrique → utilise `padding-left: 16px; padding-right: 12px;`.
   - Les gros titres en majuscules commencent visuellement plus loin que le paragraphe en dessous à cause du crénage de la police → ajuste avec un léger `margin-left: -0.04em` sur les titres géants (`>= 64px`).

4. **Zones de Clic Généreuses (Hit Targets)**
   Sur mobile et tactile, toute zone interactive doit mesurer au moins `44x44px`. Si une icône de fermeture fait `16px`, étends sa zone cliquable via du padding ou un pseudo-élément invisible `::after { inset: -12px; }`.

5. **Texture Organique (Anti-plastique)**
   Un fond uni ou un dégradé lisse paraît parfois numérique et froid. Ajoute un overlay de grain SVG (`feTurbulence`) à `opacity: 0.025` avec `pointer-events: none` pour donner une matière papier/cinéma sans peser sur le GPU.

6. **Zéro Layout Shift (CLS = 0)**
   - Toujours fixer le ratio des médias (`aspect-video`, `aspect-[4/3]`, `aspect-square`).
   - Ajouter `scrollbar-gutter: stable;` sur `html` pour éviter que toute la page saute latéralement lors de l'ouverture d'une modale.

7. **Vrais Éléments UI plutôt que Fausses Captures**
   Pour illustrer un produit SaaS dans un Hero ou un Bento, code des **miniatures interactives réelles en HTML/CSS/SVG** (faux terminal animé, carte de métriques interactive, graphe SVG net) plutôt que des images raster floues ou des placeholders gris.

8. **Primitives Accessibles par Défaut**
   Pour les Modales, Dialogs, Tooltips, Select, Tabs et Combobox (`Cmd+K`), ne réinvente jamais la logique clavier/focus à la main : utilise **Base UI**, **Radix UI** ou **React Aria Components** stylisés en Tailwind v4.

9. **État Vide, Chargement et Erreur soignés**
   Chaque liste ou formulaire doit prévoir un état de chargement (skeleton qui épouse la forme exacte du contenu final), un état vide utile et des messages d'erreur humains placés sous le champ concerné.

10. **Container Queries pour la Modularité**
    Utilise `@container` sur les wrappers de cartes/widgets afin qu'ils s'adaptent à l'espace de leur colonne plutôt qu'à la largeur totale de l'écran.

11. **Viewport Moderne**
    Utilise `min-h-dvh` (dynamic viewport height) et `svh` sur les sections plein écran. Jamais `100vh` brut qui coupe le bas sur iOS Safari.

12. **Gestion Propre des Couches (`z-index`)**
    Utilise une échelle stricte et `isolation: isolate` sur les sections complexes pour éviter la guerre des `z-[9999]`.

    ```css
    :root {
      --z-base: 0;
      --z-sticky: 10;
      --z-dropdown: 20;
      --z-overlay: 30;
      --z-modal: 40;
      --z-toast: 50;
      --z-tooltip: 60;
    }
    ```

    Une couche ne monte que si elle doit passer au-dessus de la précédente. `isolation: isolate` crée un contexte local et empêche un enfant de polluer le reste de la page.

13. **Amélioration Progressive (No-JS)**
    Le contenu critique ne doit pas dépendre du JS. Les révélations `whileInView` partent à `opacity: 0` côté serveur : ajoute `data-reveal` et le fallback `@media (scripting: none)` du starter. Les formulaires ont un fallback HTML, les liens sont de vrais liens, les menus restent utilisables sans hydratation.

14. **La Découpe comme Système**
    Un `clip-path` irrégulier n'est pas un accident : c'est une **forme de marque**. Déclare 3 à 5 variantes tokenisées (`--forme-bouton`, `--forme-carte`, `--forme-icone`), applique-les par rôle, et garde le focus visible (le contour est coupé par `clip-path` sur certains navigateurs : ajoute un wrapper ou un `outline` externe).
    - Jamais de découpe sur un paragraphe long : les bords irréguliers fatiguent la lecture.
    - Les zones cliquables restent ≥ 44 px, même si la forme paraît plus petite.
    - La découpe ne doit pas créer d'overflow horizontal à 320 px.

15. **La Rotation Déterministe**
    Une affiche a du désordre, mais un désordre **indexé** : `[-6deg, -3deg, 2deg, 5deg][i % 4]`, jamais `Math.random()` au render (sinon le SSR et l'hydratation divergent, et la capture change à chaque visite).
    - 2 à 3 rotations par section maximum.
    - Une rotation ne porte jamais un texte long ni un champ de formulaire.
    - À 320 px, réduis l'amplitude ou supprime la rotation.

16. **La Matière Imprimée**
    Le grain est un détail ; la matière est un système. Choisis **une** texture dominante (grain, trame, misregistration) et applique-la aux surfaces décoratives, pas au texte.
    - Grain à 0.025–0.04, `pointer-events: none`, jamais sur un champ.
    - Trame/halftone réservée aux aplats ; vérifie le contraste après texture.
    - Pas de texture plein écran qui scrolle : coût GPU et lisibilité.

17. **Le Billet, la Perforation, le Tampon**
    Les objets imprimés ont des **détails de fabrication** qui vendent l'illusion : perforation en bord de billet, ombre papier, tampon légèrement rotationné, bord blanc de sticker.
    - Ces détails sont décoratifs : jamais une zone cliquable, jamais une information critique.
    - Le focus ring et la cible tactile restent ceux d'un bouton normal.
    - Un seul objet « fort » par section ; trois tampons collés ne font pas une affiche.
