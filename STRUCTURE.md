# NotSoDeFi.com - Project Structure

```
src/
├── app/                          # Next.js App Router; English pages in (en)/, German pages in de/ (own layout each)
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── projects/
│   │   ├── page.tsx              # Projects overview/comparison
│   │   └── [id]/
│   │       └── page.tsx          # Single project detail
│   ├── calculator/               # Interactive score calculator
│   ├── learn/                    # Beginner guide + Nakamoto game
│   ├── finder/                   # Personal re-weighting of the scores
│   ├── history/                  # Daily snapshots and trends
│   ├── badge/[file]/route.ts     # Embeddable SVG badges
│   ├── scores.json/route.ts      # All scores as static JSON
│   ├── feed.xml/route.ts         # Atom feed of changes
│   ├── methodology/ problems/ risk-indicators/ spof/ roadmap-tracking/
│   └── terms/ privacy/ disclaimer/
│
├── components/
│   ├── ui/                       # Reusable UI primitives
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── ScoreRing.tsx         # Small score dial (0-10)
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── data/                     # NetworkData, VisitDigest, Sparkline, TrendCard, NakamotoGame
│   ├── scores/                   # Score display components
│   │   ├── ScoreCard.tsx         # Individual score display
│   │   ├── ScoreSummary.tsx      # All 3 scores overview
│   │   └── CriterionRow.tsx      # Single criterion display
│   └── projects/                 # Project-specific components
│       ├── ProjectCard.tsx
│       ├── ProjectTable.tsx
│       └── Leaderboard.tsx
│
├── lib/
│   ├── framework/                # Core framework logic
│   │   ├── index.ts              # Public exports
│   │   ├── types.ts              # TypeScript types
│   │   ├── scoring.ts            # Score calculation logic
│   │   └── criteria/
│   │       ├── index.ts          # All criteria exports
│   │       ├── chain.ts          # A1-A5: Chain Score
│   │       ├── control.ts        # B1-B6: Control Score
│   │       └── fairness.ts       # C1-C3: Fairness Score
│   ├── changes.ts history.ts finder.ts calculator.ts badge.ts nakamoto.ts   # Features
│   ├── data/                     # Static data
│   │   ├── projects/             # Individual project files
│   │   │   ├── bitcoin.ts
│   │   │   ├── ethereum.ts
│   │   │   └── ...
│   │   └── index.ts              # Data exports
│   └── utils/                    # Utility functions
│       ├── formatting.ts         # Number/string formatting
│       └── colors.ts             # Score color helpers
│
└── hooks/                        # React hooks
    └── useMetrics.ts
```

Networks section (formerly NoSinglePoint): `src/networks/` (components, styles scoped under `.nsp`, page bodies), routes in `app/(en)/networks/` and `app/de/networks/`, pipeline in `networks/pipeline/`, build step in `scripts/networks/`, data in `data/networks/`, tests in `tests/networks/`.

Also: `public/` (icons, share images, `_headers`), `data/history.json`, `tests/`, `scripts/`, `functions/api/`.

## Design

Tokens and palette overrides live in `src/app/globals.css`; fonts come from `@fontsource` (Instrument Serif, Inter, JetBrains Mono). See "Design" in README.md.

## Naming Conventions

- **Files**: `camelCase.ts` for utilities, `PascalCase.tsx` for components
- **Folders**: `kebab-case` or `camelCase`
- **Criteria IDs**: `A1`, `A2`, `B5`, etc. (matching framework spec)
- **Components**: Functional components with explicit props types

## Key Design Decisions

1. **Framework as library**: All scoring logic in `lib/framework/` - reusable, testable
2. **Data separate from logic**: Project data in `lib/data/`, can be swapped for API
3. **Component hierarchy**: ui (primitives) → scores (domain) → projects (features)
4. **Colocation**: Related files stay together (criteria with scoring)

## Languages

English lives at `/`, German at `/de`. Both have their own root layout (`app/(en)/layout.tsx`, `app/de/layout.tsx`) around `components/layout/RootShell.tsx`. German texts of the model are in `src/lib/i18n/` (`de-framework.ts`, `de-projects.ts`, `de-labels.ts`); scores, thresholds and sources are not duplicated. Client components read the language with `useLang()`. New pages need a German twin under `app/de/`.
