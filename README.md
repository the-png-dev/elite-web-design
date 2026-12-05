# Elite Web Design

Skill pour agents de code (Claude Code, ZCode, Cursor…) qui transforme la génération de sites et d'applications web en travail de **Principal Design Engineer & Creative Director**.

Objectif : des interfaces qui semblent conçues sur mesure par un studio d'élite — jamais générées à la chaîne par une IA.

## Ce que le skill impose

- **Tolérance zéro contre le "AI Slop"** : pas de dégradés néon violet/cyan sur fond noir, pas d'`Inter` en titrage Display, pas de grilles de 3 cartes identiques sous un hero centré, pas de copywriting factice (« Propulsez votre productivité »), pas d'emojis décoratifs en UI pro.
- **Workflow en 5 phases** : diagnostic & direction artistique → architecture des tokens → grille & typographie → craft & micro-interactions → quality gate automatisée.
- **Cinq archétypes esthétiques** à choisir explicitement : Editorial/Swiss, Precision Technical Dark, Warm Tactile, Spatial/Immersive, Neo-Brutalist.
- **Système contraint** : 3 polices max (Display + Body + Mono), palette dual-theme en OKLCH (60/30/10), une « signature interaction » propre au projet.
- **Craft vérifiable** : rayons concentriques exacts, courbes Expo/Quint Out, `min-h-dvh`, `tabular-nums`, zéro CLS, tous les états (`:hover`, `:focus-visible`, `loading`, `empty`, `error`).

## Structure

```
elite-web-design/
├── SKILL.md                          # Le skill : règles, workflow, index
├── references/
│   ├── layout-and-composition.md     # Grilles, heroes, bento, arc narratif, footers
│   ├── product-ui-and-apps.md        # Dashboards, data tables, Cmd+K, dataviz, UX
│   ├── media-and-visuals.md          # Photos, scrims, SVG, glassmorphism, WebGL
│   ├── typography-and-color.md       # OKLCH, pairings typographiques
│   ├── motion-physics.md             # Physique du mouvement, motion/react, CSS moderne
│   └── architecture-and-craft.md     # 12 détails invisibles (optique, bordures, a11y)
├── assets/
│   ├── design-tokens.css             # Tokens Tailwind v4, light + dark
│   └── craft-patterns.tsx            # Composants React de référence
└── scripts/
    └── audit-ui.mjs                  # Audit Playwright (desktop + mobile)
```

## Installation

Clone dans le dossier de skills de ton agent :

```bash
git clone https://github.com/the-png-dev/elite-web-design.git \
  ~/.zcode/skills/elite-web-design
```

Ou pour un setup partagé entre agents :

```bash
git clone https://github.com/the-png-dev/elite-web-design.git \
  ~/.agents/skills/elite-web-design
```

Le skill est déclenché automatiquement dès qu'une demande touche au design ou à l'implémentation d'une interface (site, landing, app, dashboard, composant).

## Audit automatisé

La phase 5 peut lancer un audit Playwright sur le serveur local : captures desktop `1440×900` et mobile `375×812`, plus vérifications de contraste et d'overflow.

```bash
node scripts/audit-ui.mjs http://localhost:3000 [dossier-sortie]
```

Prérequis : `playwright` installé dans le projet audité.

```bash
npm i -D playwright && npx playwright install chromium
```

## Licence

Aucune licence n'est encore attachée à ce dépôt — ajoute un fichier `LICENSE` (MIT, Apache-2.0…) avant de le partager si tu veux définir des droits explicites.
