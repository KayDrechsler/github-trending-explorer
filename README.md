# GitHub Trending Explorer for Redcare Pharmacy

A small React + Vite + TypeScript app that lists trending GitHub repositories, with pagination, language filtering, and a simple local starred list. Built with accessibility in mind. Tests use Vitest and Testing Library.

## License
This project is provided **for evaluation purposes only** as part of a coding challenge submission.
It is not licensed for redistribution or commercial use.

## Tech stack
- React 18 + Vite
- TypeScript
- Vitest + @testing-library/react
- PNPM

## Requirements
- Node 18+ (Node 20 recommended)
- PNPM 9+

## Getting started
```bash
pnpm install
pnpm dev
```

## Run tests
```bash
pnpm test
```

## Run the linter
```bash
pnpm lint
```

## Create a build
```bash
pnpm build
```

## Notes on paths and tests
Path aliases such as `@/pages/*` are configured in `tsconfig.app.json` and mirrored in `vite.config.ts`.

Tests run in jsdom via Vitest. See `vitest.config.ts` and `vitest.setup.ts`.

## Environment variables
Put local values in .env (not committed).
