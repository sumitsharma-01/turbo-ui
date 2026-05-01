/**
 * Shared semantic tokens — identical across all themes.
 *
 * DLS v2.0-2026: The old verbose `color-border-*` / `color-surface-*` /
 * `color-text-*` / `color-icon-*` naming has been removed in favour of the
 * flat semantic alias system (`bg-*`, `text-*`, `border-*`, `icon-*`) that
 * lives in semantic-alias-tokens.ts and is resolved via additive-aliases.ts.
 *
 * This file is kept as the authoritative place to add any future hardcoded
 * shared token overrides that cannot be expressed as primitive references.
 */
export const sharedSemanticTokens: Record<string, string> = {};
