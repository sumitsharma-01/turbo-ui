# @cspl/theme

Design tokens and Tailwind CSS configuration for Turbo UI components.

## Installation

```bash
npm install @cspl/theme
```

## Usage

### Design Tokens

Import and use design tokens directly:

```typescript
import { colors, spacing, fontSize, borderRadius } from "@cspl/theme";

// Use in your styles
const button = {
  backgroundColor: colors["primary-500"],
  padding: spacing["md"],
  fontSize: fontSize["sm"][0], // Gets the font size value
  borderRadius: borderRadius["md"],
};
```

### Tailwind CSS Configuration

The package exports a ready-to-use Tailwind CSS configuration that includes all design tokens.

#### Option 1: Use the pre-configured setup

```typescript
// tailwind.config.ts
import { tailwindConfig } from "@cspl/theme/tailwind";

export default tailwindConfig;
```

#### Option 2: Create a custom configuration

```typescript
// tailwind.config.ts
import { createTailwindConfig } from "@cspl/theme/tailwind";

const config = createTailwindConfig({
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./pages/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // or 'media'
  additionalPlugins: [
    // Add your custom plugins here
  ],
});

export default config;
```

#### Option 3: Extend the base configuration

```typescript
// tailwind.config.ts
import { createTailwindConfig } from "@cspl/theme/tailwind";
import type { Config } from "tailwindcss";

const baseConfig = createTailwindConfig({
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
});

const config: Config = {
  ...baseConfig,
  theme: {
    ...baseConfig.theme,
    extend: {
      ...baseConfig.theme?.extend,
      // Add your custom theme extensions
      fontFamily: {
        custom: ["Inter", "sans-serif"],
      },
    },
  },
};

export default config;
```

#### Option 4: Tailwind 4 CSS-First Configuration (New!)

For **Tailwind 4 projects**, use the extracted CSS variables file with the `@theme` directive:

```css
/* app.css (Tailwind 4) */
@import "@cspl/theme/variables";

/* Your design tokens are now available as utilities */
/* bg-brand-blue-500, text-stone-900, p-spacing-16, etc. */

/* You can also reference them directly in custom CSS */
.my-component {
  background-color: var(--color-brand-blue-500);
  color: var(--color-stone-900);
  padding: var(--spacing-16) var(--spacing-24);
  border-radius: var(--border-radius-12);
  box-shadow: var(--shadow-md);
}
```

**No `tailwind.config.js` needed!** The `@theme` directive in the CSS file handles all theme configuration.

**Available CSS Variables:**

- `--color-brand-blue-*`, `--color-green-*`, `--color-amber-*`, etc. (189 colors)
- `--spacing-*` (33 spacing tokens)
- `--border-radius-*`, `--font-size-*`, `--opacity-*`, etc.
- `--shadow-*`, `--duration-*`, `--timing-*` (design system tokens)

**Total: 352 CSS variables** automatically extracted from your JavaScript config!

## Features

The Tailwind configuration includes:

- **Design Tokens**: All spacing, colors, typography, and other design tokens
- **CSS Custom Properties**: Automatic generation of CSS variables for all tokens
- **Enhanced Utilities**: Additional border radius utilities for directional styling
- **Animations**: Pre-configured fade-in, slide-up, and scale-in animations
- **Responsive Design**: Mobile-first responsive utilities
- **Dark Mode Support**: Built-in dark mode configuration

## Available Tokens

### Colors

- Primary, secondary, accent color palettes
- Semantic colors (success, warning, error, info)
- Neutral grays and surface colors

### Spacing

- Consistent rem-based spacing scale
- Compatible with standard Tailwind spacing

### Typography

- Font sizes with letter spacing
- Font weights for different text styles

### Border Radius

- Consistent border radius scale
- Directional utilities (rounded-t-_, rounded-l-_, etc.)

### Shadows

- Enhanced shadow utilities
- Custom timing functions and animations

## Development

This package is part of the Turbo UI design system. Design tokens are automatically synchronized with the component library to ensure consistency across all components.

### Updating CSS Variables

The CSS variables file (`variables.css`) is automatically generated during the build process. To manually regenerate it:

```bash
# Extract CSS variables from the current config
npm run extract-css-variables

# Or build the theme package (automatically extracts CSS variables)
npm run build:component theme
```

This ensures the CSS variables always stay in sync with your JavaScript design tokens.
