# Multi-Theme Component Migration Guide

How to migrate an existing component to support Cars24 / CarsInfo / VehicleInfo theming, or build a new theme-aware component from scratch.

---

## How theming works

1. `packages/theme/src/tailwind-config.ts` emits CSS custom properties on `:root` (Cars24 defaults) and `[data-theme="carsinfo"]` / `[data-theme="vehicleinfo"]` overrides.
2. Tailwind utilities like `bg-lego-color-surface-brand-primary-rest` resolve to `var(--lego-color-surface-brand-primary-rest)`.
3. When a parent element has `data-theme="carsinfo"`, the CSS variable value changes and the component re-themes automatically — no props, no context, pure CSS.

```
<div data-theme="carsinfo">
  <!-- everything inside uses CarsInfo brand colors -->
</div>
```

---

## Migration checklist

Use this checklist when migrating a component or reviewing a migration PR.

### 1. Identify brand-color classes

Search the component for any hardcoded `brand-blue-*` classes:

```bash
grep -rn "brand-blue" packages/components/<component>/src/
```

These are the classes that resolve to a fixed hex and **won't respond** to `data-theme`.

### 2. Map each class to a semantic token

Use the reference table below to replace each `brand-blue-*` class:

#### Surface (backgrounds)

| Old class           | Semantic token class                          | Role                     |
| ------------------- | --------------------------------------------- | ------------------------ |
| `bg-brand-blue-300` | `bg-lego-color-surface-brand-primary-rest`    | Primary brand background |
| `bg-brand-blue-400` | `bg-lego-color-surface-brand-primary-hover`   | Primary brand hover bg   |
| `bg-brand-blue-500` | `bg-lego-color-surface-brand-primary-pressed` | Primary brand pressed bg |
| `bg-brand-blue-200` | `bg-lego-color-surface-brand-primary-focus`   | Primary brand focus bg   |
| `bg-brand-blue-100` | `bg-lego-color-surface-brand-secondary-rest`  | Secondary brand bg       |
| `bg-brand-blue-50`  | `bg-lego-color-surface-brand-tertiary-rest`   | Tertiary brand bg        |
| `bg-brand-blue-25`  | `bg-lego-color-surface-brand-subtle-rest`     | Subtle brand bg          |

#### Text

| Old class             | Semantic token class                        | Role                     |
| --------------------- | ------------------------------------------- | ------------------------ |
| `text-brand-blue-300` | `text-lego-color-text-brand-primary-rest`   | Primary brand text       |
| `text-brand-blue-400` | `text-lego-color-text-brand-primary-hover`  | Primary brand text hover |
| `text-brand-blue-200` | `text-lego-color-text-brand-secondary-rest` | Secondary brand text     |

#### Border

| Old class               | Semantic token class                              | Role                   |
| ----------------------- | ------------------------------------------------- | ---------------------- |
| `border-brand-blue-300` | `border-lego-color-border-brand-primary-rest`     | Primary brand border   |
| `border-brand-blue-400` | `border-lego-color-border-brand-primary-hover`    | Hover border           |
| `border-brand-blue-200` | `border-lego-color-border-brand-primary-focus`    | Focus border (lighter) |
| `border-brand-blue-500` | `border-lego-color-border-brand-primary-pressed`  | Pressed border         |
| `border-brand-blue-900` | `border-lego-color-surface-brand-primary-pressed` | Dark accent border     |

#### Focus rings

| Old class             | Semantic token class                            | Role              |
| --------------------- | ----------------------------------------------- | ----------------- |
| `ring-brand-blue-300` | `ring-lego-color-border-brand-primary-rest`     | Focus ring (bold) |
| `ring-brand-blue-200` | `ring-lego-color-border-brand-primary-focus`    | Focus ring (soft) |
| `ring-brand-blue-900` | `ring-lego-color-surface-brand-primary-pressed` | Focus ring (dark) |

#### Disabled state (shared — same across all themes)

| Old class          | Semantic token class                          | Role                  |
| ------------------ | --------------------------------------------- | --------------------- |
| `bg-slate-50`      | `bg-lego-color-surface-tertiary-disabled`     | Disabled background   |
| `text-slate-400`   | `text-lego-color-text-primary-disabled`       | Disabled text         |
| `border-slate-200` | `border-lego-color-border-secondary-disabled` | Disabled border       |
| `border-slate-300` | `border-lego-color-border-secondary-disabled` | Disabled border (alt) |

### 3. Verify non-brand colors

Classes that do **not** need migration (they're shared tokens — identical across all themes):

- `text-slate-900`, `text-slate-600`, `text-slate-500` — neutral text hierarchy
- `border-slate-400` — default input border
- `bg-white`, `text-white`, `text-black` — fixed neutrals
- `text-race-flame-700`, `ring-race-flame-200` — error colors
- All accent colors (`mint-green`, `sky-surge`, `pop-purple`, etc.)

### 4. Update `cn()` compatibility

The `cn()` utility in `utils/cn/index.ts` already recognises `lego-*` prefixed classes for `bg`, `text`, `border`, `ring`, `fill`, and `stroke` groups. If you add a new Tailwind utility group (e.g., `outline`), extend the `isLegoColor` config there.

### 5. Add a ThemeShowcase story

Every migrated component should have a story that renders it across all three themes side by side:

```tsx
const themes = [
  { name: "cars24" as const, label: "Cars24", accent: "#4736fe" },
  { name: "carsinfo" as const, label: "CarsInfo", accent: "#15303B" },
  { name: "vehicleinfo" as const, label: "Vehicle Info", accent: "#456DFF" },
];

export const ThemeShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
      }}
    >
      {themes.map((t) => (
        <div key={t.name} data-theme={t.name} style={{ padding: "20px" }}>
          <YourComponent /* representative props */ />
        </div>
      ))}
    </div>
  ),
};
```

### 6. Run verification

```bash
# Type-check
npx tsc --noEmit

# Visual check in Storybook — use the theme toolbar switcher
npm run storybook
```

### 7. Do NOT change

- Variant names or prop APIs — theming is purely CSS, no new props needed
- Non-brand colors (slate, race-flame, etc.) — these are shared tokens
- Component structure or behaviour — only class strings change

---

## Building a new theme-aware component

When creating a component from scratch:

1. **Use `lego-*` tokens** for anything that should change per brand (primary buttons, brand accents, focus rings).
2. **Use shared tokens or raw Tailwind** for neutral UI (backgrounds, text hierarchy, borders).
3. **Use `cn()` from `@/utils/cn`** to merge classes — it handles `lego-*` deduplication.
4. **Include a ThemeShowcase story** from day one.
5. **Never hardcode brand hex values** — always go through `lego-*` CSS variables.

### Token naming convention

```
lego-color-{category}-{variant}-{level}-{state}
```

| Segment    | Values                                                                |
| ---------- | --------------------------------------------------------------------- |
| `category` | `surface`, `text`, `icon`, `border`, `feedback`, `alpha`              |
| `variant`  | `brand`, `primary`, `secondary`, `tertiary`, `subtle`, `accent-*`     |
| `level`    | `primary`, `secondary` (within brand)                                 |
| `state`    | `rest`, `hover`, `focus`, `active`, `pressed`, `disabled`, `readonly` |

Example: `bg-lego-color-surface-brand-primary-hover`

### Resolving the right token

When deciding which token to use, ask:

1. **Does it change per brand?** → Use a `brand-*` token (e.g., `surface-brand-primary-rest`)
2. **Is it the same across all brands?** → Use a shared token (e.g., `surface-tertiary-disabled`) or raw Tailwind (e.g., `bg-white`)
3. **Is it a feedback color?** → Use a `feedback-*` token (e.g., `feedback-surface-error-rest`)

---

## Token values per theme (quick reference)

### Brand primary surface

| State   | Cars24    | CarsInfo  | VehicleInfo |
| ------- | --------- | --------- | ----------- |
| rest    | `#4736FE` | `#15303B` | `#456DFF`   |
| hover   | `#4031E5` | `#12242B` | `#3D60E0`   |
| pressed | `#392BCB` | `#1B878F` | `#3553C2`   |
| focus   | `#E3E1FF` | `#1B878F` | `#ADBFFF`   |

### Brand primary text

| State | Cars24    | CarsInfo  | VehicleInfo |
| ----- | --------- | --------- | ----------- |
| rest  | `#4736FE` | `#15303B` | `#456DFF`   |
| hover | `#4031E5` | `#12242B` | `#3D60E0`   |

### Brand primary border

| State | Cars24    | CarsInfo  | VehicleInfo |
| ----- | --------- | --------- | ----------- |
| rest  | `#4736FE` | `#13C2C2` | `#456DFF`   |
| focus | `#C6C1FF` | `#30E0E0` | `#8AA3FF`   |
| hover | `#392BCB` | `#1B878F` | `#3553C2`   |

---

## Border radius tokens

Each component has a per-theme radius that responds to `data-theme` automatically:

| Token class                | Cars24 | CarsInfo | VehicleInfo |
| -------------------------- | ------ | -------- | ----------- |
| `rounded-lego-button-xs`   | 8px    | 2px      | 999px       |
| `rounded-lego-button-sm`   | 8px    | 2px      | 999px       |
| `rounded-lego-button-md`   | 12px   | 4px      | 999px       |
| `rounded-lego-button-lg`   | 14px   | 4px      | 999px       |
| `rounded-lego-button-full` | 9999px | 9999px   | 9999px      |
| `rounded-lego-input-sm`    | 12px   | 4px      | 999px       |
| `rounded-lego-input-lg`    | 14px   | 4px      | 999px       |
| `rounded-lego-input-full`  | 9999px | 9999px   | 9999px      |

These resolve to `var(--lego-radius-*)` CSS custom properties emitted by the Tailwind plugin in `packages/theme/src/tailwind-config.ts`.

## Font family

Font family is also theme-aware via `--tw-lego-font` on the `*` selector:

| Theme            | Font       |
| ---------------- | ---------- |
| Cars24 (default) | Geist      |
| CarsInfo         | Manrope    |
| VehicleInfo      | Metropolis |

No component changes needed — the global `* { font-family: var(--tw-lego-font) }` rule handles it automatically when a parent has `data-theme`.

---

## Migrated components

| Component      | PR/Date                  | Brand classes replaced                                                                         |
| -------------- | ------------------------ | ---------------------------------------------------------------------------------------------- |
| `button`       | feat/multi-theme-support | `bg`, `text`, `border`, `ring` (primary, secondary, black, disabled) + `rounded-lego-button-*` |
| `input-reg-no` | feat/multi-theme-support | `bg` (left slot), `border`/`ring` (focus), disabled state + `rounded-lego-input-lg`            |

---

## Full token reference

All 448 semantic tokens are defined in:

- `packages/theme/src/themes/shared.ts` — 374 tokens (identical across themes)
- `packages/theme/src/themes/cars24.ts` — 74 brand tokens
- `packages/theme/src/themes/carsinfo.ts` — 74 brand tokens
- `packages/theme/src/themes/vehicleinfo.ts` — 74 brand tokens

Auto-generated from Figma source of truth. Do not edit manually.
