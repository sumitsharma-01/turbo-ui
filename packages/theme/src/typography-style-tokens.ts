/* istanbul ignore file */
import { pxToRem } from "./design-tokens";

export interface TypographyStyleToken {
  fontFamily: string;
  fontWeight: string;
  fontSize: string;
  lineHeight: string;
  letterSpacing: string;
  textTransform: "none" | "uppercase";
}

const weightVarByName = {
  regular: "var(--font-weight-regular)",
  medium: "var(--font-weight-medium)",
  semibold: "var(--font-weight-semibold)",
  bold: "var(--font-weight-bold)",
} as const;

const makeTypographyStyle = ({
  fontWeight,
  fontSizePx,
  lineHeightPx,
  letterSpacingPx,
  textTransform = "none",
}: {
  fontWeight: keyof typeof weightVarByName;
  fontSizePx: number;
  lineHeightPx: number;
  letterSpacingPx: number;
  textTransform?: "none" | "uppercase";
}): TypographyStyleToken => ({
  fontFamily: "var(--font-family-primary)",
  fontWeight: weightVarByName[fontWeight],
  fontSize: pxToRem(fontSizePx),
  lineHeight: pxToRem(lineHeightPx),
  letterSpacing: pxToRem(letterSpacingPx),
  textTransform,
});

export const typographyStyleTokens = {
  // ─── Title / Display ────────────────────────────────────────────────────────
  "title-display-1-medium": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 32,
    lineHeightPx: 36,
    letterSpacingPx: -0.05,
  }),
  "title-display-1-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 32,
    lineHeightPx: 36,
    letterSpacingPx: -0.05,
  }),
  "title-display-1-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 32,
    lineHeightPx: 36,
    letterSpacingPx: -0.05,
  }),
  "title-display-2-medium": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 24,
    lineHeightPx: 28,
    letterSpacingPx: -0.05,
  }),
  "title-display-2-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 24,
    lineHeightPx: 28,
    letterSpacingPx: -0.05,
  }),
  "title-display-2-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 24,
    lineHeightPx: 28,
    letterSpacingPx: -0.05,
  }),

  // ─── Headline ───────────────────────────────────────────────────────────────
  "headline-h1-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 24,
    lineHeightPx: 28,
    letterSpacingPx: -0.05,
  }),
  "headline-h1-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 24,
    lineHeightPx: 28,
    letterSpacingPx: -0.05,
  }),
  "headline-h2-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 19,
    lineHeightPx: 24,
    letterSpacingPx: -0.03,
  }),
  "headline-h2-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 19,
    lineHeightPx: 24,
    letterSpacingPx: -0.03,
  }),
  "headline-h3-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 17,
    lineHeightPx: 22,
    letterSpacingPx: -0.02,
  }),
  "headline-h3-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 17,
    lineHeightPx: 22,
    letterSpacingPx: -0.02,
  }),
  "headline-h4-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 15,
    lineHeightPx: 20,
    letterSpacingPx: -0.02,
  }),
  "headline-h4-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 15,
    lineHeightPx: 20,
    letterSpacingPx: -0.02,
  }),
  "headline-h5-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 13,
    lineHeightPx: 18,
    letterSpacingPx: 0,
  }),
  "headline-h5-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 13,
    lineHeightPx: 18,
    letterSpacingPx: 0,
  }),
  "headline-h6-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 11,
    lineHeightPx: 16,
    letterSpacingPx: 0,
  }),
  "headline-h6-bold": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 11,
    lineHeightPx: 16,
    letterSpacingPx: 0,
  }),

  // ─── Utility / Label ────────────────────────────────────────────────────────
  "utility-label-1-regular": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 16,
    lineHeightPx: 20,
    letterSpacingPx: 0,
  }),
  "utility-label-1-medium": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 16,
    lineHeightPx: 20,
    letterSpacingPx: 0,
  }),
  "utility-label-1-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 16,
    lineHeightPx: 20,
    letterSpacingPx: 0,
  }),
  "utility-label-2-regular": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 14,
    lineHeightPx: 18,
    letterSpacingPx: 0,
  }),
  "utility-label-2-medium": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 14,
    lineHeightPx: 18,
    letterSpacingPx: 0,
  }),
  "utility-label-2-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 14,
    lineHeightPx: 18,
    letterSpacingPx: 0,
  }),
  "utility-label-3-regular": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 12,
    lineHeightPx: 16,
    letterSpacingPx: 0,
  }),
  "utility-label-3-medium": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 12,
    lineHeightPx: 16,
    letterSpacingPx: 0,
  }),
  "utility-label-3-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 12,
    lineHeightPx: 16,
    letterSpacingPx: 0,
  }),
  "utility-label-4-regular": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 11,
    lineHeightPx: 14,
    letterSpacingPx: 0,
  }),
  "utility-label-4-medium": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 11,
    lineHeightPx: 14,
    letterSpacingPx: 0,
  }),
  "utility-label-4-semibold": makeTypographyStyle({
    fontWeight: "semibold",
    fontSizePx: 11,
    lineHeightPx: 14,
    letterSpacingPx: 0,
  }),

  // ─── Paragraph / Body ───────────────────────────────────────────────────────
  "paragraph-body-1": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 16,
    lineHeightPx: 24,
    letterSpacingPx: 0,
  }),
  "paragraph-body-2": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 14,
    lineHeightPx: 20,
    letterSpacingPx: 0,
  }),
  "paragraph-body-3": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 12,
    lineHeightPx: 18,
    letterSpacingPx: 0,
  }),
  "utility-fine-print": makeTypographyStyle({
    fontWeight: "regular",
    fontSizePx: 9,
    lineHeightPx: 13,
    letterSpacingPx: 0,
  }),

  // ─── Caption ────────────────────────────────────────────────────────────────
  "caption-md": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 10,
    lineHeightPx: 14,
    letterSpacingPx: 0,
  }),
  "caption-sm": makeTypographyStyle({
    fontWeight: "medium",
    fontSizePx: 9,
    lineHeightPx: 12,
    letterSpacingPx: 0,
  }),
  "caption-extended-md": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 10,
    lineHeightPx: 14,
    letterSpacingPx: 2,
    textTransform: "uppercase",
  }),
  "caption-extended-sm": makeTypographyStyle({
    fontWeight: "bold",
    fontSizePx: 9,
    lineHeightPx: 12,
    letterSpacingPx: 2,
    textTransform: "uppercase",
  }),
} as const;

export type TypographyStyleTokenName = keyof typeof typographyStyleTokens;
