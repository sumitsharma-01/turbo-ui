export declare const THEME_NAMES: readonly ["cars24", "carsinfo", "vehicleinfo"];
export type ThemeName = (typeof THEME_NAMES)[number];
export declare const DEFAULT_THEME: ThemeName;
export type SemanticTokenMap = Record<string, string>;
export declare const themeSemanticTokens: Record<ThemeName, SemanticTokenMap>;
/**
 * Converts a flat token map into `{ "--lego-<key>": "<value>" }` suitable
 * for Tailwind's `addBase()`.
 */
export declare function semanticTokensToCssVars(tokens: SemanticTokenMap): Record<string, string>;
/**
 * Returns **only** the brand-specific tokens for a given theme (the 74
 * tokens that differ from the defaults set on `:root`).  Used by the
 * `[data-theme]` overrides so we ship the minimum CSS.
 */
export declare function getBrandOverrides(theme: ThemeName): SemanticTokenMap;
/**
 * Builds a flat `{ "lego-<token-key>": "var(--lego-<token-key>)" }` object
 * that can be spread into `theme.extend.colors` so Tailwind generates
 * utilities like `bg-lego-color-surface-brand-primary-rest`.
 */
export declare function buildSemanticTailwindColors(): Record<string, string>;
//# sourceMappingURL=semantic-tokens.d.ts.map