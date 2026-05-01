/**
 * Semantic Tokens Aggregator — DLS v2.0-2026
 *
 * Merges shared tokens with per-theme brand tokens to produce a complete
 * semantic token set for each theme. All tokens are emitted without a prefix
 * (e.g. --bg-brand-base, --brand-500) — the old --lego-* prefix system
 * has been removed.
 */
import { sharedSemanticTokens } from "./themes/shared";
import { cars24BrandTokens } from "./themes/cars24";
import { carsinfoBrandTokens } from "./themes/carsinfo";
import { vehicleinfoBrandTokens } from "./themes/vehicleinfo";
import { teambhpBrandTokens } from "./themes/teambhp";
import {
  sharedSemanticAliases,
  themeAliasesByTheme,
} from "./themes/brand-aliases";

// ---------------------------------------------------------------------------
// Theme names
// ---------------------------------------------------------------------------

export const THEME_NAMES = [
  "cars24",
  "carsinfo",
  "vehicleinfo",
  "teambhp",
] as const;
export type ThemeName = (typeof THEME_NAMES)[number];
export const DEFAULT_THEME: ThemeName = "cars24";

// ---------------------------------------------------------------------------
// Brand token map (keyed by theme name)
// ---------------------------------------------------------------------------

const brandTokensByTheme: Record<ThemeName, Record<string, string>> = {
  cars24: cars24BrandTokens,
  carsinfo: carsinfoBrandTokens,
  vehicleinfo: vehicleinfoBrandTokens,
  teambhp: teambhpBrandTokens,
};

// ---------------------------------------------------------------------------
// Complete token set per theme (shared + brand)
// ---------------------------------------------------------------------------

export type SemanticTokenMap = Record<string, string>;

function appendOnlyTokens(
  baseTokens: SemanticTokenMap,
  extraTokens: Record<string, string>,
): SemanticTokenMap {
  return Object.entries(extraTokens).reduce(
    (acc, [tokenName, tokenValue]) => {
      if (acc[tokenName] === undefined) {
        acc[tokenName] = tokenValue;
      }
      return acc;
    },
    { ...baseTokens },
  );
}

function buildThemeTokens(theme: ThemeName): SemanticTokenMap {
  const baseSharedTokens = appendOnlyTokens(
    sharedSemanticTokens,
    sharedSemanticAliases,
  );

  const withThemeBrandTokens = {
    ...baseSharedTokens,
    ...brandTokensByTheme[theme],
  };

  return appendOnlyTokens(withThemeBrandTokens, themeAliasesByTheme[theme]);
}

export const themeSemanticTokens: Record<ThemeName, SemanticTokenMap> = {
  cars24: buildThemeTokens("cars24"),
  carsinfo: buildThemeTokens("carsinfo"),
  vehicleinfo: buildThemeTokens("vehicleinfo"),
  teambhp: buildThemeTokens("teambhp"),
};

// ---------------------------------------------------------------------------
// CSS variable helpers
// ---------------------------------------------------------------------------

/**
 * Converts a flat token map into `{ "--<key>": "<value>" }` for Tailwind's
 * `addBase()`. The prefix defaults to "" so all vars are emitted as-is
 * (e.g. --bg-brand-base, --brand-500).
 */
export function semanticTokensToCssVars(
  tokens: SemanticTokenMap,
  prefix = "",
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(tokens)) {
    vars[`--${prefix}${key}`] = value;
  }
  return vars;
}

/**
 * Returns only the brand-specific tokens for a given theme — used by the
 * `[data-theme]` overrides so we ship the minimum CSS delta.
 */
export function getBrandOverrides(theme: ThemeName): SemanticTokenMap {
  return {
    ...brandTokensByTheme[theme],
    ...themeAliasesByTheme[theme],
  };
}

// ---------------------------------------------------------------------------
// Tailwind color map helper
// ---------------------------------------------------------------------------

/**
 * Builds a flat `{ "<token-key>": "var(--<token-key>)" }` object that can be
 * spread into `theme.extend.colors` so Tailwind generates utilities like
 * `bg-brand-base`, `text-primary`, `border-disabled`.
 */
export function buildSemanticTailwindColors(): Record<string, string> {
  const colors: Record<string, string> = {};
  for (const key of Object.keys(themeSemanticTokens.cars24)) {
    colors[key] = `var(--${key})`;
  }
  return colors;
}
