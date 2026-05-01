# Frontend Conventions

> Patterns and conventions for developing Turbo UI components.

## Language & Framework

- **TypeScript** — All components are written in TypeScript, no `any` types
- **React** — Functional components with hooks
- **Tailwind CSS v4** — Utility-first styling with custom design tokens (rem-based)
- **CVA** — class-variance-authority for style variants

## Component Structure

Every component follows this layout:

```
packages/components/[name]/
├── src/
│   ├── index.tsx              # Component implementation + exported types
│   ├── styles.ts              # CVA style definitions
│   ├── index.test.tsx         # Tests (Jest + RTL)
│   └── [name].stories.tsx     # Storybook stories
├── package.json
└── CHANGELOG.md
```

## Styling Patterns

### CVA for variants

Styles live in a separate `styles.ts` file:

```tsx
// styles.ts
import { cva } from "class-variance-authority";

export const myComponentStyles = cva("flex items-center gap-80", {
  variants: {
    variant: {
      primary: "bg-brand-blue-400 text-white",
      secondary: "bg-slate-100 text-slate-900",
    },
    size: {
      sm: "p-80 text-fs-110",
      md: "p-120 text-fs-130",
      lg: "p-160 text-fs-150",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

// index.tsx
import { myComponentStyles } from "./styles";
<div className={myComponentStyles({ variant, size })} />;
```

### No arbitrary values

Token classes use rem under the hood. Always use token classes, never arbitrary values:

```tsx
// Correct — token classes
<div className="w-336 gap-80 text-fs-130 rounded-80" />

// Incorrect — arbitrary values
<div className="w-[21rem] gap-[0.5rem] text-[0.8125rem] rounded-[0.5rem]" />
```

### Icons

Never use `<img>` tags or inline `<svg>` elements for icons. Always use the IcoMoon icon system:

```tsx
import { getIconClass } from "@cspl/theme";

<i className={getIconClass("icon-name", "lg")} />;
```

If a required icon is not in `docs/generated/icons.json`, ask — do not create inline SVGs.

### Reuse existing components

Before building UI from scratch, check if an existing `@cspl/*` component provides what you need:

```tsx
import Button from "@cspl/button";
import Badge from "@cspl/badge";
import Tag from "@cspl/tag";
import { getIconClass } from "@cspl/theme";
```

### Common types

Reuse shared types from `@/utils/content-types` instead of defining ad-hoc interfaces:

```tsx
import { MediaConfig, TextConfig, IconConfig } from "@/utils/content-types";
```

- **`MediaConfig`** — image/video media (url, alt, fallback, lazy, videoUrl, bgColor)
- **`TextConfig`** — styled text (text, color, italics)
- **`IconConfig`** — icon reference (name, color, url)

## Component Patterns

### Export pattern

```tsx
export interface MyComponentProps {
  variant?: "primary" | "secondary";
  // ...relevant props for this component
}

const MyComponent: React.FC<MyComponentProps> = ({
  variant = "primary",
  ...props
}) => {
  return <div className={myComponentStyles({ variant })}>{/* ... */}</div>;
};

export default MyComponent;
```

## Stories

- 3-5 variants showing different configurations
- Export names must be **valid JavaScript identifiers** (PascalCase, no spaces)

## Quality Checklist

Every component must meet these criteria before release:

**Implementation:**

- [ ] TypeScript — no `any` types, proper interfaces exported
- [ ] Styles — uses CVA in separate `styles.ts`, no arbitrary Tailwind values
- [ ] Tokens — all visual values use design tokens (rem-based)
- [ ] Reuse — leverages existing `@cspl/*` components where applicable
- [ ] Icons — uses `getIconClass()`, no `<img>` tags for icons

**Visual Fidelity:**

- [ ] Matches Figma design
- [ ] Spacing, colors, typography, borders, shadows match design
- [ ] Layout structure preserved from design

**Testing:**

- [ ] Renders without errors
- [ ] Props, events, edge cases covered
- [ ] Tests pass: `npm run test:component [name]`

**Documentation:**

- [ ] Storybook stories (3-5 variants, PascalCase export names)
- [ ] Props have descriptions and default values

**Code Quality:**

- [ ] No linter errors: `npm run lint`
- [ ] Type-check passes: `npm run type-check`
- [ ] Full validation passes: `npm run validate`
