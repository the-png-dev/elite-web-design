# Typographie Éditoriale & Système Colorimétrique OKLCH

## 1. Pourquoi OKLCH plutôt que HSL/HEX
HSL trompe l'œil : un jaune à 50% de luminosité paraît aveuglant comparé à un bleu à 50%. **OKLCH (`oklch(L C H)`)** garantit une luminosité perçue (`L`) constante quelle que soit la teinte (`H`).

### Recettes de palettes professionnelles
Choisis une teinte directrice `H` (ex: `255` bleu froid technique, `45` sable chaud, `155` sauge) :

**Mode Sombre Calibré (jamais de `#000000` brut sauf brutalisme OLED) :**
- Surface base : `oklch(0.13 0.012 H)`
- Surface élevée (cartes) : `oklch(0.17 0.014 H)`
- Surface interactive (hover) : `oklch(0.21 0.016 H)`
- Bordure subtile (`hairline`) : `oklch(1 0 0 / 0.08)`
- Bordure accentuée (hover) : `oklch(1 0 0 / 0.16)`
- Texte primaire (éviter `#FFFFFF` pur qui brûle la rétine) : `oklch(0.94 0.008 H)`
- Texte secondaire : `oklch(0.70 0.012 H)`
- Texte tertiaire / métadonnées : `oklch(0.52 0.012 H)`

**Mode Clair Éditorial (jamais de `#FFFFFF` clinique partout) :**
- Surface papier : `oklch(0.985 0.006 85)` (blanc chaud) ou `oklch(0.98 0.004 250)` (blanc minéral)
- Surface élevée : `oklch(1 0 0)` avec ombre ultra-diffuse ou bordure `oklch(0 0 0 / 0.07)`
- Encre primaire : `oklch(0.18 0.015 H)`
- Encre secondaire : `oklch(0.45 0.012 H)`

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
