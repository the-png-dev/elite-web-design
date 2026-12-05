# Copywriting & Microcopy

Le design porte le contenu ; il ne le remplace pas. Une page magnifique avec du copy générique reste un template.

---

## 1. Voix

Définis-la en trois adjectifs et une phrase d'exemple :

```
Voix : précise, calme, concrète.
Exemple : « Vos factures sont prêtes le 2 de chaque mois. Pas de relance, pas d'export manuel. »
```

Évite : « révolutionnaire », « propulsé par l'IA », « next-gen », « solution innovante », « transformez votre », « libérez votre potentiel ».

---

## 2. Hero

Formule : **résultat concret + audience + mécanisme**.

```
Mauvais : « Propulsez votre productivité avec notre plateforme next-gen. »
Bon      : « Clôturez votre comptabilité en 2 jours, pas en 2 semaines. »
```

- Un seul `h1`, 6 à 12 mots.
- Un sous-titre qui précise pour qui et comment, 1 à 2 phrases.
- Un CTA principal, un secondaire maximum.
- Une preuve discrète (logo, chiffre, citation) si elle est réelle.

---

## 3. CTA

Formule : **verbe + objet + réduction de risque**.

- « Créer mon premier projet » plutôt que « Commencer ».
- « Voir une démo de 3 min » plutôt que « En savoir plus ».
- „Essayer gratuitement — sans carte“ plutôt que « S'inscrire ».

Le CTA doit décrire ce qui se passe après le clic. Pas de bouton mort, pas de `href="#"`.

---

## 4. Microcopy

| Contexte | À écrire | À éviter |
|---|---|---|
| Champ | « Adresse e-mail professionnelle » + hint « Pour vous envoyer le rapport. » | « E-mail » seul |
| Erreur | « Cette adresse existe déjà. Connectez-vous ou utilisez-en une autre. » | « Erreur 422 » |
| Vide | « Aucun projet pour l'instant. Créez-en un pour voir vos métriques. » + bouton | « Aucune donnée » |
| Chargement | « Analyse de vos données… » + skeleton fidèle | Spinner nu |
| Succès | « Projet créé. Invitez votre équipe. » + action suivante | « Succès ! » |
| Destructif | « Supprimer définitivement 12 fichiers ? Cette action est irréversible. » | « Êtes-vous sûr ? » |
| Recherche vide | « Aucun résultat pour “facture”. Essayez “factures” ou “paiement”. » | « 0 résultat » |

Règles :

- Une idée par phrase. 15 à 20 mots maximum dans l'UI.
- Le bouton dit ce qu'il fait ; le titre dit où on est.
- Les erreurs disent **ce qui s'est passé** et **comment corriger**.
- Les états vides proposent une action, pas une plainte.
- Les confirmations destructives nomment l'objet et la conséquence.

---

## 5. Preuve

- Chiffres précis : « 12 400 factures par mois », pas « des milliers ».
- Citations avec nom, poste, entreprise, contexte : « Le closing nous prenait 9 jours ; il prend 2. » — Camille R., DAF, 40 personnes.
- Logos clients monochromes, avec autorisation.
- Études de cas : problème → décision → résultat mesuré.
- Pas de faux témoignage, pas de « John Doe, CEO », pas de logo inventé.

---

## 6. Français / anglais

- Écris dans la langue de l'interface, pas dans un mélange.
- En français : évite les calques (« adresser un problème », « supporter » pour « prendre en charge »).
- En anglais : phrases courtes, verbes actifs, pas de jargon creux.
- Les unités, devises et dates suivent la locale (`Intl`).
- Les textes légaux et RGPD ne s'inventent pas : signale ce qui doit être validé.

---

## 7. Checklist

- [ ] Le `h1` dit ce que c'est, pas un slogan.
- [ ] Chaque CTA décrit l'action suivante.
- [ ] Aucun placeholder, aucun Lorem ipsum, aucun « John Doe ».
- [ ] Les erreurs sont humaines et actionnables.
- [ ] Les états vides, chargement et succès sont écrits.
- [ ] Les chiffres et citations sont réels ou signalés comme fictifs.
- [ ] Le ton est cohérent d'un bout à l'autre.
- [ ] Le copy est relu à voix haute : une phrase = une idée.
