#!/usr/bin/env bash
# Enable GitHub Pages for this repo (run once after: gh auth login)
set -euo pipefail

REPO="${1:-hgp22/FReader}"
OWNER="${REPO%%/*}"
NAME="${REPO##*/}"

if ! gh auth status >/dev/null 2>&1; then
  echo "Run: gh auth login"
  exit 1
fi

echo "Enabling GitHub Pages for ${REPO} (gh-pages branch)..."
gh api -X POST "repos/${REPO}/pages" \
  --input - <<EOF
{
  "build_type": "legacy",
  "source": {
    "branch": "gh-pages",
    "path": "/"
  }
}
EOF

echo ""
echo "Pages enabled. Site URL:"
echo "  https://${OWNER}.github.io/${NAME}/"
echo ""
echo "If the site does not appear immediately, wait 1–2 minutes and hard-refresh."
