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

---

## 3. Navigation Clavier, Command Palette (`Cmd+K`) & Micro-Ergonomie
- **Badges de raccourcis (`<kbd>`)** : Style-les comme de vraies touches physiques miniatures (`px-1.5 py-0.5 text-[11px] font-mono rounded border border-border-strong bg-surface-2 shadow-[0_1px_0_var(--border-strong)]`).
- **Modales & Drawers (`Sheet`)** :
  - Fermeture immédiate avec `Escape` et clic sur l'overlay.
  - Focus automatique sur le premier champ de saisie à l'ouverture (Focus Trap actif).
  - Pour éditer un enregistrement dans un tableau sans perdre le contexte de la liste, privilégie un **Side Drawer à droite** (`420px - 520px`) plutôt qu'une modale centrée.

---

## 4. Formulaires, États Optimistes & Gestion d'Erreurs
- **Règle des actions destructives** : Ne mets jamais un bouton "Supprimer" rouge vif au même niveau visuel que "Enregistrer". Place les actions dangereuses en style `ghost` ou dans une section séparée avec confirmation explicite.
- **Boutons en chargement (`isLoading`)** : Conserve la largeur exacte du bouton pendant le chargement (garde le label en `opacity-0` et centre le spinner en `absolute`) pour éviter tout tremblement de l'interface.
- **Validation inline humaine** : Affiche les erreurs directement sous le champ concerné (pas uniquement dans un toast qui disparaît au bout de 4 secondes).
- **États Vides (Empty States) Actionnables** : Un tableau ou une vue vide ne doit jamais afficher juste *"Aucune donnée"*. Ajoute une icône sobre, une phrase claire expliquant pourquoi c'est vide, et un bouton d'action directe (*"Créer votre premier projet"*).
- **Skeletons fidèles** : Le skeleton de chargement doit reprendre exactement la hauteur et les blocs du composant final (`animate-pulse` très doux sur `bg-surface-2`).

---

## 5. Dataviz & Graphiques Propres
- **Zéro "Chart Junk"** : Pas de bordures lourdes, pas d'effets 3D, pas de grilles horizontales et verticales épaisses simultanées. Garde uniquement de très fines lignes guides horizontales (`oklch(1 0 0 / 0.05)` ou `oklch(0 0 0 / 0.05)`).
- **Couleurs distinctes OKLCH** : Pour comparer plusieurs séries, espace les teintes `H` d'au moins `45°` à `60°` à luminosité égale pour rester lisible même pour les daltoniens.
- **Tooltips chirurgicaux** : Survol fluide avec une ligne verticale guide (`crosshair`), dates nettes et valeurs alignées avec `tabular-nums`.
- **KPI Cards** : Un grand chiffre lisible (`28px - 36px`), le libellé au-dessus en plus petit, et un indicateur de tendance (`+12.4%` vert sauge ou `-3.1%` corail doux) — pas plus de 3 informations par carte KPI.
