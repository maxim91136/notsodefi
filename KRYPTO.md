# Cryptography inventory (KRYPTO.md)

Status: 2026-12-06. Purpose: know where cryptography is used, so that RSA and elliptic-curve
algorithms (deprecated from 2030, disallowed from 2035 per NIST IR 8547) can be replaced in time.
No key values, account IDs or other secrets are listed here, only methods.

**This project has no cryptography of its own.** It is a static website plus read-only JSON endpoints.
There are no logins, no user accounts, no JWTs, no signing and no encryption in the project code.
Everything below is either a hash used as an integrity check or a service the project relies on.

| Place (file or service) | Method | Purpose | Quantum-safe? | Plan until 2030 |
|---|---|---|---|---|
| `scripts/csp.mjs` (Node `node:crypto`) | SHA-256 | Content-Security-Policy hashes of inline scripts (integrity, not secrecy) | Yes (256-bit hash) | None needed |
| Visitor connection to notsodefi.com (Cloudflare Pages) | TLS 1.3 (key exchange X25519 / ECDHE, ECDSA or RSA certificate); Cloudflare also offers hybrid post-quantum key exchange | Transport encryption (HTTPS, HSTS is set in `public/_headers`) | Partly: certificate signatures are ECDSA/RSA, key exchange may be hybrid post-quantum | Depends on the provider (Cloudflare); nothing to change in this repo |
| Data workflows `.github/workflows/data-*.yml` to Cloudflare KV API | HTTPS with an API token (opaque bearer token stored as a GitHub Actions secret) | Writing daily metrics | Token: not a cryptographic key, no signature. Transport: see TLS row | Depends on the provider (Cloudflare, GitHub); rotate token as usual |
| Data workflows and `scripts/fetch-*.ts` to public data providers (Bitnodes, Blockchair, Beacon API, Blockscout, Kaspa API, Blockchain.info) | HTTPS (TLS chosen by the provider) | Reading public metrics | Depends on the provider | None; only public data is read |
| `.github/workflows/dl360.yml`, `keepalive.yml` | HTTPS with the workflow's built-in `GITHUB_TOKEN` (short-lived) | Fetching a static image, re-enabling workflows, committing a file | Token is not a cryptographic key; transport: see TLS row | Depends on the provider (GitHub) |
| GitHub (repository hosting, commits over HTTPS, Actions) | TLS, GitHub's own signing for Actions | Hosting and CI | Depends on the provider | Depends on the provider (GitHub) |
| Cloudflare KV and Pages Functions (`functions/api/*.js`) | Cloudflare-managed encryption at rest and in transit | Storing and serving metrics | Depends on the provider | Depends on the provider (Cloudflare) |

## Summary

- Places listed: 7 (1 own use of a hash in code, 6 services or transports).
- Not quantum-safe or only partly: 1 row in this repo's reach is partly affected (TLS certificates and key exchange), and it is controlled by Cloudflare, not by this project.
- Fixed immediately: nothing needed. No MD5, SHA-1, DES or RC4 anywhere in the code.

Note: the websites analysed here are about blockchains, so words like "ECDSA" may appear in the
content of the pages. That is text, not cryptography used by this project.
