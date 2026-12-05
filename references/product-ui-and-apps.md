# Product UI, Web Apps & Dashboards Complexes

Designer une application web (SaaS, CRM, dashboard, outil de création) obéit à des règles différentes d'un site vitrine : **vitesse perçue, densité maîtrisée, ergonomie clavier et zéro fatigue visuelle sur 8h d'utilisation.**

---

## 1. Architecture de l'App Shell
- **Hauteur fixe maîtrisée** : Utilise `h-dvh overflow-hidden flex` pour les applications riches afin que la sidebar et la topbar restent fixes pendant que seul le `<main>` scrolle (`overflow-y-auto`).
- **Sidebar calibrée** :
  - Largeur ouverte : `232px` à `256px` ; rétractée : `60px` à `64px` (avec tooltips au survol).
  - Sépare visuellement les sections par de l'espace et des titres courts en uppercase (`11px`, `tracking-wider`, `ink-muted`), sans abuser des traits de séparation.
  - Mets en valeur l'élément actif par un fond subtil (`bg-surface-2`) + texte primaire net, plutôt qu'un gros bloc de couleur criard.
- **Topbar contextuelle (`h-13` ou `h-14`)** :
  - À gauche : Breadcrumbs dynamiques ou titre de vue + bouton menu mobile.
  - Au centre/droite : Barre de recherche rapide (`Cmd+K`) + actions primaires de la page courante.

---

## 2. Tableaux de Données & Listes Denses (Niveau Linear / Stripe)
Les tableaux ratés ruinent une web app. Applique ces standards :
1. **En-têtes collants** : `sticky top-0 z-10 bg-surface-0/90 backdrop-blur-md border-b border-border-subtle`.
2. **Alignement des colonnes** :
   - Textes / Noms / Statuts : alignés à **gauche**.
   - Montants / Quantités / Pourcentages / Dates courtes : alignés à **droite** avec `tabular-nums` obligatoire !
3. **Hauteur de ligne confortable** : `44px` à `52px` en mode normal, `36px` en mode compact.
4. **Zéro débordement de texte** : Utilise `truncate` (`max-w-[220px]`) sur les libellés longs, et garde le tableau dans un conteneur `overflow-x-auto` sur mobile.
5. **Actions contextuelles propres** : Affiche les boutons d'action secondaires (modifier, copier, menu `...`) à pleine opacité au `:hover` ou `:focus-within` de la ligne, sans jamais faire bouger la largeur des colonnes (`opacity-0 group-hover:opacity-100`).
6. **Tri & Filtres instantanés** : Indique clairement la colonne triée (flèche subtile) et affiche des filtres actifs sous forme de pilules supprimables en 1 clic.
7. **Sélection & actions de masse** : checkbox de ligne, état indéterminé, barre d'actions contextuelle, confirmation pour le destructif.
8. **Grands volumes** : virtualise au-delà de ~200 lignes (`@tanstack/react-virtual`) ou pagine côté serveur. Ne rends jamais 5 000 lignes.
9. **États complets** : chargement (skeleton de lignes), vide avec CTA, erreur avec réessai, succès de mutation annoncé (`aria-live`).
10. **Accessibilité** : `table` natif quand c'est tabulaire, `caption`/`aria-label`, en-têtes `scope`, tri annoncé (`aria-sort`), focus visible sur les actions de ligne.

---

## 3. Navigation Clavier, Command Palette (`Cmd+K`) & Micro-Ergonomie
- **Badges de raccourcis (`<kbd>`)** : Style-les comme de vraies touches physiques miniatures (`px-1.5 py-0.5 text-[11px] font-mono rounded border border-border-strong bg-surface-2 shadow-[0_1px_0_var(--border-strong)]`).
- **Modales & Drawers (`Sheet`)** :
  - Fermeture immédiate avec `Escape` et clic sur l'overlay.
  - Focus automatique sur le premier champ de saisie à l'ouverture (Focus Trap actif).
  - Pour éditer un enregistrement dans un tableau sans perdre le contexte de la liste, privilégie un **Side Drawer à droite** (`420px - 520px`) plutôt qu'une modale centrée.

### Recette Cmd+K (minimum viable, niveau Linear)

1. **Ouverture** : `Cmd+K` / `Ctrl+K` global, `Échap` ferme, focus rendu au déclencheur.
2. **Structure** : un champ, des groupes (`Navigation`, `Actions`, `Récents`), des résultats, un footer de raccourcis.
3. **Filtrage** : recherche par titre + synonymes + initiales ; debounce 80–120 ms ; pas de fetch à chaque frappe si les données sont locales.
4. **Clavier** : `↑`/`↓` déplacent la sélection, `Entrée` active, `Tab` reste dans le dialogue, `Échap` ferme.
5. **ARIA** : `role="dialog"` + `aria-modal="true"`, champ `role="combobox"`, liste `role="listbox"`, option `role="option"` + `aria-selected`, `aria-activedescendant` sur l'élément actif.
6. **États** : vide (« Aucun résultat pour “x” »), chargement, erreur, récents vides.
7. **Actions vs navigation** : une action destructive demande confirmation, une navigation ferme la palette.
8. **Performance** : ouvre la palette sans bloquer le rendu ; précharge les données au premier `Cmd+K` si nécessaire.

Ne réinvente pas le focus trap : Base UI / Radix / React Aria fournissent le comportement.

---

## 4. Formulaires, États Optimistes & Gestion d'Erreurs
- **Règle des actions destructives** : Ne mets jamais un bouton "Supprimer" rouge vif au même niveau visuel que "Enregistrer". Place les actions dangereuses en style `ghost` ou dans une section séparée avec confirmation explicite.
- **Boutons en chargement (`isLoading`)** : Conserve la largeur exacte du bouton pendant le chargement (garde le label en `opacity-0` et centre le spinner en `absolute`) pour éviter tout tremblement de l'interface.
- **Validation inline humaine** : Affiche les erreurs directement sous le champ concerné (pas uniquement dans un toast qui disparaît au bout de 4 secondes).
- **États Vides (Empty States) Actionnables** : Un tableau ou une vue vide ne doit jamais afficher juste *"Aucune donnée"*. Ajoute une icône sobre, une phrase claire expliquant pourquoi c'est vide, et un bouton d'action directe (*"Créer votre premier projet"*).
- **Skeletons fidèles** : Le skeleton de chargement doit reprendre exactement la hauteur et les blocs du composant final (`animate-pulse` très doux sur `bg-surface-2`).

---

## 5. Dataviz & Graphiques Propres

### Choisir la librairie
- **Recharts** : dashboards simples, courbes/barres standard, API React rapide.
- **visx** : composants sur mesure, contrôle fin des axes et des marques.
- **ECharts** : gros volumes, cartes, heatmaps, interactions riches ; attention au bundle.
- **D3** : seulement pour une visualisation réellement atypique. Ne l'importe pas pour un line chart.

### Règles de rendu
- **Zéro "Chart Junk"** : pas de bordures lourdes, pas d'effets 3D, pas de grilles horizontales et verticales épaisses simultanées. Garde de très fines lignes guides horizontales (`oklch(1 0 0 / 0.05)` ou `oklch(0 0 0 / 0.05)`).
- **Couleurs distinctes OKLCH** : pour plusieurs séries, espace les teintes `H` d'au moins `45°–60°` à luminosité égale, et ne t'appuie pas uniquement sur la couleur (motif, trait, label direct).
- **Axes** : unités explicites, pas de double axe Y (il ment), pas d'axe tronqué pour une barre, ligne de base à zéro pour les barres.
- **Tooltips chirurgicaux** : ligne verticale guide (`crosshair`), dates nettes, valeurs `tabular-nums`, pas de tooltip qui masque le point.
- **Légende** : directe (label au bout de la ligne) plutôt qu'une boîte de légende quand c'est possible.
- **Responsive** : le graphe s'adapte au conteneur, pas au viewport ; cache les ticks mineurs sur mobile.
- **KPI Cards** : un grand chiffre (`28–36 px`), le libellé au-dessus, une tendance (`+12,4 %`) — pas plus de 3 informations par carte.

### États & accessibilité
- Chargement : skeleton qui reprend la forme du graphe, pas un spinner nu.
- Vide : explication + action, pas un cadre blanc.
- Erreur : message + réessai, pas de graphique cassé.
- Accessibilité : `role="img"` + `aria-label` résumant la tendance, ou un tableau de données masqué visuellement mais accessible. Un canvas sans alternative est invisible pour un lecteur d'écran.
- Ne fais pas dépendre une information critique du survol seul : elle doit être lisible au clavier ou dans le tableau.
