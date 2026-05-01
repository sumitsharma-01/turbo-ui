/**
 * Cars24 brand tokens.
 *
 * DLS v2.0-2026: The old verbose color-border-brand-* / color-surface-brand-* /
 * color-text-brand-* / color-icon-brand-* tokens have been removed.
 * Brand context is now expressed entirely through the `brand-*` and
 * `brand-alt-*` CSS variables defined in additive-aliases.ts, which point
 * to the cobalt-blue primitive scale for this theme.
 */
export const cars24BrandTokens: Record<string, string> = {};

export type Cars24BrandTokens = typeof cars24BrandTokens;
