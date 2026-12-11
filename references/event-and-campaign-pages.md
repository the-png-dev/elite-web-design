# Pages d'Événement, de Festival & de Campagne

Un site d'événement n'est pas une landing SaaS avec une photo. C'est une **page de décision datée** : le visiteur doit comprendre *quoi, où, quand, combien, avec qui* et acheter sans se perdre. La direction artistique peut être un monde ; la logistique reste littérale.

Utilise cette référence pour : festival, concert, conférence, expo, lancement produit, retraite, cours, drop de merch, soirée.

---

## 1. Anatomie canonique

| # | Section | Objectif | Contenu minimal | Pattern |
|---|---|---|---|---|
| 1 | **Hero** | Identifier + dater + convertir | Nom, date, lieu, CTA billetterie, board d'infos | Lockup d'affiche, vidéo/photo, objet diégétique |
| 2 | **Board d'infos** | Répondre sans scroller | Vol/édition, destination, dates, statut billetterie, compte à rebours | Tableau de vol, split-flap, grille label/valeur |
| 3 | **Récit / concept** | Donner envie et sens | 2–3 paragraphes, histoire, promesse, ambiance | Éditorial, collage, manifeste |
| 4 | **Offre** | Choisir un billet | Tiers, prix, inclus/option, CTA, conditions | Boarding pass, cartes, tableau comparatif |
| 5 | **Line-up / programme** | Prouver la promesse | Artistes, styles, jours, horaires, lieux | Passeport/visas, timeline, grille |
| 6 | **Galerie / preuve** | Rassurer | Photos de l'édition précédente, presse, UGC | Pile, lightbox, bandeau |
| 7 | **FAQ** | Lever les frictions | Transport, âge, hébergement, remboursement, accessibilité | `<details name>`, accordéon |
| 8 | **Last call** | Dernière conversion | Rappel date/prix, CTA, rareté réelle | Pleine largeur, contraste fort |
| 9 | **Newsletter / footer** | Rattraper les indécis | Annonce line-up, contact, réseaux, légal | Formulaire sobre + honeypot |

Adapte l'ordre : un événement gratuit peut inverser récit et offre ; un événement sold out remplace l'offre par une liste d'attente.

---

## 2. Hero d'événement

Le hero doit répondre en 3 secondes : **c'est quoi, c'est quand, c'est où, je fais quoi**.

- **Lockup** : nom de l'événement + édition (XXL, 2027) + tagline. Le nom peut être un logo SVG ; le `h1` garde un texte réel (`sr-only` si nécessaire).
- **Board** : 4–6 paires label/valeur, alignées, `tabular-nums`, lisibles sans JS. C'est le composant le plus utile du genre.
- **CTA** : un seul primaire (« Réserver mon billet »), un secondaire (« Voir le line-up »). Le CTA décrit l'action, pas l'ambiance.
- **Média** : vidéo courte ou photo forte, avec poster. Le texte ne dépend jamais de la vidéo.
- **Statut** : billetterie ouverte / early bird / dernière chance / sold out. Un statut réel, daté, pas une fausse urgence.

```html
<h1>
  <span class="sr-only">La Fibre Trip XXL, festival afro-francophone à Malte, du 3 au 6 juin 2027</span>
  <svg aria-hidden="true" focusable="false">…</svg>
</h1>
```

---

## 3. Board d'infos & compte à rebours

Le board est un **objet**, pas une carte de stats. Il porte les mêmes informations que le hero, dans une forme mémorable.

- Structure accessible : un `<dl>` réel, le visuel en `aria-hidden="true"`.
- Compte à rebours : cible ISO dans un attribut (`data-depart="2027-06-02T22:00:00Z"`), valeurs initiales rendues côté serveur, mise à jour JS seulement si présente.
- Unités : jours / heures / minutes / secondes, `font-variant-numeric: tabular-nums`, pas de largeur qui saute.
- Split-flap : une tuile par caractère, `--n-*` pour dimensionner, container query pour réduire. En reduced-motion, affiche directement le texte final.
- Si le board est purement décoratif, il doit quand même exister une version texte visible ou `sr-only` avec les mêmes valeurs.

---

## 4. Offre & billetterie

### Tiers

Chaque tier répond à : **pour qui, combien, qu'est-ce qui est inclus, qu'est-ce qui est en option**.

| Tier | Prix | Inclus | Option | CTA |
|---|---|---|---|---|
| General Admission | 200 € | Concerts, soirées | Boat party | Réserver |
| VIP | 300 € | + accès anticipé, zone devant | Boat party réduite | Réserver |

- Affiche le prix TTC, la devise, les frais éventuels, la date de fin d'un tarif.
- « Inclus dans le billet » / « En option » / « Surprise » : trois badges suffisent, avec un sens réel.
- Évite les faux prix barrés et les compteurs artificiels. Une rareté non vérifiable est une dette de confiance.

### États

Prévois : `early bird`, `standard`, `last call`, `sold out`, `waitlist`, `closed`, `post-event`. Chaque état a son copy et son CTA ; jamais un bouton mort.

### Boarding pass

Si tu utilises un billet comme carte de tarif :

- garde une hiérarchie lisible : prix, nom du tier, inclus, CTA ;
- la perforation et la découpe sont décoratives, pas des zones cliquables ;
- le focus ring doit rester visible malgré le `clip-path` ;
- le billet ne remplace pas un vrai résumé textuel (prix + inclus) pour les lecteurs d'écran.

---

## 5. Line-up & programme

- **Line-up** : cartes avec nom, style, jour, photo, lien. Les artistes non annoncés sont des slots « à venir » explicites, pas des cartes vides.
- **Drops** : si le line-up est annoncé progressivement, prévois un état « X / Y annoncés » et une date de prochaine annonce.
- **Programme** : jours en colonnes ou timeline ; horaires, lieu, inclus/option. Le tri par jour est plus utile qu'un tri par artiste.
- **Filtres** : si plusieurs scènes/jours, filtres accessibles (boutons, `aria-pressed`), pas un drag horizontal.
- **Scroll narratif** : un passeport à pages ou une timeline pinnée est un moment fort ; prévois une version statique en mobile/reduced-motion et un lien d'ancre vers la liste complète.

---

## 6. Galerie, preuve & réassurance

- Photos réelles de l'édition précédente, avec crédit et `alt` utile (« foule devant la scène, téléphones levés »).
- Lightbox : `<dialog>`, focus trap natif, `Escape`, compteur, pas d'auto-play.
- Preuve : nombre d'éditions, capacité, presse, citations. Pas de faux témoignages.
- Réassurance : paiement en plusieurs fois, remboursement, revente officielle, accessibilité, contact humain.

---

## 7. FAQ logistique

La FAQ d'un événement n'est pas un argumentaire : c'est un **mode d'emploi**.

Questions types :

- Comment payer / en plusieurs fois ?
- Que comprend le billet ? La boat party est-elle incluse ?
- Où et quand récupérer le bracelet ?
- Comment revendre mon billet ?
- Quand le line-up sera-t-il complet ?
- Âge minimum, accessibilité, transport, hébergement, météo, objets interdits.

Utilise `<details name="faq">` pour un accordéon exclusif natif, avec un `<h3>` dans le `<summary>`. Ajoute un lien de contact réel à la fin.

---

## 8. Last call & urgence honnête

- Rappelle la date, le lieu, le prix et ce qui se passe après le clic.
- « Dernière chance » seulement si c'est vrai et daté.
- Si sold out : liste d'attente, revente officielle, édition suivante — pas un CTA qui échoue.
- Le last call peut être la section la plus contrastée de la page : c'est un moment de conversion, pas un rappel discret.

---

## 9. Newsletter & consentement

- Un seul champ visible (e-mail), un bouton explicite, une phrase sur l'usage (« Ton e-mail sert uniquement à t'annoncer le line-up »).
- Honeypot : champ caché avec un label explicite pour les humains (« Ne pas remplir »), `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"` sur le wrapper. Ne piège pas les lecteurs d'écran.
- Double opt-in si le volume est important ; lien de désinscription dans chaque envoi.
- Ne bloque pas la lecture avec une modale newsletter.

---

## 10. Cycle de campagne

| Phase | Objectif | À préparer |
|---|---|---|
| **Annonce** | Créer l'attente | Hero, date, lieu, compte à rebours, newsletter |
| **Ouverture** | Convertir tôt | Tiers, early bird, FAQ, paiement |
| **Drops** | Relancer | Line-up progressif, notifications, UGC |
| **Last call** | Fermer | Rareté réelle, rappel logistique, support |
| **Sold out** | Rediriger | Liste d'attente, revente, édition suivante |
| **Post-event** | Capitaliser | Galerie, remerciements, teaser suivant |

Prévois les états dans le CMS/CMS-lite, pas en dur dans le HTML.

---

## 11. SEO, partage & données structurées

- `title` : nom + édition + lieu + dates. `description` : promesse + dates + CTA.
- OG image 1200×630 avec le lockup, le lieu et les dates. `og:image:alt` réel.
- `hreflang` + `x-default` si FR/EN.
- JSON-LD `MusicEvent` (ou `Festival`, `Event`, `EducationEvent`) :

```json
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "name": "La Fibre Trip XXL",
  "startDate": "2027-06-03",
  "endDate": "2027-06-06",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "Malte",
    "address": { "@type": "PostalAddress", "addressCountry": "MT" }
  },
  "offers": {
    "@type": "Offer",
    "price": "200",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock",
    "url": "https://exemple.fr/billets"
  },
  "organizer": { "@type": "Organization", "name": "La Fibre" }
}
```

Ne balise que ce qui est visible et vrai. Un `eventStatus` faux est pire que pas de JSON-LD.

---

## 12. Contenus à exiger

- Logo vectoriel + variantes (clair, sombre, monochrome).
- Photos : 8–20 images, droits confirmés, recadrages portrait/paysage.
- Vidéo : 6–15 s, sans parole ou sous-titrée, poster.
- Line-up : noms, styles, jours, photos, liens.
- Tarifs : prix, inclus, options, frais, dates de validité.
- Logistique : lieu exact, accès, âge, hébergement, accessibilité, remboursement.
- Légal : mentions, confidentialité, cookies, CGV.
- Contacts : support billetterie, presse, partenariats.

---

## 13. Checklist avant livraison

- [ ] Les 4 questions (quoi/où/quand/combien) sont répondables au-dessus de la ligne de flottaison.
- [ ] Un seul CTA primaire par écran ; chaque CTA décrit ce qui se passe après.
- [ ] Aucun état de billetterie mort (sold out, fermé, erreur).
- [ ] Dates, prix, lieu, conditions identiques partout (hero, board, offre, FAQ, footer).
- [ ] Board : `dl` réel + visuel `aria-hidden` ; compte à rebours lisible sans JS.
- [ ] Line-up : slots à venir explicites, pas de cartes vides.
- [ ] FAQ : `<details name>`, réponses vraies, contact réel.
- [ ] Newsletter : honeypot accessible, usage expliqué, pas de modale bloquante.
- [ ] Vidéo : poster, pause, `playsinline`, reduced-motion.
- [ ] JSON-LD valide, OG image datée, hreflang cohérent.
- [ ] Test mobile 375 px : le board et les billets ne débordent pas.
- [ ] Test à 5 secondes : un inconnu sait quoi, où, quand, combien.
