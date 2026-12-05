# Thèmes, Frameworks & Compatibilité

Le design system doit survivre au framework, à la version de Tailwind et au thème système.

---

## 1. Stratégie de thème

**Source de vérité** : `data-theme="light"|"dark"` sur `<html>`. Le système (`prefers-color-scheme`) sert de défaut, jamais de second système parallèle.

```html
<html lang="fr" data-theme="dark">
```

- `color-scheme: light` / `dark` dans chaque thème : scrollbars, champs natifs, autofill.
- Sans attribut, le CSS suit `prefers-color-scheme`.
- L'utilisateur peut forcer clair/sombre ; son choix est persisté.
- Pas de thème stocké uniquement côté serveur sans script client : risque de FOUC.

---

## 2. Script anti-FOUC

À placer dans le `<head>`, avant tout CSS :

```html
<script>
  (function () {
    try {
      var saved = localStorage.getItem("theme");
      var dark = saved === "dark" || (!saved && matchMedia("(prefers-color-scheme: dark)").matches);
      var theme = dark ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (e) {}
  })();
</script>
```

En React, `<ThemeScript />` de `craft-patterns.tsx` rend ce script. En Next.js App Router, place-le dans `<head>` ou utilise `next/script` avec `strategy="beforeInteractive"`.

---

## 3. Toggle accessible

- Bouton avec `aria-label` qui décrit l'action (« Passer en thème sombre »).
- `aria-pressed` reflète l'état sombre.
- Icônes soleil/lune avec `aria-hidden="true"`.
- Le clic met à jour `data-theme`, `color-scheme` et `localStorage`.
- Le toggle ne doit pas provoquer de rechargement ni de flash.

`<ThemeToggle />` de `craft-patterns.tsx` implémente ce comportement.

---

## 4. Tailwind v4 et le variant `dark:`

Le variant `dark:` par défaut suit `prefers-color-scheme`, pas `[data-theme]`. Le starter corrige :

```css
@custom-variant dark {
  &:where([data-theme="dark"], [data-theme="dark"] *) { @slot; }
  @media (prefers-color-scheme: dark) {
    &:where(:root:not([data-theme]), :root:not([data-theme]) *) { @slot; }
  }
}
```

**Règle** : privilégie les tokens sémantiques (`bg-surface-1`, `text-ink-muted`) aux classes `dark:bg-…`. Le thème doit fonctionner sans une seule classe `dark:`.

---

## 5. Multi-marque / multi-pages

Pour un site avec plusieurs directions artistiques, scope les tokens par classe de thème :

```css
.theme-editorial {
  --surface-0: oklch(0.971 0.011 86);
  --ink-primary: oklch(0.205 0.014 68);
  --accent-base: oklch(0.485 0.148 33);
  --f-display: "Instrument Serif", Georgia, serif;
}

.theme-tech {
  --surface-0: oklch(0.138 0.012 258);
  --ink-primary: oklch(0.945 0.006 255);
  --accent-base: oklch(0.805 0.145 74);
  --f-display: "Geist", system-ui, sans-serif;
}
```

Chaque section porte sa classe ; les composants consomment les variables. Ne duplique pas les composants pour changer une palette.

---

## 6. Matrice frameworks

| Stack | Points d'attention |
|---|---|
| **Next.js App Router** | Server Components par défaut ; `"use client"` au niveau du composant interactif ; `metadata` pour le SEO ; `next/font` pour les fontes ; scripts dans `<head>`. |
| **Next.js Pages** | `_document.tsx` pour `lang`, script de thème ; `next/head` pour les métadonnées. |
| **Vite + React** | `index.html` pour `lang` et le script anti-FOUC ; CSS importé dans `main.tsx`. |
| **Astro** | `layout.astro` avec `<slot />` ; îlots React/Vue uniquement pour l'interactif ; `client:visible`/`client:idle` selon le besoin. |
| **Vue / Nuxt** | `useHead` pour les métadonnées ; `app.vue` pour le script de thème ; classes Tailwind identiques. |
| **Svelte / SvelteKit** | `app.html` pour `lang` et le script ; `+layout.svelte` pour le provider. |
| **HTML/CSS vanilla** | Les tokens et utilitaires fonctionnent ; les patterns React ne s'appliquent pas, réimplémente en JS natif. |

**Frontière client** : les composants `craft-patterns.tsx` sont `"use client"`. Importe-les dans un composant client, pas directement dans un Server Component.

---

## 7. Tailwind v3

Le starter utilise `@theme`, `@utility`, `@custom-variant` : **v4 uniquement**. En v3 :

```js
// tailwind.config.js
module.exports = {
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        surface: {
          0: "var(--surface-0)",
          1: "var(--surface-1)",
          2: "var(--surface-2)",
        },
        ink: {
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
        },
      },
    },
  },
};
```

Et garde les variables `:root` / `[data-theme="dark"]` du starter, sans les blocs `@theme`/`@utility`. Réécris `hairline-card` en classe CSS classique.

---

## 8. Bibliothèques de composants

- **Base UI**, **Radix UI**, **React Aria Components** : logique clavier/focus fiable, style Tailwind par-dessus.
- Ne réimplémente pas un dialog, un combobox ou un menu sans raison.
- Vérifie le support des Server Components et la taille du bundle.
- Une librairie de composants ne remplace pas une direction artistique : style-la, ne la livre pas brute.

---

## 9. Support navigateur

| Fonction | Support | Fallback |
|---|---|---|
| `@starting-style` | Chrome 117+, Safari 17.5+ | Transition JS ou apparition simple |
| `transition-behavior: allow-discrete` | Chrome 117+, Safari 17.4+ | `display` immédiat |
| `:has()` | moderne | classe JS |
| Container queries | moderne | media queries |
| `color-mix()` | moderne | valeur calculée |
| `text-wrap: balance/pretty` | moderne | retour ligne normal |

Ne bloque pas le contenu si une fonction manque : le fallback doit rester lisible et utilisable.

---

## 10. Pipeline de tokens

- Une source (Figma variables, JSON, CSS) → un export → un fichier de tokens.
- Nomme par **rôle** (`surface-1`, `ink-muted`, `accent-base`), pas par valeur (`gray-100`, `blue-500`).
- Les tokens de marque et les tokens sémantiques sont deux couches.
- Toute modification de couleur passe `npm run check:contrast`.
