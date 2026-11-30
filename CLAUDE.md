# CLAUDE.md – NotSoDeFi

Dieses Repo ist öffentlich. Keine Schlüssel, nichts Privates, keine internen Inhalte hier ablegen.

## Zu Sitzungsbeginn

- `git fetch` und auf den neuesten Stand von `main` gehen. Nur `main` zählt; alte Branches nicht als aktuellen Stand lesen.
- Die internen Arbeitsregeln dieses Projekts stehen im privaten Repo `maxim91136/dreierlabs` unter `post/projekte/notsodefi.md`. Vor jeder Änderung lesen; sie gelten zusätzlich.

## Projekt

Siehe README.md und STRUCTURE.md. Next.js, Build: `npm run build` (danach `scripts/csp.mjs` für CSP-Prüfsummen). Daten über GitHub Actions (`.github/workflows/data-*.yml`) in Cloudflare KV, ausgeliefert über Cloudflare Pages Functions (`functions/api`).
