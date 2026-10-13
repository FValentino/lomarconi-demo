# abraso-de-oso

## Purpose

Abraso de Oso — a new product built on a fresh Next.js scaffold. Product scope and
features are to be defined through the first SDD exploration (`/sdd-explore` or `/sdd-new`).

## Tech Stack

- **Framework**: Next.js 16.3.5 (App Router) + React 19.2.8
- **Language**: TypeScript ~5, strict mode (`tsconfig.json` `strict: true`), path alias `@/*` → `./src/*`
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss`
- **Linting**: ESLint 9 + `eslint-config-next` (core-web-vitals + typescript)
- **Compiler**: React Compiler enabled (`reactCompiler: true` in `next.config.ts`)
- **Testing**: none configured at init (2026-09-19)

## Repository Layout

- `src/app/` — App Router routes and root layout
- `src/features/` — business features (planned; feature-based architecture)
- `src/shared/` — reusable shared components (planned)

## Development Conventions

- **Branching**: `develop` is the working branch; `main` holds releases.
- **Next.js 16 warning (AGENTS.md)**: APIs, conventions, and file structure differ from earlier
  versions. Read the relevant guide under `node_modules/next/dist/docs/` before writing code.
- TypeScript strict; avoid `any`; prefer interfaces for domain models.
- Mobile-first, accessible forms, responsive layouts.
- Files over 300 lines MUST be refactored; complex modules get a companion `.md` in their folder.
- Commits follow conventional commits; no AI attribution.

## Testing Status

- No test runner or test framework detected at init time.
- Strict TDD is **disabled** (`openspec/config.yaml` → `testing.strict_tdd: false`) until a runner is added.

## SDD Notes

- Persistence mode: **hybrid** — OpenSpec files in this repo (shared, versionable) + Engram
  observations (cross-session recovery).
- Active changes live in `openspec/changes/`; archived (completed) changes move to
  `openspec/changes/archive/` as an audit trail.
- Main specs live in `openspec/specs/{domain}/spec.md` after the first change is archived.