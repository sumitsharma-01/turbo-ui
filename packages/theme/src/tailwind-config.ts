// tailwind-config.ts - Exportable Tailwind CSS configuration
import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";
import {
  borderRadius,
  borderWidth,
  colors,
  fontSize,
  fontWeight,
  opacity,
  sizes,
  spacing,
  semanticAliasReferences,
} from "./tokens";
import {
  buildSemanticTailwindColors,
  semanticTokensToCssVars,
  themeSemanticTokens,
  getBrandOverrides,
} from "./semantic-tokens";
import {
  allSpacingTokens,
  allBorderWidthTokens,
  buildTokenCssVars,
} from "./design-tokens";
import { typographyStyleTokens } from "./typography-style-tokens";

const themeFontWeights = {
  cars24: {
    regular: "400",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  carsinfo: {
    regular: "500",
    normal: "500",
    medium: "600",
    semibold: "700",
    bold: "800",
  },
  vehicleinfo: {
    regular: "400",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  teambhp: {
    regular: "400",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
} as const;

const themeFontFamilies = {
  cars24: {
    primary: "Geist, system-ui, sans-serif",
  },
  carsinfo: {
    primary: "Manrope, system-ui, sans-serif",
  },
  vehicleinfo: {
    primary: "Metropolis, system-ui, sans-serif",
  },
  teambhp: {
    primary: "Geist, system-ui, sans-serif",
  },
} as const;

// Theme-dependent radius token scale from the Theme collection in token.json.
// This overrides `--radius-radius-*` and `--radius-radius-alt-*` per brand.
const themeRadiusScale = {
  cars24: {
    "radius-none": "0",
    "radius-xxs": "4px",
    "radius-xs": "6px",
    "radius-sm": "8px",
    "radius-md": "12px",
    "radius-lg": "14px",
    "radius-xl": "16px",
    "radius-xxl": "20px",
    "radius-full": "999px",
    "radius-alt-xxs": "4px",
    "radius-alt-xs": "6px",
    "radius-alt-sm": "8px",
    "radius-alt-md": "12px",
    "radius-alt-lg": "14px",
    "radius-alt-xl": "16px",
    "radius-alt-xxl": "20px",
  },
  carsinfo: {
    "radius-none": "0",
    "radius-xxs": "4px",
    "radius-xs": "2px",
    "radius-sm": "2px",
    "radius-md": "4px",
    "radius-lg": "4px",
    "radius-xl": "4px",
    "radius-xxl": "8px",
    "radius-full": "999px",
    "radius-alt-xxs": "2px",
    "radius-alt-xs": "2px",
    "radius-alt-sm": "2px",
    "radius-alt-md": "4px",
    "radius-alt-lg": "4px",
    "radius-alt-xl": "4px",
    "radius-alt-xxl": "8px",
  },
  vehicleinfo: {
    "radius-none": "0",
    "radius-xxs": "4px",
    "radius-xs": "8px",
    "radius-sm": "12px",
    "radius-md": "16px",
    "radius-lg": "16px",
    "radius-xl": "20px",
    "radius-xxl": "24px",
    "radius-full": "999px",
    "radius-alt-xxs": "999px",
    "radius-alt-xs": "999px",
    "radius-alt-sm": "999px",
    "radius-alt-md": "999px",
    "radius-alt-lg": "999px",
    "radius-alt-xl": "999px",
    "radius-alt-xxl": "999px",
  },
  teambhp: {
    "radius-none": "0",
    "radius-xxs": "4px",
    "radius-xs": "6px",
    "radius-sm": "8px",
    "radius-md": "12px",
    "radius-lg": "14px",
    "radius-xl": "16px",
    "radius-xxl": "20px",
    "radius-full": "999px",
    "radius-alt-xxs": "4px",
    "radius-alt-xs": "6px",
    "radius-alt-sm": "8px",
    "radius-alt-md": "12px",
    "radius-alt-lg": "14px",
    "radius-alt-xl": "16px",
    "radius-alt-xxl": "20px",
  },
} as const;

const themeRadiusScaleToCssVars = (
  radiusScale: Record<string, string>,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(radiusScale).map(([k, v]) => [
      `--radius-${k.startsWith("radius-") ? k.slice(7) : k}`,
      v,
    ]),
  );

const themeFontWeightCssVars = (
  weights: Record<string, string>,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(weights).map(([name, value]) => [
      `--font-weight-${name}`,
      value,
    ]),
  );

const themeFontFamilyCssVars = (
  fontFamily: string,
): Record<string, string> => ({
  "--font-family-primary": fontFamily,
  "--tw-lego-font": "var(--font-family-primary)",
});

const themeOverrideCssVars = (
  themeName: keyof typeof themeRadiusScale,
): Record<string, string> => ({
  ...semanticTokensToCssVars(getBrandOverrides(themeName), ""),
  ...themeRadiusScaleToCssVars(themeRadiusScale[themeName]),
  ...themeFontWeightCssVars(themeFontWeights[themeName]),
  ...themeFontFamilyCssVars(themeFontFamilies[themeName].primary),
});

const dlsDropShadowTokens = {
  "drop-shadow-xxs": "0 2px 2px 0 rgba(31, 41, 55, 0.04)",
  "drop-shadow-xs":
    "0 4px 4px 0 rgba(31, 41, 55, 0.04), 0 0 4px 0 rgba(31, 41, 55, 0.02)",
  "drop-shadow-sm":
    "0 6px 16px 0 rgba(31, 41, 55, 0.04), 0 2px 8px 0 rgba(31, 41, 55, 0.02)",
  "drop-shadow-md":
    "0 12px 42px 0 rgba(31, 41, 55, 0.04), 0 8px 18px 0 rgba(31, 41, 55, 0.02)",
  "drop-shadow-lg":
    "0 18px 72px -2px rgba(31, 41, 55, 0.06), 0 8px 28px -2px rgba(31, 41, 55, 0.04)",
  "drop-shadow-xl":
    "0 18px 84px -2px rgba(31, 41, 55, 0.08), 0 8px 28px -4px rgba(31, 41, 55, 0.06)",
} as const;

const semanticUtilityProperties = [
  ["bg-", "background-color"],
  ["text-", "color"],
  ["border-", "border-color"],
  ["icon-", "color"],
] as const;

const getSemanticUtilityProperty = (tokenName: string) =>
  semanticUtilityProperties.find(([prefix]) =>
    tokenName.startsWith(prefix),
  )?.[1];

const withoutSemanticUtilityTokens = (tokenMap: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(tokenMap).filter(
      ([tokenName]) => getSemanticUtilityProperty(tokenName) === undefined,
    ),
  );

/**
 * Creates a Tailwind CSS configuration with design tokens
 * @param options Configuration options for customizing the theme
 * @returns Complete Tailwind CSS configuration object
 */
export function createTailwindConfig(
  options: {
    content?: string[];
    darkMode?: Config["darkMode"];
    additionalPlugins?: Config["plugins"];
  } = {},
): Config {
  const {
    content = [
      "./packages/**/*.{js,ts,jsx,tsx}",
      ".storybook/**/*.{js,ts,jsx,tsx}",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode = "media",
    additionalPlugins = [],
  } = options;

  return {
    content,
    darkMode,
    theme: {
      extend: {
        // Colors - comprehensive design token colors with rem-based spacing
        colors: {
          ...withoutSemanticUtilityTokens(colors),
          // Semantic tokens resolved via CSS custom properties (theme-aware)
          ...withoutSemanticUtilityTokens(buildSemanticTailwindColors()),
        },

        // Spacing - converted to rem values for consistent scaling
        spacing: {
          ...spacing,
        },

        // Width/Height - using size tokens converted to rem
        width: {
          ...sizes,
        },
        height: {
          ...sizes,
        },

        // Border width - kept in px for precision
        borderWidth: {
          ...borderWidth,
        },

        // Border radius - converted to rem values + semantic per-theme tokens
        borderRadius: {
          ...borderRadius,
        },

        // Opacity - decimal values
        opacity: {
          ...opacity,
        },

        // Font sizes
        fontSize: {
          ...fontSize,
        },

        // Font weights
        fontWeight: {
          ...Object.fromEntries(
            Object.entries(fontWeight).map(([key, value]) => [
              key,
              String(value),
            ]),
          ),
          normal: "var(--font-weight-normal)",
          medium: "var(--font-weight-medium)",
          semibold: "var(--font-weight-semibold)",
          bold: "var(--font-weight-bold)",
        },

        // Line heights
        lineHeight: {
          "130": "1.3",
          DEFAULT: "1.36",
        },

        // Enhanced shadows
        boxShadow: {
          ...dlsDropShadowTokens,
        },

        // Letter spacing
        letterSpacing: {
          "tight-1": "-0.01em", // -1% for large text
          "tight-2": "-0.02em", // -2%
        },

        // Enhanced transitions
        transitionDuration: {
          "75": "75ms",
          "100": "100ms",
          "150": "150ms",
          "200": "200ms",
          "300": "300ms",
          "500": "500ms",
          "700": "700ms",
          "1000": "1000ms",
        },

        transitionTimingFunction: {
          "ease-in-out-back": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
          "ease-out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
          "ease-in-expo": "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
        },

        // Animation keyframes
        keyframes: {
          "fade-in": {
            "0%": { opacity: "0" },
            "100%": { opacity: "1" },
          },
          "fade-out": {
            "0%": { opacity: "1" },
            "100%": { opacity: "0" },
          },
          "slide-up": {
            "0%": { transform: "translateY(100%)" },
            "100%": { transform: "translateY(0)" },
          },
          "slide-down": {
            "0%": { transform: "translateY(0)" },
            "100%": { transform: "translateY(100%)" },
          },
          "scale-in": {
            "0%": { transform: "scale(0.95)", opacity: "0" },
            "100%": { transform: "scale(1)", opacity: "1" },
          },
        },

        animation: {
          "fade-in": "fade-in 0.2s ease-out forwards",
          "fade-out": "fade-out 0.2s ease-in forwards",
          "slide-up": "slide-up 0.3s ease-out forwards",
          "slide-down": "slide-down 0.2s ease-in forwards",
          "scale-in": "scale-in 0.2s ease-out",
        },
      },
    },
    plugins: [
      // Plugin to add CSS custom properties for all design tokens
      function ({
        addBase,
      }: {
        addBase: (base: Record<string, Record<string, string>>) => void;
      }) {
        // Generate CSS custom properties for all tokens
        const cssVars: Record<string, string> = {};

        cssVars["--font-family-primary"] = themeFontFamilies.cars24.primary;
        cssVars["--tw-lego-font"] = "var(--font-family-primary)";

        // Add color custom properties (now flattened)
        Object.entries(colors).forEach(([name, value]) => {
          if (typeof value === "string") {
            cssVars[`--color-${name}`] = value;
          }
        });

        // Add spacing custom properties
        Object.entries(spacing).forEach(([name, value]) => {
          cssVars[`--spacing-${name}`] = value;
        });

        // Add size custom properties
        Object.entries(sizes).forEach(([name, value]) => {
          cssVars[`--size-${name}`] = value;
        });

        // Add border width custom properties
        Object.entries(borderWidth).forEach(([name, value]) => {
          cssVars[`--border-width-${name}`] = value;
        });

        // Add border radius custom properties
        Object.entries(borderRadius).forEach(([name, value]) => {
          cssVars[`--radius-${name}`] = value;
        });

        // Add opacity custom properties
        Object.entries(opacity).forEach(([name, value]) => {
          cssVars[`--opacity-${name}`] = value;
        });

        // Spacing: canonical --gap-* vars
        Object.assign(cssVars, buildTokenCssVars(allSpacingTokens));

        // Border width: canonical --stroke-* vars
        Object.assign(cssVars, buildTokenCssVars(allBorderWidthTokens));

        // Add font size custom properties
        Object.entries(fontSize).forEach(([name, value]) => {
          cssVars[`--text-${name}`] = value;
        });

        // Add font weight custom properties
        Object.entries(fontWeight).forEach(([name, value]) => {
          cssVars[`--font-weight-${name}`] = String(value);
        });

        Object.assign(cssVars, themeFontWeightCssVars(themeFontWeights.cars24));

        // Add default line height custom property
        cssVars["--line-height-default"] = "1.36";

        Object.assign(
          cssVars,
          themeRadiusScaleToCssVars(themeRadiusScale.cars24),
        );

        // Apply all CSS custom properties to :root
        addBase({
          ":root": cssVars,
          "*": {
            fontFamily: "var(--tw-lego-font)",
            lineHeight: "1.36",
          },
        });
      },

      // Plugin to emit themed semantic CSS custom properties
      function ({
        addBase,
      }: {
        addBase: (base: Record<string, Record<string, string>>) => void;
      }) {
        // :root — all Cars24 tokens as defaults
        addBase({
          ":root": {
            ...semanticTokensToCssVars(themeSemanticTokens["cars24"], ""),
          },
        });

        // [data-theme] selectors override brand tokens + radius + font family
        addBase({
          '[data-theme="carsinfo"]': {
            ...themeOverrideCssVars("carsinfo"),
          },
        });

        addBase({
          '[data-theme="vehicleinfo"]': {
            ...themeOverrideCssVars("vehicleinfo"),
          },
        });

        addBase({
          '[data-theme="teambhp"]': {
            ...themeOverrideCssVars("teambhp"),
          },
        });
      },

      // Plugin to generate directional border radius utilities
      function ({
        addUtilities,
      }: {
        addUtilities: (
          utilities: Record<string, Record<string, string>>,
        ) => void;
      }) {
        const directionalBorderRadiusUtilities: Record<
          string,
          Record<string, string>
        > = {};

        // Generate utilities for each border radius token
        Object.entries(borderRadius).forEach(([radiusKey, radiusValue]) => {
          // rounded-t-{size} - top radius (top-left and top-right)
          directionalBorderRadiusUtilities[`.rounded-t-${radiusKey}`] = {
            "border-top-left-radius": radiusValue,
            "border-top-right-radius": radiusValue,
          };

          // rounded-r-{size} - right radius (top-right and bottom-right)
          directionalBorderRadiusUtilities[`.rounded-r-${radiusKey}`] = {
            "border-top-right-radius": radiusValue,
            "border-bottom-right-radius": radiusValue,
          };

          // rounded-b-{size} - bottom radius (bottom-left and bottom-right)
          directionalBorderRadiusUtilities[`.rounded-b-${radiusKey}`] = {
            "border-bottom-left-radius": radiusValue,
            "border-bottom-right-radius": radiusValue,
          };

          // rounded-l-{size} - left radius (top-left and bottom-left)
          directionalBorderRadiusUtilities[`.rounded-l-${radiusKey}`] = {
            "border-top-left-radius": radiusValue,
            "border-bottom-left-radius": radiusValue,
          };

          // Corner-specific utilities
          // rounded-tl-{size} - top-left only
          directionalBorderRadiusUtilities[`.rounded-tl-${radiusKey}`] = {
            "border-top-left-radius": radiusValue,
          };

          // rounded-tr-{size} - top-right only
          directionalBorderRadiusUtilities[`.rounded-tr-${radiusKey}`] = {
            "border-top-right-radius": radiusValue,
          };

          // rounded-br-{size} - bottom-right only
          directionalBorderRadiusUtilities[`.rounded-br-${radiusKey}`] = {
            "border-bottom-right-radius": radiusValue,
          };

          // rounded-bl-{size} - bottom-left only
          directionalBorderRadiusUtilities[`.rounded-bl-${radiusKey}`] = {
            "border-bottom-left-radius": radiusValue,
          };
        });

        addUtilities(directionalBorderRadiusUtilities);
      },

      // Plugin to generate typography style utilities
      function ({
        addUtilities,
      }: {
        addUtilities: (
          utilities: Record<string, Record<string, string>>,
        ) => void;
      }) {
        const typographyStyleUtilities: Record<
          string,
          Record<string, string>
        > = {};

        Object.entries(typographyStyleTokens).forEach(([tokenName, token]) => {
          typographyStyleUtilities[`.text-style-${tokenName}`] = {
            "font-family": token.fontFamily,
            "font-weight": token.fontWeight,
            "font-size": token.fontSize,
            "line-height": token.lineHeight,
            "letter-spacing": token.letterSpacing,
            "text-transform": token.textTransform,
          };
        });

        addUtilities(typographyStyleUtilities);
      },

      // Icon utilities now generated via extract-css-variables.cjs (not as Tailwind plugin)

      // Plugin to generate explicit semantic color utilities.
      // Token names like "bg-brand-base-alt" include the CSS property prefix,
      // so adding them to theme.extend.colors would produce the doubled-prefix
      // class "bg-bg-brand-base-alt". Instead we register explicit utilities
      // here so that "bg-brand-base-alt", "text-primary", "border-disabled",
      // and "icon-brand-base" all map to the correct CSS property and resolve
      // through the [data-theme] CSS variable cascade.
      function ({
        addUtilities,
      }: {
        addUtilities: (
          utilities: Record<string, Record<string, string>>,
          options?: { respectImportant?: boolean },
        ) => void;
      }) {
        const semanticUtilities: Record<string, Record<string, string>> = {};

        Object.keys(semanticAliasReferences).forEach((tokenName) => {
          const cssProperty = getSemanticUtilityProperty(tokenName);
          if (cssProperty === undefined) {
            return;
          }

          const cssVar = `var(--${tokenName})`;
          semanticUtilities[`.${tokenName}`] = { [cssProperty]: cssVar };
        });

        addUtilities(semanticUtilities, { respectImportant: true });
      },

      typography,

      // Add any additional plugins passed in options
      ...additionalPlugins,
    ],
  };
}

/**
 * Default Tailwind configuration using design tokens
 */
export const tailwindConfig: Config = createTailwindConfig();

export default tailwindConfig;
