#!/usr/bin/env bash
# Enable GitHub Pages for this repo (run once after: gh auth login)
set -euo pipefail

REPO="${1:-hgp22/FReader}"

echo "Enabling GitHub Pages (GitHub Actions source) for ${REPO}..."
gh api -X POST "repos/${REPO}/pages" \
  -f build_type=workflow

echo ""
echo "Done. Re-run the workflow, then open:"
echo "  https://${REPO%%/*}.github.io/${REPO##*/}/"
