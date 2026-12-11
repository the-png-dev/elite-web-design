# SEO, Sémantique & Internationalisation

Un beau site invisible ne sert à personne. La sémantique est aussi une exigence d'accessibilité.

---

## 1. Le shell du document

```html
<!doctype html>
<html lang="fr" dir="ltr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Titre réel — 60 caractères max</title>
    <meta name="description" content="Bénéfice concret, audience, preuve. 150 caractères max." />
    <link rel="canonical" href="https://example.com/page" />
    <meta name="theme-color" content="#f7f5f0" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0b0c10" media="(prefers-color-scheme: dark)" />

    <meta property="og:type" content="website" />
    <meta property="og:title" content="…" />
    <meta property="og:description" content="…" />
    <meta property="og:image" content="https://example.com/og.png" />
    <meta property="og:url" content="https://example.com/page" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <a class="skip-link" href="#main">Aller au contenu</a>
    <header>…</header>
    <main id="main">…</main>
    <footer>…</footer>
  </body>
</html>
```

- Un seul `h1` par page, puis `h2`/`h3` sans sauter de niveau.
- `header`, `nav`, `main`, `footer` : des vrais landmarks, pas des `div`.
- Le `title` et la `meta description` sont uniques par page.
- L'image OG fait 1200×630, texte lisible en petit.

---

## 2. Données structurées

Ajoute du JSON-LD quand le contenu s'y prête :

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Studio Exemple",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "sameAs": ["https://www.linkedin.com/company/exemple"]
}
</script>
```

Types utiles : `Organization`, `WebSite`, `Product`, `SoftwareApplication`, `Article`, `FAQPage`, `BreadcrumbList`, `Event`, `MusicEvent`, `Festival`, `EducationEvent`. Ne balise que ce qui est visible sur la page.

Pour un événement, le JSON-LD porte les dates, le lieu, le statut et l'offre :

```json
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "name": "Nom de l'événement",
  "startDate": "2027-06-03",
  "endDate": "2027-06-06",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": { "@type": "Place", "name": "Malte", "address": { "@type": "PostalAddress", "addressCountry": "MT" } },
  "offers": { "@type": "Offer", "price": "200", "priceCurrency": "EUR", "availability": "https://schema.org/InStock" }
}
```

Un `eventStatus` ou un prix faux est pire que pas de JSON-LD : il se désynchronise et trompe les moteurs.

---

## 3. URLs, crawl et rendu

- URLs lisibles, minuscules, sans paramètres inutiles.
- `sitemap.xml` + `robots.txt` ; canonical cohérent.
- Pages marketing en SSR/SSG. Évite le contenu client-only pour le SEO.
- Un seul domaine canonique, redirections 301 propres.
- Liens internes descriptifs (« voir les tarifs »), pas « cliquez ici ».
- `hreflang` si plusieurs langues, avec URLs distinctes et `x-default`.
- **Campagne / événement** : URL stable (`/edition-2027`), redirection de l'édition précédente, page post-event conservée (galerie, remerciements) plutôt que supprimée. Le `lastmod` du sitemap suit les drops de line-up et l'ouverture/fermeture de la billetterie.

### Next.js (App Router)

```tsx
export const metadata = {
  title: "Titre réel — 60 caractères max",
  description: "Bénéfice concret, audience, preuve.",
  alternates: { canonical: "/page" },
  openGraph: { images: ["/og.png"] },
};
```

### Astro

```astro
---
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)} />
```

---

## 4. Internationalisation & RTL

- `lang` sur `<html>` et `dir="rtl"` pour l'arabe/hébreu.
- Utilise les **propriétés logiques** : `ms-`/`me-`, `ps-`/`pe-`, `start`/`end`, `text-align: start`.
- Les icônes directionnelles (flèches, chevrons) se retournent en RTL.
- Les nombres, dates, devises et pluriels passent par `Intl` (`Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.PluralRules`).
- Prévois l'expansion du texte : l'allemand peut être 30 % plus long que l'anglais.
- Ne concatène jamais des phrases traduites : utilise des messages avec placeholders.
- Les fontes latines ne couvrent pas l'arabe : prévois une famille par script.

```tsx
const price = new Intl.NumberFormat(locale, {
  style: "currency",
  currency: "EUR",
}).format(amount);
```

---

## 5. Contenu & maillage

- Une intention par page. Si la page répond à trois intentions, découpe.
- Un `h1` qui dit ce que c'est, pas un slogan.
- Les sections suivent l'arc : clarté → preuve → démonstration → réassurance → action.
- Chaque page a au moins un lien interne utile et un CTA clair.
- Les images ont un `alt` descriptif ; les images décoratives ont `alt=""`.
- Pas de texte informatif uniquement dans une image. **Exception** : un titre display peut être tracé en SVG si le texte réel est présent dans le DOM (`sr-only` ou visible), si le `h1` reste une vraie chaîne, et si le titre n'est pas du contenu CMS. Les prix, dates et conditions restent du texte.
- Pas de contenu caché pour le SEO.

---

## 6. Checklist

- [ ] `lang` + `dir` corrects.
- [ ] `title`, `meta description`, canonical, OG.
- [ ] Un seul `h1`, hiérarchie propre.
- [ ] `header`/`nav`/`main`/`footer` présents.
- [ ] `alt` sur toutes les images porteuses de sens.
- [ ] JSON-LD valide si pertinent.
- [ ] `sitemap.xml`, `robots.txt`, redirections.
- [ ] Contenu rendu côté serveur.
- [ ] `hreflang` et propriétés logiques si i18n.
- [ ] Aucun lien mort, aucun `href="#"`.
