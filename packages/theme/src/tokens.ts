/* istanbul ignore file */
import {
  allFontSizeTokens,
  fontWeights,
  fontFamilyTokens,
  allLetterSpacingTokens,
  lineHeightTokens,
  typographySizeTokens,
} from "./font-tokens";
import { typographyStyleTokens } from "./typography-style-tokens";
import { semanticAliasReferences } from "./semantic-alias-tokens";
import {
  tailwindSpacing,
  tailwindBorderWidth,
  tailwindBorderRadius,
  tailwindSizes,
  tailwindOpacity,
  allSpacingTokens,
  allBorderWidthTokens,
  allBorderRadiusTokens,
  allSizeTokens,
  allOpacityTokens,
} from "./design-tokens";
import { primitiveColorDefinitions } from "./color-tokens";

// Function to flatten nested color objects for Tailwind
function flattenColors(
  colorObj: Record<string, string | Record<string, unknown>>,
  prefix = "",
): Record<string, string> {
  const flattened: Record<string, string> = {};

  for (const [key, value] of Object.entries(colorObj)) {
    const newKey = prefix ? `${prefix}-${key}` : key;

    if (typeof value === "string") {
      flattened[newKey] = value;
    } else if (typeof value === "object" && value !== null) {
      Object.assign(
        flattened,
        flattenColors(
          value as Record<string, string | Record<string, unknown>>,
          newKey,
        ),
      );
    }
  }

  return flattened;
}

// Flatten all primitive colors for Tailwind and alias resolution
const flattenedPrimitiveColors = flattenColors(primitiveColorDefinitions);

const resolvedPrimitiveColorLookup = { ...flattenedPrimitiveColors };

const semanticAliasColors = Object.entries(semanticAliasReferences).reduce(
  (acc, [aliasToken, referenceToken]) => {
    const normalizedReferenceToken =
      referenceToken === "base-black"
        ? "base-black-500"
        : referenceToken === "base-white"
          ? "base-white-500"
          : referenceToken;

    const resolvedColor =
      resolvedPrimitiveColorLookup[normalizedReferenceToken];

    if (
      resolvedColor &&
      resolvedPrimitiveColorLookup[aliasToken] === undefined
    ) {
      acc[aliasToken] = resolvedColor;
    }

    return acc;
  },
  {} as Record<string, string>,
);

export const colors = {
  // Primitive colors (flattened for Tailwind)
  ...flattenedPrimitiveColors,
  // Resolved semantic alias colors
  ...semanticAliasColors,
};

// Enhanced spacing with design tokens (converted to rem)
export const spacing = {
  // Spacing tokens
  ...tailwindSpacing,
};

// Enhanced sizes for width/height (converted to rem)
export const sizes = {
  ...tailwindSizes,
};

// Border widths from design tokens
export const borderWidth = {
  ...tailwindBorderWidth,
};

// Border radius from design tokens (converted to rem)
export const borderRadius = {
  ...tailwindBorderRadius,
};

// Opacity values from design tokens
export const opacity = {
  ...tailwindOpacity,
};

// Transform font tokens to Tailwind fontSize format
export const fontSize = Object.entries(allFontSizeTokens).reduce(
  (acc, [key, token]) => {
    acc[key] = token.fontSize;
    return acc;
  },
  {} as Record<string, string>,
);

// Export font weights for Tailwind
export const fontWeight = fontWeights;
export const fontFamily = fontFamilyTokens;
export const letterSpacing = allLetterSpacingTokens;
export const lineHeight = lineHeightTokens;
export const typographySize = typographySizeTokens;
export const typographyStyles = typographyStyleTokens;

// Animation keyframes from Tailwind config
export const keyframes = {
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
};

// Animation definitions from Tailwind config
export const animations = {
  "fade-in": "fade-in 0.2s ease-out forwards",
  "fade-out": "fade-out 0.2s ease-in forwards",
  "slide-up": "slide-up 0.3s ease-out forwards",
  "slide-down": "slide-down 0.2s ease-in forwards",
  "scale-in": "scale-in 0.2s ease-out",
};

// Re-export all font token types and utilities
export * from "./font-tokens";

// Re-export design token utilities and types
export * from "./design-tokens";

// Re-export semantic token utilities and types
export * from "./semantic-tokens";
export * from "./semantic-alias-tokens";
export * from "./typography-style-tokens";

// Tree-shakable exports
export type ColorsType = typeof colors;
export type SpacingType = typeof spacing;
export type SizesType = typeof sizes;
export type BorderWidthType = typeof borderWidth;
export type BorderRadiusType = typeof borderRadius;
export type OpacityType = typeof opacity;
export type FontSizeType = typeof fontSize;
export type FontWeightType = typeof fontWeight;
export type FontFamilyType = typeof fontFamily;
export type LetterSpacingType = typeof letterSpacing;
export type LineHeightType = typeof lineHeight;
export type TypographySizeType = typeof typographySize;
export type TypographyStylesType = typeof typographyStyles;
export type KeyframesType = typeof keyframes;
export type AnimationsType = typeof animations;

// Enhanced default export with all token categories
const tokens = {
  colors,
  spacing,
  sizes,
  borderWidth,
  borderRadius,
  opacity,
  fontSize,
  fontWeight,
  fontFamily,
  letterSpacing,
  lineHeight,
  typographySize,
  typographyStyles,
  keyframes,
  animations,
  // Original token objects for advanced usage
  designTokens: {
    spacing: allSpacingTokens,
    borderWidth: allBorderWidthTokens,
    borderRadius: allBorderRadiusTokens,
    sizes: allSizeTokens,
    opacity: allOpacityTokens,
    colors: primitiveColorDefinitions,
  },
};

export default tokens;
