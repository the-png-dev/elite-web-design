#!/usr/bin/env bash
# Synchronise le skill vers les dossiers d'installation locaux.
# Usage : ./scripts/sync-install.sh
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd)"
DESTS=(
  "$HOME/.zcode/skills/elite-web-design"
  "$HOME/.agents/skills/elite-web-design"
)

for dest in "${DESTS[@]}"; do
  mkdir -p "$dest"
  rsync -a --delete \
    --exclude '.git' \
    --exclude '.github' \
    --exclude 'node_modules' \
    --exclude '.DS_Store' \
    "$SRC/" "$dest/"
  echo "→ $dest"
done

echo "Skill synchronisé depuis $SRC"
