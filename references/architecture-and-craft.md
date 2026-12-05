# Les 12 Détails Invisibles des Grands Designers

Ce qui sépare un bon template d'un site d'exception réside dans la somme de micro-décisions optiques et techniques :

1. **Lumière Zénithale (Hairline & Specular Highlight)**
   En mode sombre, les vraies surfaces reçoivent la lumière du haut. Sur une carte ou un bouton surélevé, ajoute un léger reflet sur le bord supérieur :
   `box-shadow: inset 0 1px 0 0 oklch(1 0 0 / 0.08), 0 8px 24px -8px oklch(0 0 0 / 0.5);`
   En mode clair, préfère une bordure ultra-fine `1px solid oklch(0 0 0 / 0.07)` combinée à une ombre très diffuse à plusieurs couches plutôt qu'une grosse ombre grise sale.

2. **Rayons Concentriques Mathématiques**
   Si une carte parente a `border-radius: 20px` et `padding: 8px`, son élément enfant direct (image, encart interne) DOIT avoir `border-radius: 12px` (`20 - 8 = 12`). Deux rayons identiques imbriqués créent une épaisseur visuelle disgracieuse dans les coins.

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
