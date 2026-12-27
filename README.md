# NotSoDeFi.com

**Decentralization Metrics** • Open Source

## Overview

How decentralized is DeFi, really? In the projects and in the networks underneath. NotSoDeFi.com has two sections:

- **Projects**: quantitative decentralization metrics for blockchain networks and DeFi protocols.
- **[Networks](https://notsodefi.com/networks)** (formerly NoSinglePoint.com): daily, open data on how few hosting providers (ASNs) and countries run Bitcoin nodes, Tor relays, Lightning and Nostr.

Tracks validator concentration, token distribution, governance power, corporate control, and protocol immutability.

Live: **[notsodefi.com](https://notsodefi.com)**

## Philosophy

- **Transparency** – Scores combine verifiable data with editorial assessment
- **Bitcoin as baseline** – Reference point for comparative scoring
- **Centralization factors** – Documents admin keys, kill switches, and foundation control
- **Progress tracking** – Records how projects evolve over time

## Features

- **Compare Mode** - Select up to 3 projects for side-by-side comparison
- **Network Data** - Daily API fetches, cached in Cloudflare KV
- **Since your last visit** - The home page shows what changed (nodes, mining pool shares, cloud hosting) since you were last here; the snapshot stays in your browser
- **[Learn](https://notsodefi.com/learn)** - Beginner guide with an interactive Nakamoto coefficient game
- **[History](https://notsodefi.com/history)** - Daily snapshots of the public network numbers (`data/history.json`), trend charts on every project page, and an [Atom feed](https://notsodefi.com/feed.xml)
- **Embeddable badges** - `https://notsodefi.com/badge/<project>.svg`, with copy-paste snippets on every project page
- **[Calculator](https://notsodefi.com/calculator)** - Rate any coin yourself: tap a band or enter a value, start from the values of a listed project; everything stays in your browser
- **Finder** - Rank the projects with your own weights for network, control and fair launch (a personal view; the official score stays unchanged)
- **Filter & Search** - By category, consensus type, or name
- **[Known Problems](https://notsodefi.com/problems)** - Documented limitations across all blockchain systems
- **[Risk Indicators](https://notsodefi.com/risk-indicators)** - Marketing claims vs. observable patterns
- **[SPOF Analysis](https://notsodefi.com/spof)** - Single Point of Failure analysis
- **[Roadmap Tracking](https://notsodefi.com/roadmap-tracking)** - Progressive decentralization timelines

## Networks section

How few hosting providers would have to fail before half of a network is gone? Measured once a day.

- **Pipeline** (`networks/pipeline/`, TypeScript, Node built-ins only): fetches Bitcoin nodes (bitnodes.io), mining pools and Lightning providers (mempool.space), Tor relays (Onionoo) and Nostr relays (NIP-66 monitors), resolves IPs to ASNs (Team Cymru) and writes a daily snapshot to `data/networks/snapshots/`. Runs daily via `.github/workflows/networks.yml` (`npm run networks:pipeline` locally).
- **Build step** (`scripts/networks/prepare-data.mjs`, runs as `prebuild`): turns the snapshots into `public/networks/data/{network,reports,hosts}.json`, the Atom feed `/networks/feed.xml` and the badges `/networks/badge/<network>.svg`. Rules for events, reports, host profiles, countries and badges live in small tested modules next to it.
- **Pages** (`src/networks/`, routes under `src/app/(en)/networks` and `src/app/de/networks`): live data with a 3D map, outage simulator and trends, a beginner guide, monthly reports, 40 provider pages, embeds and share cards, all in English and German.
- **Data licence**: the daily snapshots and derived figures in `data/networks/` and `/networks/data/` are CC BY 4.0, as they were on NoSinglePoint.com.
- **CSP**: the many provider and report pages carry their hash-based policy as `<meta http-equiv>` (see `scripts/csp.mjs`), so the site stays within the Cloudflare Pages rule limit without allowing inline scripts.

## Design

The look is called "Tresor" (vault): every project is a vault, the score is its dial. Warm black, parchment and brass; Instrument Serif for large headings, Inter for text, JetBrains Mono for numbers and labels. All fonts are bundled via `@fontsource`, so no third-party font host is contacted. The design tokens and the mapping of the utility colours to this palette live in `src/app/globals.css`. One colour scale for every score: green from 7, yellow from 4, red below. Text on the dark ground keeps a contrast of at least 4.5 : 1.

## The Framework

Three scores, fourteen criteria. Projects with admin kill switches (B5=0) are capped at 1.0.

**[Read the full methodology →](https://notsodefi.com/methodology)**

Model 1.0 (frozen since 26 December 2026) states a range for each network. All inputs, sources and settings are in [scores.json](https://notsodefi.com/scores.json); [recompute.mjs](public/recompute.mjs) rebuilds every range with `node public/recompute.mjs`.

| Score | Weight | What it measures |
|-------|--------|------------------|
| **Chain Score** | 40% | Technical/economic decentralization (Nakamoto Coefficient, validator concentration, client independence, node geography, full node count) |
| **Control Score** | 40% | Power structures (corporate capture, repo ownership, brand control, treasury keys, protocol immutability) |
| **Fairness Score** | 20% | Launch/distribution fairness (premine, token concentration, governance control) |

```
TotalScore = 0.4 × Chain + 0.4 × Control + 0.2 × Fairness
```

## Consensus Types

- **PoW** - Proof of Work
- **PoS** - Proof of Stake
- **NPoS** - Nominated Proof of Stake
- **DPoS** - Delegated Proof of Stake
- **Federated** - Federated consensus
- **Hybrid** - Mixed mechanisms

Some criteria may be N/A depending on the consensus type.

## Project Categories

- **L1** - Layer 1 blockchains
- **L2** - Layer 2 scaling solutions
- **DEX** - Decentralized exchanges
- **Lending** - Lending protocols
- **Oracle** - Oracle networks
- **Stablecoin** - Stablecoins
- **Infrastructure** - Infrastructure providers

## Supported Chains

| Chain | Symbol | Consensus | Data Source |
|-------|--------|-----------|-------------|
| Bitcoin | BTC | PoW | [Bitnodes](https://bitnodes.io) + [mempool.space](https://mempool.space) (mining pools) |
| Bitcoin Cash | BCH | PoW | [Blockchair](https://blockchair.com) |
| Dogecoin | DOGE | PoW | [Blockchair](https://blockchair.com) |
| Ethereum | ETH | PoS | [Beacon API](https://beaconcha.in) |
| Ethereum Classic | ETC | PoW | [Public node](https://ethereumclassic.org/network/endpoints) |
| Kaspa | KAS | PoW | [Kaspa REST API](https://api.kaspa.org) |
| Litecoin | LTC | PoW | [Blockchair](https://blockchair.com) + [litecoinspace.org](https://litecoinspace.org) (mining pools) |
| Monero | XMR | PoW | [Blockchair](https://blockchair.com) |

Data is fetched daily via GitHub Actions and stored in Cloudflare KV. A second daily workflow (`history.yml`) saves a snapshot of the public numbers into `data/history.json`. If a provider is temporarily unreachable, the last known values are kept and marked as stale instead of being hidden.

**API Endpoints:**
- `/api/metrics?project=xxx` - Current metrics from KV
- `/api/all-metrics` - All project metrics
- `/scores.json` - Current scores of all projects with the evidence for every criterion (static file, CORS open)

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Run the tests (needs Node >= 22.15)
npm test

# Create a release
./scripts/release.sh 2.0.0
```

Releases are created by GitHub itself: raise `VERSION`, add the section to `CHANGELOG.md` and push to `main`. The workflow `.github/workflows/release.yml` then publishes the release (tag `v<VERSION>`) with the changelog text. `scripts/release.sh` remains for a full local release.

Tests live in `tests/` and use the built-in Node test runner (no extra dependencies). They cover the scoring formula, the calculator, the daily data fetchers and history, the Networks pipeline and a server render of every page in both languages, and run in CI on every push and pull request.

## Project Structure

```
src/
├── app/                    # Next.js pages
├── components/             # React components
│   ├── data/              # Data display (NetworkData, ApiStatusCard)
│   ├── layout/            # Header, Footer
│   ├── projects/          # ProjectCard, ProjectTable, Leaderboard
│   ├── scores/            # Score display components
│   └── ui/                # Base UI (VaultDial and ScoreRing are the score dials)
├── hooks/                  # React hooks (useMetrics)
└── lib/
    ├── framework/         # Scoring logic & criteria
    ├── data/
    │   ├── projects/      # Project definitions
    │   ├── sources/       # API source mappings
    │   └── fetchers/      # API fetcher classes
    └── utils/             # Helper functions

tests/                      # Tests (npm test)

functions/
└── api/                    # Cloudflare Pages Functions
    ├── metrics.js         # GET /api/metrics?project=xxx
    └── all-metrics.js     # GET /api/all-metrics
```

## Tech Stack

- Next.js 16 (Static Export)
- TypeScript
- Node.js built-in test runner
- Tailwind CSS 4
- Instrument Serif, Inter, JetBrains Mono (self-hosted via @fontsource)
- Cloudflare Pages + KV

## Contributing

This is a community project. Contributions welcome:

- **Add a project** – Fork, create project file in `src/lib/data/projects/` and its evidence in `src/lib/data/evidence/`, submit PR
- **Improve scoring** – Open an issue to discuss methodology changes
- **Fix bugs** – PRs welcome
- **Spread the word** – Share the project

## License

The application code is MIT-licensed – free to use, modify, and distribute.

The data of the Networks section (`data/networks/`, `/networks/data/`) is licensed CC BY 4.0.

The **Dreier-DeFi-Score** (formula, 14 criteria, scoring bands, methodology texts, per-project analyses) and the Networks measurement are licensed **CC BY 4.0** by Steve Dreier (Dreier Labs) – see [LICENSE-METHODOLOGY](./LICENSE-METHODOLOGY). Attribution is required, e.g.:

> Dreier-DeFi-Score by Steve Dreier (Dreier Labs), https://notsodefi.com/methodology, CC BY 4.0
