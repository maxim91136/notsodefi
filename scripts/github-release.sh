#!/bin/bash
#
# Legt das GitHub-Release für die Version in VERSION an (wird vom Workflow release.yml aufgerufen).
# Der Text kommt aus dem passenden Abschnitt in CHANGELOG.md. Lokal testen: DRY_RUN=1 bash scripts/github-release.sh
#
set -euo pipefail

version="$(tr -d '[:space:]' < VERSION)"
tag="v${version}"

if [ -z "${DRY_RUN:-}" ] && gh release view "$tag" >/dev/null 2>&1; then
  echo "Release ${tag} existiert schon, nichts zu tun."
  exit 0
fi

notes="$(awk -v v="$version" '
  index($0, "## [" v "]") == 1 { found = 1; next }
  found && /^## \[/ { exit }
  found { print }
' CHANGELOG.md | sed -e :a -e '/^[[:space:]]*$/{$d;N;ba' -e '}')"

if [ -z "$(printf '%s' "$notes" | tr -d '[:space:]')" ]; then
  echo "Fehler: In CHANGELOG.md fehlt der Abschnitt für ${version}." >&2
  exit 1
fi

if [ -n "${DRY_RUN:-}" ]; then
  printf '%s\n\n%s\n' "Release ${tag}:" "$notes"
  exit 0
fi

gh release create "$tag" --target "${GITHUB_SHA:?}" --title "$tag" --notes "$notes" --latest
echo "Release ${tag} angelegt."
