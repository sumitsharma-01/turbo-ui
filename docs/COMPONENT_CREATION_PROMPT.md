# Component Creation Guide

## Quick Start

```
Create component [NAME] from Figma design
```

The AI will guide you through the process and ask for necessary inputs.

> **Before starting**, read [../AGENTS.md](../AGENTS.md) for project-wide conventions and [../ARCHITECTURE.md](../ARCHITECTURE.md) for system context.

---

## AI Workflow

### 1. **Gather Requirements**

**Prompt user for:**

- Figma URL or node ID
- Component name

**Auto-discover:**

- Similar components in `/packages/components/` (analyze 2-3 for patterns)
- Design tokens from `docs/generated/token-reference.md` (or `docs/generated/tokens.json`)
- Available icons from `docs/generated/icon-reference.md` (or `docs/generated/icons.json`)
- Component catalog from `docs/generated/component-catalog.md` (or `docs/generated/components.json`)
- Existing reusable components (Button, Badge, Tag, etc.)

### 2. **Extract Design Data**

**From Figma URL** (e.g., `https://figma.com/design/:fileKey/:fileName?node-id=45-67`):

- Extract node ID: `"45:67"` (replace `-` with `:`)
- Call Figma MCP tools:
  - `mcp_Figma_Desktop_get_screenshot` - Visual reference
  - `mcp_Figma_Desktop_get_design_context` - React + Tailwind code
  - `mcp_Figma_Desktop_get_variable_defs` - Variable mappings

### 3. **Implement Component**

**Create scaffold:**

```bash
npm run create:component [component-name]
```

**Implementation rules:**

- ✅ Reuse existing components (`@cspl/button`, `@cspl/badge`, `@cspl/tag`, etc.)
- ✅ Preserve exact DOM structure from Figma output
- ✅ Convert arbitrary values to design tokens (numeric scale: `w-336`, `gap-80`, `text-fs-130`)
- ✅ Map Figma variables to tokens using variable defs
- ✅ Use `getIconClass()` for icons — never `<img>` tags or inline `<svg>`
- ✅ Separate styles into `styles.ts` using `cva`
- ❌ Never restructure DOM or "improve" layout
- ❌ Never use arbitrary values: `w-[21rem]`, `text-[#fff]`
- ❌ Never recreate existing components

> See [FRONTEND.md](./FRONTEND.md) for full component conventions.
> See [DESIGN.md](./DESIGN.md) for the token system reference.

### 4. **Visual Validation (CRITICAL)**

**Test in browser:**

```bash
npm run storybook
```

**Browser MCP workflow:**

- Navigate to component story
- Take screenshot
- Compare with Figma screenshot pixel-by-pixel
- Check: spacing, colors, sizes, typography, borders, shadows
- **If mismatch:** Adjust tokens and repeat until identical

**Validation checklist:**

- [ ] Spacing matches Figma
- [ ] Colors match Figma variables
- [ ] Typography (size, weight) matches
- [ ] Borders and shadows match
- [ ] Layout structure preserved
- [ ] Icons render correctly

> See the quality checklist in [FRONTEND.md](./FRONTEND.md).

### 5. **Test & Finalize**

**Write tests** (`src/index.test.tsx`) — see [TESTING.md](./TESTING.md) for patterns.

**Write stories** (`src/[name].stories.tsx`):

- 3-5 variants
- Export names must be valid JavaScript identifiers (PascalCase, no spaces)

**Validate:**

```bash
npm run test
npm run lint
```

---

## Key Resources

| Resource             | Location                                                             | Purpose                                           |
| -------------------- | -------------------------------------------------------------------- | ------------------------------------------------- |
| Project conventions  | [`AGENTS.md`](../AGENTS.md)                                          | AI agent instructions, commands, code conventions |
| Architecture         | [`ARCHITECTURE.md`](../ARCHITECTURE.md)                              | System architecture, build pipeline               |
| Component catalog    | [`generated/component-catalog.md`](./generated/component-catalog.md) | All components with props (auto-generated)        |
| Token reference      | [`generated/token-reference.md`](./generated/token-reference.md)     | All design tokens with classes (auto-generated)   |
| Icon reference       | [`generated/icon-reference.md`](./generated/icon-reference.md)       | All icons with usage (auto-generated)             |
| Design principles    | [`DESIGN.md`](./DESIGN.md)                                           | Design system philosophy                          |
| Frontend conventions | [`FRONTEND.md`](./FRONTEND.md)                                       | Component structure, styling, patterns            |
| Testing guide        | [`TESTING.md`](./TESTING.md)                                         | Testing patterns and expectations                 |
| Existing components  | `/packages/components/`                                              | Reusable components                               |

---

## Token System Quick Reference

**Numeric scale (not Tailwind's 1-12), all values in rem:**

- Spacing: `gap-40` (0.25rem), `gap-80` (0.5rem), `p-120` (0.75rem)
- Sizing: `w-120` (0.75rem), `w-336` (21rem), `h-160` (1rem)
- Font size: `text-fs-110` (0.6875rem), `text-fs-130` (0.8125rem), `text-fs-150` (0.9375rem)
- Font weight: `font-semibold`, `font-bold`, `font-medium`
- Colors: `text-slate-900`, `bg-brand-blue-400`, `border-slate-200`
- Radius: `rounded-160` (1rem), `rounded-80` (0.5rem)
- Border: `border-subtle` (0.5px), `border-1` (1px)

> Full reference: [generated/token-reference.md](./generated/token-reference.md)

---

## Success Criteria

- ✅ Component looks **visually identical** to Figma (verified via browser)
- ✅ Reuses existing components (Button, Badge, Tag, etc.)
- ✅ Preserves exact DOM structure from Figma
- ✅ Uses design tokens (no arbitrary values)
- ✅ Passes all tests
- ✅ No linter errors
- ✅ Story exports are valid JavaScript identifiers

---

## AI Instructions

**You are autonomous. Follow this workflow:**

1. **Read** `AGENTS.md` for project conventions
2. **Ask user** for Figma URL and component name
3. **Auto-discover** similar components, tokens, icons (use `docs/generated/` for quick reference)
4. **Extract** design data from Figma MCP tools
5. **Implement** component following rules above
6. **Validate** visually using browser MCP (iterate until perfect)
7. **Test** and finalize

**Iterate on validation:** If visual doesn't match Figma, adjust tokens and re-test. Don't ask permission—just fix it.

**Be flexible:** Adapt to component complexity. Simple components need less validation. Complex components need more iterations.

**Quality over speed:** Get it right the first time.
