# Design System Principles

> Core design principles governing the Turbo UI component library.

## Core Rules

- **Composition over complexity** — small, focused components that compose together
- **Token-driven** — all visual values come from the token system, no arbitrary values
- **Preserve design intent** — pixel-perfect fidelity to Figma, never restructure DOM or substitute design choices

## Token System

Tokens are defined in `packages/theme/src/index.css` using Tailwind CSS v4's `@theme` directive. Unlike Tailwind's default scale (1-12), Turbo UI uses a **numeric scale**. All values resolve to `rem`.

### Quick Reference

| Category      | Pattern                     | Example             | Value     |
| ------------- | --------------------------- | ------------------- | --------- |
| Spacing       | `p-{n}`, `m-{n}`, `gap-{n}` | `gap-80`            | 0.5rem    |
| Sizing        | `w-{n}`, `h-{n}`            | `w-336`             | 21rem     |
| Font size     | `text-fs-{n}`               | `text-fs-130`       | 0.8125rem |
| Font weight   | `font-{name}`               | `font-semibold`     | 600       |
| Colors        | `bg-/text-/border-{name}`   | `bg-brand-blue-400` | —         |
| Border radius | `rounded-{n}`               | `rounded-80`        | 0.5rem    |
| Border width  | `border-{name}`             | `border-subtle`     | 0.5px     |

### Token Rules

1. **Never use arbitrary values** — `w-[21rem]` is forbidden, use `w-336`
2. **Never use hex colors inline** — `text-[#fff]` is forbidden, use `text-white`
3. **Always map Figma values to tokens** — search `docs/generated/tokens.json` to find the right token
4. **If a token doesn't exist**, add it to the theme before use
