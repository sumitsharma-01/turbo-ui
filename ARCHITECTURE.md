# ARCHITECTURE.md — Turbo UI

> Technical architecture of the Turbo UI design system monorepo.

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Consumers (Apps)                         │
│   import Button from '@cspl/button'                         │
│   import '@cspl/theme/styles'                               │
└───────────────────────────┬─────────────────────────────────┘
                            │ npm install @cspl/[component]
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Google Artifact Registry (@cspl)                │
│   Individually versioned packages with dist/ artifacts      │
└───────────────────────────┬─────────────────────────────────┘
                            │ lerna publish
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    turbo-ui Monorepo                         │
│                                                             │
│  ┌─────────────────┐  ┌──────────────────────────────────┐  │
│  │  packages/theme  │  │     packages/components/*        │  │
│  │  ─────────────── │  │     ─────────────────────        │  │
│  │  Design tokens   │──│  176+ component packages         │  │
│  │  Icons (IcoMoon) │  │  Each: src/ → dist/ (built)      │  │
│  │  CSS variables   │  │  Independent versioning          │  │
│  │  Tailwind config │  │  Own package.json + CHANGELOG    │  │
│  └─────────────────┘  └──────────────────────────────────┘  │
│                                                             │
│  ┌─────────────────┐  ┌──────────────────────────────────┐  │
│  │    scripts/      │  │       Storybook                  │  │
│  │  ─────────────── │  │     ─────────────────────        │  │
│  │  Build pipeline  │  │  Interactive docs + playground   │  │
│  │  Code generation │  │  MDX documentation               │  │
│  │  Release tools   │  │  Visual testing                  │  │
│  └─────────────────┘  └──────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Monorepo Structure

### Workspace Configuration

- **Package manager**: npm with workspaces
- **Workspace globs**: `packages/components/*`, `packages/theme`
- **Orchestration**: Lerna for versioning, publishing, and changelog generation
- **Commit convention**: Conventional Commits (enforced via commitizen + husky)

### Package Layout

```
turbo-ui/
├── packages/
│   ├── components/              # Component packages
│   │   ├── button/
│   │   ├── badge/
│   │   ├── modal/
│   │   └── ... (176+ packages)
│   └── theme/                   # Shared design foundation
├── scripts/                     # Build & automation
├── docs/                        # Project documentation
├── src/docs/                    # Storybook MDX pages
├── lib/                         # Dynamic entry points (built)
└── .github/workflows/           # CI/CD pipelines
```

## Component Architecture

### Anatomy of a Component

```
packages/components/[name]/
├── src/
│   ├── index.tsx              # Component implementation + exported types
│   ├── styles.ts              # CVA style definitions (variants, sizes, states)
│   ├── index.test.tsx         # Jest + React Testing Library tests
│   └── [name].stories.tsx     # Storybook stories (3-5 variants)
├── package.json               # Package metadata, dependencies, version
├── CHANGELOG.md               # Auto-generated from conventional commits
└── dist/                      # Built output (gitignored locally)
    ├── index.js               # ESM bundle
    ├── index.d.ts             # TypeScript declarations
    └── styles.css             # Compiled styles (if any)
```

### Component Conventions

**Styling** — uses `cva` (class-variance-authority):

```typescript
// styles.ts
import { cva } from "class-variance-authority";

export const buttonStyles = cva("base-classes", {
  variants: {
    variant: { primary: "...", secondary: "..." },
    size: { sm: "...", md: "...", lg: "..." },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
```

**Imports** — prefer reusing existing `@cspl/*` components over building from scratch.

## Design Token System

### Token Architecture

Tokens are defined in `packages/theme/src/index.css` using Tailwind CSS v4's `@theme` directive. They use a **numeric scale** (not Tailwind's default 1-12). All values resolve to `rem`:

| Category      | Pattern                     | Example             | Value     |
| ------------- | --------------------------- | ------------------- | --------- |
| Spacing       | `gap-{n}`, `p-{n}`, `m-{n}` | `gap-80`            | 0.5rem    |
| Sizing        | `w-{n}`, `h-{n}`            | `w-336`             | 21rem     |
| Font size     | `text-fs-{n}`               | `text-fs-130`       | 0.8125rem |
| Font weight   | `font-{name}`               | `font-semibold`     | 600       |
| Colors        | `{prefix}-{name}-{shade}`   | `bg-brand-blue-400` | —         |
| Border radius | `rounded-{n}`               | `rounded-80`        | 0.5rem    |
| Border width  | `border-{name}`             | `border-subtle`     | 0.5px     |

### Icon System

Icons use IcoMoon with CSS classes:

```tsx
import { getIconClass } from "@cspl/theme";

// Renders: <i className="car-outline icon-lg" />
<i className={getIconClass("car-outline", "lg")} />;
```

Sizes: `xs` (0.75rem), `sm` (0.875rem), `base` (1rem), `lg` (1.125rem), `xl` (1.25rem), `2xl` (1.5rem), `3xl` (1.875rem), `4xl` (2.25rem), `5xl` (3rem), `6xl` (3.75rem)

## Build Pipeline

### Component Build (`scripts/build-components.cjs`)

```
Source (TSX) → TypeScript Compiler → ESM Bundle + Type Declarations → dist/
```

Each component builds independently. The build system:

1. Reads `packages/components/*/src/index.tsx`
2. Compiles TypeScript to ESM JavaScript
3. Generates `.d.ts` type declarations
4. Outputs to each package's `dist/` directory

### Documentation Generation

```
Source Files → scripts/generate-components-json.mjs → docs/generated/*.json + *.md
```

All generated output lives in `docs/generated/`:

- `components.json` — Props, types, descriptions for all components
- `examples.json` — Usage examples extracted from Storybook stories
- `tokens.json` — All design tokens with CSS class mappings
- `icons.json` — Icon catalog with usage patterns
- `component-catalog.md` — Human-readable component reference
- `token-reference.md` — Human-readable token reference
- `icon-reference.md` — Human-readable icon reference

### Export Generation (`scripts/generate-exports.cjs`)

Generates dynamic `package.json` exports and entry points in `lib/` so consumers can import:

```ts
import Button from "@cspl/button";
import { getIconClass } from "@cspl/theme";
```

## Release Pipeline

### Versioning Strategy

- **Individual component versions** — each component has its own semver
- **Conventional commits** drive version bumps (`feat:` → minor, `fix:` → patch)
- **Lerna** manages cross-package versioning and changelog generation
- **Git tags** follow `@cspl/[component]@[version]` format

### Release Flow

```
Code Change → Conventional Commit → Lerna Version (bump + tag + changelog)
           → Build All Changed → Lerna Publish → Google Artifact Registry
```

### CI/CD (GitHub Actions)

- **CI**: Lint, type-check, test on every PR
- **Component CI**: Per-component build/test operations
- **Auto Release**: Triggered on version tag pushes
- **Component Utils**: Scaffolding and management utilities

## Testing Strategy

- **Framework**: Jest + React Testing Library
- **Coverage**: Generated on build and displayed in Storybook
- **Per-component**: `npm run test:component [name]`
- **Full suite**: `npm run test`
- **Validation gate**: `npm run validate` (format + lint + type-check + test + depcheck)

See [docs/TESTING.md](./docs/TESTING.md) for detailed testing standards.

## Storybook

- **Location**: Root-level Storybook config
- **Stories**: Co-located with components at `src/[name].stories.tsx`
- **MDX docs**: In `src/docs/` (introduction, changelog, development guides)
- **Dev server**: `npm run storybook` (port 6006)
- **Static build**: `npm run build-storybook`
