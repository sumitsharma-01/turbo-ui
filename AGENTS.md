# AGENTS.md — Turbo UI

> Instructions for AI agents working on the Turbo UI design system.

## Project Overview

Turbo UI is a composable, tree-shakeable React component library published as individually versioned `@cspl/*` packages. It uses TypeScript, Tailwind CSS v4, and Storybook for documentation.

- **Monorepo**: npm workspaces + Lerna for versioning/publishing
- **176+ components** in `packages/components/`
- **Shared theme** in `packages/theme/` (design tokens, icons, CSS)
- **Registry**: Google Artifact Registry (`@cspl` scope)

## Key Documentation

| Document                                                                 | Purpose                                                |
| ------------------------------------------------------------------------ | ------------------------------------------------------ |
| [ARCHITECTURE.md](./ARCHITECTURE.md)                                     | System architecture, build pipeline, component anatomy |
| [docs/COMPONENT_CREATION_PROMPT.md](./docs/COMPONENT_CREATION_PROMPT.md) | Step-by-step guide for creating components from Figma  |
| [docs/DESIGN.md](./docs/DESIGN.md)                                       | Design system principles and conventions               |
| [docs/FRONTEND.md](./docs/FRONTEND.md)                                   | Frontend patterns, styling, component structure        |
| [docs/TESTING.md](./docs/TESTING.md)                                     | Testing strategy and standards                         |

## Key References (Auto-Generated)

| File                                                                         | Source                           | Regenerate              |
| ---------------------------------------------------------------------------- | -------------------------------- | ----------------------- |
| [docs/generated/component-catalog.md](./docs/generated/component-catalog.md) | `docs/generated/components.json` | `npm run generate-docs` |
| [docs/generated/token-reference.md](./docs/generated/token-reference.md)     | `docs/generated/tokens.json`     | `npm run generate-docs` |
| [docs/generated/icon-reference.md](./docs/generated/icon-reference.md)       | `docs/generated/icons.json`      | `npm run generate-docs` |

## Working on Components

### Creating a new component

1. Read [docs/COMPONENT_CREATION_PROMPT.md](./docs/COMPONENT_CREATION_PROMPT.md) first
2. Scaffold: `npm run create:component [name]`
3. Follow the Figma-driven workflow described in the prompt
4. Validate visually, write tests, write stories

### Modifying an existing component

1. Read the component source at `packages/components/[name]/src/index.tsx`
2. Check the styles file at `packages/components/[name]/src/styles.ts`
3. Read existing tests at `packages/components/[name]/src/index.test.tsx`
4. Check Storybook stories for usage patterns
5. Run `npm run test:component [name]` to validate changes

### Design tokens

- **Do not use arbitrary Tailwind values** like `w-[21rem]` or `text-[#fff]`
- Use the project's numeric token scale: `gap-80` (0.5rem), `w-336` (21rem), `text-fs-130` (0.8125rem)
- All token values resolve to `rem` — never use px
- Reference `docs/generated/token-reference.md` (or `docs/generated/tokens.json`) for all available tokens
- Reference `docs/generated/icon-reference.md` (or `docs/generated/icons.json`) for icons

### Component anatomy

Every component follows this structure:

```
packages/components/[name]/
├── src/
│   ├── index.tsx          # Main component + types
│   ├── styles.ts          # CVA-based style variants
│   ├── index.test.tsx     # Jest + RTL tests
│   └── [name].stories.tsx # Storybook stories
├── package.json
└── CHANGELOG.md
```

## Common Commands

```bash
npm run create:component [name]    # Scaffold a new component
npm run build:component [name]     # Build a single component
npm run test:component [name]      # Test a single component
npm run test                       # Test all components
npm run lint                       # Lint all packages
npm run lint:fix                   # Auto-fix lint issues
npm run storybook                  # Launch Storybook dev server
npm run generate-docs              # Regenerate docs/generated/ (JSON + markdown)
npm run validate                   # Full validation (format, lint, type-check, test)
```

## Code Conventions

- **TypeScript** for all components — no `any` types
- **Tailwind CSS v4** with custom design tokens (rem-based) — no arbitrary values
- **CVA (class-variance-authority)** for style variants in `styles.ts`
- **Conventional commits** for changelogs (`feat:`, `fix:`, `chore:`, etc.)
- **Icons**: use `getIconClass()` from `@cspl/theme` — never `<img>` tags or inline `<svg>`
- **Common types**: use `MediaConfig`, `TextConfig`, `IconConfig` from `@/utils/content-types`
- **Reuse**: prefer existing `@cspl/*` components (Button, Badge, Tag, etc.) over recreating

## Directory Structure

```
turbo-ui/
├── AGENTS.md                  # ← You are here
├── ARCHITECTURE.md            # System architecture
├── packages/
│   ├── components/            # 176+ individual component packages
│   │   └── [name]/
│   │       ├── src/           # Source code
│   │       ├── package.json
│   │       └── CHANGELOG.md
│   └── theme/                 # Design tokens, icons, CSS
├── scripts/                   # Build, release, generation scripts
├── docs/                      # Project documentation
│   ├── generated/             # Auto-generated (JSON + markdown)
│   ├── DESIGN.md
│   ├── FRONTEND.md
│   └── TESTING.md
├── src/docs/                  # Storybook MDX documentation
├── lib/                       # Built output (gitignored)
└── .github/                   # CI/CD workflows
```
