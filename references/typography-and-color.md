# Typographie Éditoriale & Système Colorimétrique

Deux régimes cohabitent : **OKLCH dual-theme** pour les produits et l'éditorial, **encres plates mono-thème** pour les affiches, événements et campagnes. Le choix se fait par archétype, pas par habitude.

---

## 0. Rôles typographiques

Une famille ne se choisit pas « parce qu'elle est belle », mais parce qu'elle a un **rôle**.

| Rôle | Fonction | Exemples | Budget |
|---|---|---|---|
| **Marque** | Logo, wordmark, édition | Fonte client ou SVG outline | 1, souvent en SVG |
| **Display** | Titres, lockups, affiche | Unbounded, Archivo Black, Clash Display | 1 |
| **Corps** | Paragraphes, UI, formulaires | Barlow, Public Sans, General Sans | 1 |
| **Données** | Chiffres, board, code, métadonnées | Doto, IBM Plex Mono, Geist Mono | 0–1 |
| **Accent** | Annotation manuscrite, tampon | Caveat, Gochi Hand | 0–1 |

Règles :

- **2 familles par défaut** (Display + Corps). **3 à 5 pour un Pop Poster**, si chaque rôle est réellement utilisé au moins deux fois.
- **≤ 6 fichiers** réellement chargés, **≤ 2 preloads**. Une famille variable couvre plusieurs poids.
- Chaque famille doit justifier sa présence : si elle n'apparaît qu'une fois, c'est une image, pas une fonte.
- Un titre tracé en SVG compte comme rôle Display : il ne coûte pas de fichier, mais il coûte de la maintenance (voir `media-and-visuals.md`).

---

## 1. Pourquoi OKLCH plutôt que HSL/HEX
HSL trompe l'œil : un jaune à 50% de luminosité paraît aveuglant comparé à un bleu à 50%. **OKLCH (`oklch(L C H)`)** garantit une luminosité perçue (`L`) constante quelle que soit la teinte (`H`).

### Recettes de palettes professionnelles
Choisis une teinte directrice `H` (ex: `255` bleu froid technique, `45` sable chaud, `155` sauge) :

**Mode Sombre Calibré (jamais de `#000000` brut sauf brutalisme OLED) :**
- Surface base : `oklch(0.125 0.012 H)`
- Surface élevée (cartes) : `oklch(0.165 0.014 H)`
- Surface interactive (hover) : `oklch(0.205 0.016 H)`
- Bordure subtile (`hairline`) : `oklch(1 0 0 / 0.08)`
- Bordure accentuée (hover) : `oklch(1 0 0 / 0.16)`
- Texte primaire (éviter `#FFFFFF` pur qui brûle la rétine) : `oklch(0.94 0.008 H)`
- Texte secondaire : `oklch(0.69 0.012 H)`
- Texte tertiaire / métadonnées : `oklch(0.62 0.012 H)` — AA sur les trois surfaces

**Mode Clair Éditorial (jamais de `#FFFFFF` clinique partout) :**
- Surface papier : `oklch(0.985 0.005 250)` (blanc minéral) ou `oklch(0.985 0.006 85)` (blanc chaud)
- Surface élevée : `oklch(0.995 0.003 H)` avec ombre ultra-diffuse ou bordure `oklch(0 0 0 / 0.07)`
- Encre primaire : `oklch(0.18 0.015 H)`
- Encre secondaire : `oklch(0.45 0.012 H)`
- Encre tertiaire : `oklch(0.53 0.010 H)` — AA sur `surface-0` et `surface-2`

Ces valeurs sont celles du starter. Toute modification passe `node scripts/check-contrast.mjs` : le texte normal doit rester ≥ 4.5:1, les composants UI ≥ 3:1.

---

### Palette d'affiche (encres plates)

Pour un Pop Poster, oublie les surfaces élevées et les dégradés de profondeur : une affiche a des **aplats**.

- **4 à 6 encres** + papier + encre. Une encre dominante (40–50 %), une secondaire (20–25 %), 1–2 accents (10 % chacun), le reste en papier/encre.
- **Champs durs** : chaque section est un aplat, pas une carte flottante. Un seul dégradé autorisé s'il est diégétique (ciel, mer, sable, coucher de soleil).
- **Pas de gris générique** : si tu as besoin d'une nuance, utilise `color-mix(in srgb, var(--ink) 62%, transparent)` ou un ton de l'encre.
- **Mono-thème assumé** : `color-scheme: light`, pas de toggle. Un site de festival n'a pas besoin d'un thème sombre ; il a besoin d'une affiche cohérente.

**Le piège : le contraste par champ.** Une encre unique ne marche pas sur tous les aplats. Exemple mesuré :

| Encre / fond | Ratio | Verdict |
|---|---|---|
| `#fff` / rose `#F867BA` | 2.75:1 | ❌ AA |
| `#111` / rose `#F867BA` | 6.87:1 | ✅ |
| `#fff` / bleu `#1E7FD8` | 4.13:1 | ❌ texte normal |
| `#fff` / bleu `#1A6FC0` | 5.17:1 | ✅ |
| `#111` / sable `#FDC04B` | 11.53:1 | ✅ |
| `#fff` / marine `#023563` | 12.41:1 | ✅ |

Règles :

- Choisis l'encre **par champ**, pas par thème : encre sombre sur les aplats clairs/saturés, papier sur les aplats sombres.
- Le blanc sur un aplat moyen sature (rose, bleu, vert) : réserve-le au texte large (≥ 24 px ou 18.66 px bold) et vérifie 3:1.
- Ne compense jamais par une graisse plus épaisse ou une ombre portée.
- Vérifie chaque paire : `node scripts/check-contrast.mjs --file assets/poster-tokens.css`.

`assets/poster-tokens.css` fournit une palette d'affiche de départ avec ses paires AA déclarées.

---

## 2. Pairings Typographiques Éprouvés (Google Fonts / Fontshare)

Choisis selon l'archétype du projet :

| Archétype | Titres (Display) | Corps (Body) | Technique (Mono) |
| :--- | :--- | :--- | :--- |
| **Éditorial Luxe / Architecture** | `Instrument Serif` ou `Cormorant Garamond` | `Plus Jakarta Sans` ou `DM Sans` | `IBM Plex Mono` |
| **Tech / SaaS Précision** | `Geist` ou `Satoshi` (Fontshare) | `Geist` ou `Public Sans` | `Geist Mono` ou `JetBrains Mono` |
| **Studio Créatif / Portfolio** | `Syne` ou `Clash Display` (Fontshare) | `General Sans` ou `Manrope` | `Space Mono` |
| **Fintech / Editorial Moderne** | `Newsreader` (avec italiques soignées) | `Plus Jakarta Sans` | `JetBrains Mono` |
| **Brutaliste / Industriel** | `Anton` ou `Bebas Neue` ou `Archivo Black` | `Archivo` ou `IBM Plex Sans` | `Fragment Mono` |
| **Pop Poster / Événement** | `Unbounded` ou `Archivo Black` ou `Clash Display` | `Barlow` ou `Public Sans` | `Doto` ou `JetBrains Mono` + une manuscrite (`Caveat`, `Gochi Hand`) |

---

## 3. Règles d'Or Typographiques en CSS

1. **Tracking (approche) dynamique** : Plus le texte est grand, plus il faut resserrer les lettres :
   - Hero (`>= 48px`) : `letter-spacing: -0.035em; line-height: 0.96;`
   - Titres (`24px - 40px`) : `letter-spacing: -0.025em; line-height: 1.1;`
   - Corps (`15px - 18px`) : `letter-spacing: -0.005em; line-height: 1.6;`
   - Sur-titres / Eyebrows (`11px - 12px` uppercase) : `letter-spacing: 0.08em; font-weight: 500;`
2. **Longueur de ligne lisible** : Toujours contraindre les paragraphes à `max-width: 62ch;` (55 à 68 caractères max).
3. **Équilibre automatique des retours à la ligne** :
   - Titres : `text-wrap: balance;` (évite les mots orphelins).
   - Paragraphes : `text-wrap: pretty;`
4. **Alignement des chiffres** :
   - Sur les prix, stats, compteurs, tableaux et horodatages : `font-variant-numeric: tabular-nums;` (empêche le texte de trembler quand un chiffre change).
5. **Rendu net sur macOS/iOS** : `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` sur les fonds sombres.

---

## 4. Chargement des fontes (performance)

Deux familles suffisent pour un produit ou un éditorial : **Display + Body**. Pour un Pop Poster, 3 à 5 rôles sont légitimes (marque, display, corps, données, manuscrite) — à condition que chacun serve réellement. La mono et la manuscrite ne se chargent que si elles sont visibles à l'écran.

- Préfère une **variable font** : un fichier couvre plusieurs poids.
- Self-host en production, subset latin/latin-ext, `font-display: swap`.
- Preload uniquement la fonte du hero (un seul fichier).
- Déclare une **fallback métrique** pour éviter le CLS :

```css
@font-face {
  font-family: "Display";
  src: url("/fonts/display.woff2") format("woff2");
  font-weight: 400 800;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153;
}

@font-face {
  font-family: "Display Fallback";
  src: local("Georgia");
  size-adjust: 105%;
  ascent-override: 92%;
  descent-override: 22%;
}
```

- Ne charge pas trois familles pour un site marketing : chaque fichier coûte du LCP.
- Les fontes de marque (logo) ne sont pas des fontes de texte.
- Vérifie les caractères réellement utilisés (accents, €, —, →) avant de subset.

---

## 5. Contraste typographique

- Un texte de moins de 24 px (ou 18.66 px bold) exige 4.5:1.
- Les métadonnées à 11–12 px sont du texte normal : pas de gris clair « élégant » qui échoue AA.
- Les placeholders, hints et labels comptent aussi.
- Ne compense pas un contraste faible par une graisse plus épaisse : ça reste illisible.
- Teste **chaque paire encre/fond réelle**, pas seulement les tokens de thème : un site d'affiche a 5–7 fonds.
- Teste les deux thèmes d'un produit et le mono-thème d'une campagne, pas l'un à la place de l'autre.
