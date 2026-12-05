# Process, Brief & Scope

Un bon design commence par une contrainte comprise, pas par une palette.

---

## 1. Choisir la bonne cérémonie

| Scope | Surface | Étapes | Sortie attendue |
|---|---|---|---|
| **S** | Un composant, un état, une modale | Lire `architecture-and-craft.md` + `accessibility.md`, coder, tester clavier | Composant + états + a11y |
| **M** | Une section, une page, un formulaire, une landing courte | Phase 0 allégée, Phase 1, puis 2 → 5 | Page complète + audit |
| **L** | Site, app, refonte, dashboard | Workflow complet + 3 directions + golden path | Direction validée + build + audit |

**Règle** : si la demande tient en une phrase (« ajoute un bouton de copie »), ne produis pas un dossier de direction artistique. Si la demande engage la marque (« refais notre site »), ne code pas avant d'avoir lu l'existant.

---

## 2. Phase 0 — audit de l'existant

Avant toute décision esthétique, réponds à ces questions :

1. **Stack** : framework, version de Tailwind, TypeScript, router, state, tests.
2. **Design system** : tokens existants, composants, iconographie, espacements, rayons, ombres.
3. **Marque** : logo, couleurs, fonts, ton éditorial, contraintes légales, charte.
4. **Contenu** : copy réelle, images, preuves, chiffres, CTA. Ce qui manque doit être signalé, pas inventé silencieusement.
5. **Contraintes** : navigateurs, performance, accessibilité, i18n, SEO, analytics, consentement.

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

---

## 4. Trois directions, puis une

Quand le brief est ambigu, propose **trois directions en une phrase** :

```
A. Editorial/Swiss — Instrument Serif + Jakarta, papier chaud, filets 1px,
   signature : index de projets au survol flottant.
B. Precision Technical Dark — Geist + Geist Mono, obsidienne froide, accent ambre,
   signature : terminal produit réel dans le hero.
C. Warm Tactile — Fraunces + Manrope, sable/argile, ombres douces,
   signature : cartes qui se soulèvent comme du papier.
```

Fais choisir, puis engage-toi. Ne mélange pas trois directions dans une même page.

---

## 5. Respecter une marque existante

- Reprends les couleurs de marque **en OKLCH**, même si la source est en HEX.
- Vérifie le contraste des couleurs de marque : une couleur de logo n'est pas toujours une couleur de texte.
- Conserve le logo, le ton et les éléments recognoscibles, sauf demande de rebrand.
- Si la marque est faible (pas de tokens, pas de fonts), propose une évolution, pas une rupture.

---

## 6. Sourcing des assets

- **Images** : Unsplash, Pexels, ou assets client. Vérifie la licence, télécharge et self-host ; ne hotlink jamais une image externe en production.
- **Illustrations/icônes** : Lucide, Phosphor, ou SVG maison. Une seule famille, une seule épaisseur de trait.
- **Polices** : Google Fonts, Fontshare, ou fichiers client. Self-host en production, subset, `font-display: swap`.
- **Preuves** : logos clients monochromes, chiffres réels, citations avec nom/poste/contexte. Si tu n'as pas la preuve, n'invente pas un faux logo.
- **Screenshots produit** : code une micro-UI réelle plutôt qu'une image floue.

---

## 7. Definition of done par archétype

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

---

## 8. Invariants vs heuristiques

- **Invariants** : WCAG AA, clavier, focus, reduced-motion, sémantique, CLS, pas d'overflow, pas d'erreur console.
- **Heuristiques** : archétype, fonts, rayons, ombres, durées, densité. Elles se cassent avec une raison écrite, pas par accident.

**Diversité** : une décision inattendue par projet. Pas de bleu par défaut, pas de dark SaaS systématique, pas de même hero réutilisé. Si deux projets se ressemblent, change la matière ou la typo, pas seulement l'accent.
