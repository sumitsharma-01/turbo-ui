/* istanbul ignore file */
/**
 * Typography Design Tokens - Tailwind Naming Convention
 * Font sizes following Tailwind's semantic naming
 */

import { pxToRem } from "./design-tokens";

interface FontSizeToken {
  fontSize: string;
}

type TailwindFontWeightName =
  | "thin"
  | "extralight"
  | "light"
  | "normal"
  | "medium"
  | "semibold"
  | "bold"
  | "extrabold"
  | "black"
  | "regular";

type TailwindFontSizeName =
  | "4xs"
  | "3xs"
  | "2xs"
  | "xs"
  | "sm"
  | "base"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl"
  | "7xl"
  | "8xl"
  | "9xl"
  | "10xl"
  | "11xl"
  | "12xl";

// Font weight definitions (same as Tailwind)
const fontWeights: Record<TailwindFontWeightName, number> = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
  regular: 400,
};

// Font size tokens using Tailwind naming convention
const fontSizeTokens: Record<TailwindFontSizeName, FontSizeToken> = {
  xs: {
    fontSize: "0.75rem",
  },
  sm: {
    fontSize: "0.875rem",
  },
  base: {
    fontSize: "1rem",
  },
  lg: {
    fontSize: "1.125rem",
  },
  xl: {
    fontSize: "1.3125rem",
  },
  "2xl": {
    fontSize: "1.5rem",
  },
  "3xl": {
    fontSize: "1.75rem",
  },
  "4xl": {
    fontSize: "2rem",
  },
  "5xl": {
    fontSize: "2.25rem",
  },
  "6xl": {
    fontSize: "2.625rem",
  },
  "7xl": {
    fontSize: "3rem",
  },
  "8xl": {
    fontSize: "3.4375rem",
  },
  "9xl": {
    fontSize: "4rem",
  },
  "10xl": {
    fontSize: "4.5625rem",
  },
  "11xl": {
    fontSize: "5.25rem",
  },
  "12xl": {
    fontSize: "6rem",
  },
  "2xs": {
    fontSize: "0.625rem",
  },
  "3xs": {
    fontSize: "0.5625rem",
  },
  "4xs": {
    fontSize: "0.5rem",
  },
};

const fontFamilyTokens = {
  "font-family-primary": "Geist",
} as const;

/**
 * Letter-spacing tokens — DLS v2.0-2026 canonical names.
 * Values are in px (raw Figma spec), matching the new --letter-spacing-* CSS vars.
 *
 * Naming follows the new text-style hierarchy:
 *   title-display-*  → large display/hero text
 *   headline-h*      → heading levels h1–h6
 *   paragraph-body-* → body copy
 *   utility-label-*  → UI labels
 *   utility-fine-print
 *   caption-md / caption-sm
 */
const letterSpacingTokens = {
  // Title / Display
  "letter-spacing-title-display-1": "-0.05px",
  "letter-spacing-title-display-2": "-0.05px",
  // Headline
  "letter-spacing-headline-h1": "-0.05px",
  "letter-spacing-headline-h2": "-0.03px",
  "letter-spacing-headline-h3": "-0.02px",
  "letter-spacing-headline-h4": "-0.02px",
  "letter-spacing-headline-h5": "0px",
  "letter-spacing-headline-h6": "0px",
  // Paragraph
  "letter-spacing-paragraph-body-1": "0px",
  "letter-spacing-paragraph-body-2": "0px",
  "letter-spacing-paragraph-body-3": "0px",
  // Utility
  "letter-spacing-utility-label-1": "0px",
  "letter-spacing-utility-label-2": "0px",
  "letter-spacing-utility-label-3": "0px",
  "letter-spacing-utility-label-4": "0px",
  "letter-spacing-utility-fine-print": "0px",
  // Caption
  "letter-spacing-caption-md": "0px",
  "letter-spacing-caption-sm": "0px",
  "letter-spacing-caption-md-ext": "2px",
  "letter-spacing-caption-sm-ext": "2px",
} as const;

/**
 * Line-height tokens — DLS v2.0-2026 canonical names.
 * Values match the new --line-height-* CSS vars from the Figma token audit.
 */
const lineHeightTokens = {
  // Title / Display
  "line-height-title-display-1": pxToRem(36),
  "line-height-title-display-2": pxToRem(28),
  // Headline
  "line-height-headline-h1": pxToRem(28),
  "line-height-headline-h2": pxToRem(24),
  "line-height-headline-h3": pxToRem(22),
  "line-height-headline-h4": pxToRem(20),
  "line-height-headline-h5": pxToRem(18),
  "line-height-headline-h6": pxToRem(16),
  // Paragraph
  "line-height-paragraph-body-1": pxToRem(24),
  "line-height-paragraph-body-2": pxToRem(20),
  "line-height-paragraph-body-3": pxToRem(18),
  // Utility
  "line-height-utility-label-1": pxToRem(20),
  "line-height-utility-label-2": pxToRem(18),
  "line-height-utility-label-3": pxToRem(16),
  "line-height-utility-label-4": pxToRem(14),
  "line-height-utility-fine-print": pxToRem(13),
  // Caption
  "line-height-caption-md": pxToRem(14),
  "line-height-caption-sm": pxToRem(12),
} as const;

/**
 * Font-size tokens — DLS v2.0-2026 canonical names.
 * Values match the new --size-* CSS vars from the Figma token audit.
 */
const typographySizeTokens = {
  // Title / Display
  "size-title-display-1": pxToRem(32),
  "size-title-display-2": pxToRem(24),
  // Headline
  "size-headline-h1": pxToRem(24),
  "size-headline-h2": pxToRem(19),
  "size-headline-h3": pxToRem(17),
  "size-headline-h4": pxToRem(15),
  "size-headline-h5": pxToRem(13),
  "size-headline-h6": pxToRem(11),
  // Paragraph
  "size-paragraph-body-1": pxToRem(16),
  "size-paragraph-body-2": pxToRem(14),
  "size-paragraph-body-3": pxToRem(12),
  // Utility
  "size-utility-label-1": pxToRem(16),
  "size-utility-label-2": pxToRem(14),
  "size-utility-label-3": pxToRem(12),
  "size-utility-label-4": pxToRem(11),
  "size-utility-fine-print": pxToRem(9),
  // Caption
  "size-caption-md": pxToRem(10),
  "size-caption-sm": pxToRem(9),
} as const;

// Combined font size tokens (Tailwind scale only — DLS canonical sizes via typographySizeTokens)
const allFontSizeTokens: Record<TailwindFontSizeName, FontSizeToken> =
  fontSizeTokens;

const allLetterSpacingTokens = {
  ...letterSpacingTokens,
} as const;

export {
  fontWeights,
  fontSizeTokens,
  allFontSizeTokens,
  fontFamilyTokens,
  letterSpacingTokens,
  allLetterSpacingTokens,
  lineHeightTokens,
  typographySizeTokens,
};
export type { FontSizeToken, TailwindFontWeightName, TailwindFontSizeName };
export type FontFamilyToken = keyof typeof fontFamilyTokens;
export type LetterSpacingToken = keyof typeof allLetterSpacingTokens;
export type LineHeightToken = keyof typeof lineHeightTokens;
export type TypographySizeToken = keyof typeof typographySizeTokens;

export default {
  fontWeights,
  fontSizeTokens: allFontSizeTokens,
  fontFamily: fontFamilyTokens,
  letterSpacing: allLetterSpacingTokens,
  lineHeight: lineHeightTokens,
  typographySize: typographySizeTokens,
};
