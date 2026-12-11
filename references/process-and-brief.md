# Process, Brief & Scope

Un bon design commence par une contrainte comprise, pas par une palette.

---

## 1. Choisir la bonne cérémonie

| Scope | Surface | Étapes | Sortie attendue |
|---|---|---|---|
| **S** | Un composant, un état, une modale | Lire `architecture-and-craft.md` + `accessibility.md`, coder, tester clavier | Composant + états + a11y |
| **M** | Une section, une page, un formulaire, une landing courte | Phase 0 allégée, Phase 1, puis 2 → 5 | Page complète + audit |
| **L** | Site, app, refonte, dashboard, événement/campagne | Workflow complet + 3 directions + golden path | Direction validée + build + audit |

**Règle** : si la demande tient en une phrase (« ajoute un bouton de copie »), ne produis pas un dossier de direction artistique. Si la demande engage la marque (« refais notre site »), ne code pas avant d'avoir lu l'existant.

---

## 2. Phase 0 — audit de l'existant

Avant toute décision esthétique, réponds à ces questions :

1. **Stack** : framework, version de Tailwind, TypeScript, router, state, tests.
2. **Design system** : tokens existants, composants, iconographie, espacements, rayons, ombres.
3. **Marque** : logo, couleurs, fonts, ton éditorial, contraintes légales, charte.
4. **Contenu** : copy réelle, images, preuves, chiffres, CTA. Ce qui manque doit être signalé, pas inventé silencieusement.
5. **Contraintes** : navigateurs, performance, accessibilité, i18n, SEO, analytics, consentement.
6. **Matière disponible** : logo vectoriel, photos (droits, résolution, recadrages), vidéo, fontes de marque, ton de voix, contenus légaux. Une DA d'affiche sans photo ni vidéo est un mensonge : si la matière manque, choisis une direction qui n'en dépend pas.

**Règles** :

- Ne remplace pas un design system existant par tes tokens sans accord explicite.
- Ne casse pas une convention de nommage ou un composant partagé pour « faire plus joli ».
- Si le repo est en Tailwind v3, n'utilise pas `@theme`, `@utility` ou `@custom-variant` : voir `theming-and-platform.md`.
- Si le repo n'a pas de tokens, pose les tokens avant les composants.

---

## 3. Brief minimal (5 questions)

Pose-les seulement si l'information n'est pas déductible du repo ou de la demande. Sinon, propose des défauts et fais valider.

1. **Audience** : qui lit, dans quel contexte, avec quelle contrainte ?
2. **Objectif** : quelle action unique doit être évidente ?
3. **Ton** : institutionnel, éditorial, technique, chaleureux, provocant ?
4. **Contenu** : quelles preuves, quels chiffres, quelles images sont disponibles ?
5. **Contraintes** : marque, stack, délais, juridique, accessibilité.

**Anti-pattern** : poser 15 questions et bloquer. Deux ou trois hypothèses explicites valent mieux qu'un interrogatoire.

### Brief événement (questions supplémentaires)

1. **Quoi, où, quand** : dates exactes, fuseau, lieu précis, adresse, accès.
2. **Combien** : tarifs, tiers, early bird, frais, devise, paiement en plusieurs fois.
3. **Inclus / option** : ce que couvre le billet, ce qui s'achète en plus, remboursement/revente.
4. **Qui** : line-up, intervenants, programmation par jour, annonces à venir.
5. **Logistique** : âge minimum, transport, hébergement, accessibilité, météo, objets interdits.
6. **Cycle** : date d'ouverture, drops de line-up, last call, sold out, post-event.
7. **Matière** : photos, vidéo, logo, fontes de marque, historique de l'édition précédente.

Détails d'anatomie et de conversion : `event-and-campaign-pages.md`.

---

## 4. Phase 0.5 — Concept & monde

Obligatoire dès qu'un site doit avoir une identité forte (événement, festival, campagne, marque culturelle, portfolio). Sans cette étape, le modèle produit un thème, pas un monde.

### Livrables

1. **Phrase-concept** : « Ce site est le comptoir d'embarquement de La Fibre Air. » Un monde, un rôle pour le visiteur.
2. **Lexique** : 10–15 termes du monde, avec leur fonction. Ex. vol, destination, siège, visa, passeport, embarquement, valise.
3. **Table objet → fonction** : boarding pass → tarifs ; passeport → line-up ; tableau de vol → infos + compte à rebours ; plan de vol → programme.
4. **3 à 5 dispositifs signature** : découpe papier, tampon, rotation, texture imprimée, palette d'encres. Ils doivent tenir sur toutes les sections, pas seulement le hero.
5. **Garde-fous** : dates, prix, lieu, conditions, FAQ et légal restent **littéraux**. La métaphore habille la navigation, jamais l'information critique.

### Tests de sortie

- Retire les photos et les titres : le concept tient-il encore ?
- Un utilisateur pressé comprend-il la fonction sans décoder la métaphore ?
- Chaque section a-t-elle un nom diégétique **et** une fonction évidente ?
- Le concept survit-il à 320 px et en reduced-motion ?

### Exemple

| Élément réel | Objet diégétique | Garde-fou |
|---|---|---|
| Tarifs | Carte d'embarquement | Prix, inclus/option, CTA littéraux |
| Line-up | Passeport + visas | Noms, styles, dates lisibles |
| Infos pratiques | Tableau de vol à palettes | `dl.sr-only` avec les mêmes valeurs |
| Programme | Plan de vol pointillé | Horaires et lieux littéraux |
| CTA final | « Embarquement » | Le bouton dit « Réserver mon billet » |

---

## 5. Trois directions, puis une

Quand le brief est ambigu, propose **trois directions en une phrase** :

```
A. Editorial/Swiss — Instrument Serif + Jakarta, papier chaud, filets 1px,
   signature : index de projets au survol flottant.
B. Precision Technical Dark — Geist + Geist Mono, obsidienne froide, accent ambre,
   signature : terminal produit réel dans le hero.
C. Warm Tactile — Fraunces + Manrope, sable/argile, ombres douces,
   signature : cartes qui se soulèvent comme du papier.
D. Pop Poster — Unbounded + Barlow + Doto, encres plates, découpes,
   signature : objets diégétiques (billet, passeport, tableau).
```

Fais choisir, puis engage-toi. Ne mélange pas trois directions dans une même page.

---

## 6. Respecter une marque existante

- Reprends les couleurs de marque **en OKLCH**, même si la source est en HEX.
- Vérifie le contraste des couleurs de marque : une couleur de logo n'est pas toujours une couleur de texte.
- Conserve le logo, le ton et les éléments recognoscibles, sauf demande de rebrand.
- Si la marque est faible (pas de tokens, pas de fonts), propose une évolution, pas une rupture.

---

## 7. Sourcing des assets

- **Images** : Unsplash, Pexels, ou assets client. Vérifie la licence, télécharge et self-host ; ne hotlink jamais une image externe en production.
- **Illustrations/icônes** : Lucide, Phosphor, ou SVG maison. Une seule famille, une seule épaisseur de trait.
- **Polices** : Google Fonts, Fontshare, ou fichiers client. Self-host en production, subset, `font-display: swap`.
- **Preuves** : logos clients monochromes, chiffres réels, citations avec nom/poste/contexte. Si tu n'as pas la preuve, n'invente pas un faux logo.
- **Screenshots produit** : code une micro-UI réelle plutôt qu'une image floue.

---

## 8. Definition of done par archétype

**Editorial / Swiss**
- Une grille et des filets visibles, pas une pile de cartes.
- Deux familles maximum, tracking serré sur les gros titres.
- Une signature éditoriale (index, poster, marge, folio).

**Precision Technical Dark**
- Surfaces obsidienne, hairlines, lumière zénithale cohérente.
- Mono réservée aux métadonnées, jamais au corps.
- Une micro-UI produit réelle, pas un faux dashboard flou.

**Warm Tactile / Craft**
- Matière : grain, ombres douces, rayons généreux, pas de plastique.
- Palette chaude calibrée, pas de beige fade.
- Un détail tactile (press, lift, papier).

**Spatial / Immersive**
- Rythme au scroll, `100dvh`/`svh`, typo monumentale fluide.
- Performance 3D maîtrisée, pause hors écran, reduced-motion.
- Un moment fort, pas une animation permanente.

**Neo-Brutalist / Avant-Garde**
- Grille visible, contrastes francs, typo condensée.
- Une rupture assumée, pas du désordre gratuit.
- Accessibilité maintenue malgré le style.

**Pop Poster / Événementiel**
- 4–6 encres plates + papier + encre ; AA vérifié **par paire encre/fond**, pas seulement par thème.
- 3–5 rôles typographiques réellement utilisés ; ≤ 6 fichiers, ≤ 2 preloads.
- Un système de découpe/rotation/texture cohérent, pas des stickers dispersés. Une seule zone « forte » par viewport.
- Un concept diégétique avec lexique et table objet → fonction ; infos critiques littérales.
- Au moins un objet physique animé (tableau, pile, billet, passeport) avec fallback tactile/reduced-motion.
- Test d'affiche : 5 secondes, niveaux de gris, 320 px, zoom 200 %.

---

## 9. Invariants vs heuristiques

- **Invariants** : WCAG AA, clavier, focus, reduced-motion, sémantique, CLS, pas d'overflow, pas d'erreur console.
- **Heuristiques** : archétype, fonts, rayons, ombres, durées, densité. Elles se cassent avec une raison écrite, pas par accident.

**Diversité** : un **système de signature de 3 à 5 dispositifs** récurrents, pas une décision isolée. Pas de bleu par défaut, pas de dark SaaS systématique, pas de même hero réutilisé. Si deux projets se ressemblent, change la matière ou la typo, pas seulement l'accent.
