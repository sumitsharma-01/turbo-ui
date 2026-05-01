/* istanbul ignore file */
/**
 * Design Tokens — DLS v2.0-2026
 *
 * Industry-standard naming for spacing, sizing, border-width, border-radius,
 * and opacity tokens. All old backward-compat patterns (lego-spacing-*,
 * border-width-*) have been removed.
 *
 * CSS variable naming convention:
 *   Spacing      --gap-{n}        (px value as n)
 *   Stroke       --stroke-{name}
 *   Radius       --radius-{name} / --radius-alt-{name}
 *   Size         --size-{n}
 *   Opacity      --opacity-{n}
 */

// Utility function to convert px to rem (16px = 1rem)
export const pxToRem = (px: number): string => `${px / 16}rem`;

// ─── Spacing ──────────────────────────────────────────────────────────────────

export const allSpacingTokens = {
  // Named
  "gap-none": { value: "0", type: "spacing" },
  // Scale (px)
  "gap-2": { value: pxToRem(2), type: "spacing" },
  "gap-4": { value: pxToRem(4), type: "spacing" },
  "gap-6": { value: pxToRem(6), type: "spacing" },
  "gap-8": { value: pxToRem(8), type: "spacing" },
  "gap-10": { value: pxToRem(10), type: "spacing" },
  "gap-12": { value: pxToRem(12), type: "spacing" },
  "gap-14": { value: pxToRem(14), type: "spacing" },
  "gap-16": { value: pxToRem(16), type: "spacing" },
  "gap-18": { value: pxToRem(18), type: "spacing" },
  "gap-20": { value: pxToRem(20), type: "spacing" },
  "gap-24": { value: pxToRem(24), type: "spacing" },
  "gap-28": { value: pxToRem(28), type: "spacing" },
  "gap-32": { value: pxToRem(32), type: "spacing" },
  "gap-36": { value: pxToRem(36), type: "spacing" },
  "gap-40": { value: pxToRem(40), type: "spacing" },
  "gap-48": { value: pxToRem(48), type: "spacing" },
  "gap-56": { value: pxToRem(56), type: "spacing" },
  "gap-64": { value: pxToRem(64), type: "spacing" },
  "gap-72": { value: pxToRem(72), type: "spacing" },
  "gap-80": { value: pxToRem(80), type: "spacing" },
  "gap-88": { value: pxToRem(88), type: "spacing" },
  "gap-96": { value: pxToRem(96), type: "spacing" },
  "gap-100": { value: pxToRem(100), type: "spacing" },
  "gap-200": { value: pxToRem(200), type: "spacing" },
  "gap-300": { value: pxToRem(300), type: "spacing" },
} as const;

// ─── Border Width (Stroke) ────────────────────────────────────────────────────

export const allBorderWidthTokens = {
  "stroke-none": { value: "0", type: "borderWidth" },
  "stroke-thin": { value: pxToRem(1), type: "borderWidth" },
  "stroke-regular": { value: pxToRem(2), type: "borderWidth" },
  "stroke-medium": { value: pxToRem(3), type: "borderWidth" },
  "stroke-thick": { value: pxToRem(4), type: "borderWidth" },
  "stroke-thicker": { value: pxToRem(3), type: "borderWidth" },
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────

export const allBorderRadiusTokens = {
  "radius-none": { value: "0", type: "radius" },
  "radius-xxs": { value: pxToRem(4), type: "radius" },
  "radius-xs": { value: pxToRem(4), type: "radius" },
  "radius-sm": { value: pxToRem(8), type: "radius" },
  "radius-md": { value: pxToRem(12), type: "radius" },
  "radius-lg": { value: pxToRem(16), type: "radius" },
  "radius-xl": { value: pxToRem(20), type: "radius" },
  "radius-xxl": { value: pxToRem(24), type: "radius" },
  "radius-full": { value: "9999px", type: "radius" },
  "radius-alt-xxs": { value: pxToRem(4), type: "radius" },
  "radius-alt-xs": { value: pxToRem(6), type: "radius" },
  "radius-alt-sm": { value: pxToRem(8), type: "radius" },
  "radius-alt-md": { value: pxToRem(12), type: "radius" },
  "radius-alt-lg": { value: pxToRem(14), type: "radius" },
  "radius-alt-xl": { value: pxToRem(16), type: "radius" },
  "radius-alt-xxl": { value: pxToRem(20), type: "radius" },
} as const;

// ─── Size ─────────────────────────────────────────────────────────────────────

export const allSizeTokens = {
  "size-0": { value: "0", type: "size" },
  "size-2": { value: pxToRem(2), type: "size" },
  "size-4": { value: pxToRem(4), type: "size" },
  "size-6": { value: pxToRem(6), type: "size" },
  "size-8": { value: pxToRem(8), type: "size" },
  "size-10": { value: pxToRem(10), type: "size" },
  "size-12": { value: pxToRem(12), type: "size" },
  "size-14": { value: pxToRem(14), type: "size" },
  "size-16": { value: pxToRem(16), type: "size" },
  "size-18": { value: pxToRem(18), type: "size" },
  "size-20": { value: pxToRem(20), type: "size" },
  "size-24": { value: pxToRem(24), type: "size" },
  "size-28": { value: pxToRem(28), type: "size" },
  "size-32": { value: pxToRem(32), type: "size" },
  "size-36": { value: pxToRem(36), type: "size" },
  "size-40": { value: pxToRem(40), type: "size" },
  "size-48": { value: pxToRem(48), type: "size" },
  "size-56": { value: pxToRem(56), type: "size" },
  "size-64": { value: pxToRem(64), type: "size" },
  "size-72": { value: pxToRem(72), type: "size" },
  "size-80": { value: pxToRem(80), type: "size" },
  "size-88": { value: pxToRem(88), type: "size" },
  "size-96": { value: pxToRem(96), type: "size" },
  "size-100": { value: pxToRem(100), type: "size" },
  "size-200": { value: pxToRem(200), type: "size" },
  "size-300": { value: pxToRem(300), type: "size" },
} as const;

// ─── Opacity ──────────────────────────────────────────────────────────────────

export const allOpacityTokens = {
  "opacity-none": { value: "0", type: "opacity" },
  "opacity-2": { value: "0.02", type: "opacity" },
  "opacity-5": { value: "0.05", type: "opacity" },
  "opacity-10": { value: "0.1", type: "opacity" },
  "opacity-15": { value: "0.15", type: "opacity" },
  "opacity-20": { value: "0.2", type: "opacity" },
  "opacity-25": { value: "0.25", type: "opacity" },
  "opacity-30": { value: "0.3", type: "opacity" },
  "opacity-35": { value: "0.35", type: "opacity" },
  "opacity-40": { value: "0.4", type: "opacity" },
  "opacity-45": { value: "0.45", type: "opacity" },
  "opacity-50": { value: "0.5", type: "opacity" },
  "opacity-55": { value: "0.55", type: "opacity" },
  "opacity-60": { value: "0.6", type: "opacity" },
  "opacity-65": { value: "0.65", type: "opacity" },
  "opacity-70": { value: "0.7", type: "opacity" },
  "opacity-75": { value: "0.75", type: "opacity" },
  "opacity-80": { value: "0.8", type: "opacity" },
  "opacity-85": { value: "0.85", type: "opacity" },
  "opacity-90": { value: "0.9", type: "opacity" },
  "opacity-95": { value: "0.95", type: "opacity" },
  "opacity-100": { value: "1", type: "opacity" },
} as const;

// ─── Type Definitions ─────────────────────────────────────────────────────────

export type SpacingToken = keyof typeof allSpacingTokens;
export type BorderWidthToken = keyof typeof allBorderWidthTokens;
export type BorderRadiusToken = keyof typeof allBorderRadiusTokens;
export type SizeToken = keyof typeof allSizeTokens;
export type OpacityToken = keyof typeof allOpacityTokens;

// ─── Accessor Utilities ───────────────────────────────────────────────────────

export const getSpacing = (token: SpacingToken) =>
  allSpacingTokens[token].value;
export const getBorderWidth = (token: BorderWidthToken) =>
  allBorderWidthTokens[token].value;
export const getBorderRadius = (token: BorderRadiusToken) =>
  allBorderRadiusTokens[token].value;
export const getSize = (token: SizeToken) => allSizeTokens[token].value;
export const getOpacity = (token: OpacityToken) =>
  allOpacityTokens[token].value;

// ─── Tailwind Config Exports ──────────────────────────────────────────────────
// Strip token-category prefixes so Tailwind utility keys are unambiguous.

const prefixedEntriesFirst = <T extends { value: string; type: string }>(
  tokens: Record<string, T>,
  prefix: string,
) =>
  Object.entries(tokens).sort(([a], [b]) => {
    const aIsPrefixed = a.startsWith(prefix);
    const bIsPrefixed = b.startsWith(prefix);
    if (aIsPrefixed === bIsPrefixed) return 0;
    return aIsPrefixed ? -1 : 1;
  });

export const tailwindSpacing = prefixedEntriesFirst(
  allSpacingTokens,
  "gap-",
).reduce(
  (acc, [key, token]) => {
    const normalizedKey = key.startsWith("gap-") ? key.slice(4) : key;
    if (acc[normalizedKey] === undefined) {
      acc[normalizedKey] = token.value;
    }
    return acc;
  },
  {} as Record<string, string>,
);

export const tailwindBorderWidth = prefixedEntriesFirst(
  allBorderWidthTokens,
  "stroke-",
).reduce(
  (acc, [key, token]) => {
    const normalizedKey = key.startsWith("stroke-") ? key.slice(7) : key;
    if (acc[normalizedKey] === undefined) {
      acc[normalizedKey] = token.value;
    }
    return acc;
  },
  {} as Record<string, string>,
);

export const tailwindBorderRadius = prefixedEntriesFirst(
  allBorderRadiusTokens,
  "radius-",
).reduce(
  (acc, [key, token]) => {
    const normalizedKey = key.startsWith("radius-") ? key.slice(7) : key;
    if (acc[normalizedKey] === undefined) {
      acc[normalizedKey] = token.value;
    }
    return acc;
  },
  {} as Record<string, string>,
);

export const tailwindSizes = prefixedEntriesFirst(
  allSizeTokens,
  "size-",
).reduce(
  (acc, [key, token]) => {
    const normalizedKey = key.startsWith("size-") ? key.slice(5) : key;
    if (acc[normalizedKey] === undefined) {
      acc[normalizedKey] = token.value;
    }
    return acc;
  },
  {} as Record<string, string>,
);

export const tailwindOpacity = prefixedEntriesFirst(
  allOpacityTokens,
  "opacity-",
).reduce(
  (acc, [key, token]) => {
    const normalizedKey = key.startsWith("opacity-") ? key.slice(8) : key;
    if (acc[normalizedKey] === undefined) {
      acc[normalizedKey] = token.value;
    }
    return acc;
  },
  {} as Record<string, string>,
);

/**
 * Builds a `{ "--key": "value" }` CSS custom property map from a token object.
 *
 * Example: { "gap-10": { value: "0.625rem" } } → { "--gap-10": "0.625rem" }
 */
export function buildTokenCssVars(
  tokens: Record<string, { value: string; type: string }>,
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, token] of Object.entries(tokens)) {
    result[`--${key}`] = token.value;
  }
  return result;
}

// DEFAULT EXPORT
export default {
  spacing: allSpacingTokens,
  borderWidth: allBorderWidthTokens,
  borderRadius: allBorderRadiusTokens,
  sizes: allSizeTokens,
  opacity: allOpacityTokens,
  tailwind: {
    spacing: tailwindSpacing,
    borderWidth: tailwindBorderWidth,
    borderRadius: tailwindBorderRadius,
    width: tailwindSizes,
    height: tailwindSizes,
    opacity: tailwindOpacity,
  },
};
