/* istanbul ignore file */
/**
 * Semantic Alias Token References
 *
 * Maps semantic token names to primitive token references.
 * Values are resolved to their hex equivalents in tokens.ts.
 *
 * Naming convention (industry standard):
 *   {category}-{subject}-{variant}-{state}
 *
 * Categories: bg | text | border | icon
 *
 * Generated from DLS v2.0-2026 (Figma).
 */
export const semanticAliasReferences = {
  // ─── Background — Brand ───────────────────────────────────────────────────
  "bg-brand-base": "brand-500",
  "bg-brand-base-alt": "brand-alt-500",
  "bg-brand-base-alt-hover": "brand-alt-600",
  "bg-brand-base-hover": "brand-600",
  "bg-brand-bold": "brand-600",
  "bg-brand-bold-alt": "brand-alt-600",
  "bg-brand-bold-alt-hover": "brand-alt-700",
  "bg-brand-bold-hover": "brand-700",
  "bg-brand-bolder": "brand-700",
  "bg-brand-bolder-alt": "brand-alt-700",
  "bg-brand-bolder-alt-hover": "brand-alt-800",
  "bg-brand-bolder-hover": "brand-800",
  "bg-brand-subtle": "brand-100",
  "bg-brand-subtle-alt": "brand-alt-100",
  "bg-brand-subtle-alt-hover": "brand-alt-200",
  "bg-brand-subtle-hover": "brand-200",
  "bg-brand-subtler": "brand-50",
  "bg-brand-subtler-alt": "brand-alt-50",
  "bg-brand-subtler-alt-hover": "brand-alt-100",
  "bg-brand-subtler-hover": "brand-100",

  // ─── Background — Feedback ────────────────────────────────────────────────
  "bg-danger-base": "red-600",
  "bg-danger-bold": "red-700",
  "bg-danger-subtle": "red-100",
  "bg-danger-subtler": "red-50",
  "bg-danger-subtler-hover": "red-100",
  "bg-info-base": "bright-blue-600",
  "bg-info-bold": "bright-blue-700",
  "bg-info-subtle": "bright-blue-100",
  "bg-info-subtler": "bright-blue-50",
  "bg-success-base": "green-600",
  "bg-success-bold": "green-700",
  "bg-success-subtle": "green-100",
  "bg-success-subtler": "green-50",
  "bg-warning-base": "amber-600",
  "bg-warning-bold": "amber-700",
  "bg-warning-subtle": "amber-100",
  "bg-warning-subtler": "amber-50",

  // ─── Background — Neutral ─────────────────────────────────────────────────
  "bg-primary": "base-white",
  "bg-primary-hover": "slate-100",
  "bg-primary-inverse": "base-black",
  "bg-primary-inverse-hover": "neutral-900",
  "bg-secondary": "slate-100",
  "bg-secondary-alpha": "alpha-black-50",
  "bg-secondary-alpha-hover": "alpha-black-100",
  "bg-secondary-hover": "slate-200",
  "bg-secondary-inverse": "neutral-800",
  "bg-secondary-inverse-alpha": "alpha-white-200",
  "bg-secondary-inverse-alpha-hover": "alpha-white-200",
  "bg-secondary-inverse-hover": "neutral-700",
  "bg-tertiary": "slate-200",
  "bg-tertiary-hover": "slate-300",
  "bg-quaternary": "slate-300",
  "bg-quaternary-hover": "slate-400",

  // ─── Background — Disabled ────────────────────────────────────────────────
  "bg-disabled": "slate-200",
  "bg-disabled-alpha": "alpha-black-100",
  "bg-disabled-inverse": "alpha-white-100",
  // Legacy typo kept as an alias for CSV/backward compatibility.
  "bg-disabled-suble": "slate-100",
  "bg-disabled-subtle": "slate-100",

  // ─── Background — Overlay ─────────────────────────────────────────────────
  "bg-overlay": "alpha-black-600",
  "bg-overlay-subtle": "alpha-black-400",

  // ─── Border — Brand ───────────────────────────────────────────────────────
  "border-brand-base": "brand-500",
  "border-brand-base-alt": "brand-alt-500",
  "border-brand-bold": "brand-900",
  "border-brand-subtle": "brand-200",

  // ─── Border — Feedback ────────────────────────────────────────────────────
  "border-danger-base": "red-600",
  "border-danger-bold": "red-700",
  "border-danger-subtle": "red-100",
  "border-info-base": "bright-blue-600",
  "border-info-bold": "bright-blue-700",
  "border-info-subtle": "bright-blue-200",
  "border-success-base": "green-600",
  "border-success-bold": "green-700",
  "border-success-subtle": "green-300",
  "border-warning-base": "amber-600",
  "border-warning-bold": "amber-700",
  "border-warning-subtle": "amber-200",

  // ─── Border — Neutral ─────────────────────────────────────────────────────
  "border-primary": "slate-200",
  "border-primary-hover": "slate-300",
  "border-primary-inverse": "neutral-800",
  "border-primary-inverse-hover": "neutral-700",
  "border-secondary": "slate-300",
  "border-secondary-alpha": "alpha-black-300",
  "border-secondary-alpha-hover": "alpha-black-400",
  "border-secondary-alt": "alpha-black-300",
  "border-secondary-alt-hover": "alpha-black-400",
  "border-secondary-hover": "slate-400",
  "border-secondary-inverse": "neutral-700",
  "border-secondary-inverse-alpha": "alpha-white-300",
  "border-secondary-inverse-alpha-hover": "alpha-white-400",
  "border-secondary-inverse-alt": "alpha-white-300",
  "border-secondary-inverse-alt-hover": "alpha-white-400",
  "border-tertiary": "slate-400",
  "border-tertiary-alpha": "alpha-black-300",
  "border-tertiary-alpha-hover": "alpha-black-400",
  "border-tertiary-alt": "alpha-black-300",
  "border-tertiary-alt-hover": "alpha-black-400",
  "border-tertiary-hover": "slate-500",
  "border-tertiary-inverse": "neutral-600",

  // ─── Border — Disabled ────────────────────────────────────────────────────
  "border-disabled": "slate-300",
  "border-disabled-alpha": "alpha-black-200",
  "border-disabled-inverse": "alpha-white-200",
  "border-disabled-subtle": "alpha-black-100",

  // ─── Border — Fixed ───────────────────────────────────────────────────────
  "border-black": "base-black",
  "border-white": "base-white",
  "border-on-color": "base-white",

  // ─── Text — Brand ─────────────────────────────────────────────────────────
  "text-brand-base": "brand-500",
  "text-brand-base-alt": "brand-alt-500",
  "text-brand-base-alt-hover": "brand-alt-600",
  "text-brand-bold": "brand-900",
  "text-brand-subtle": "brand-300",
  "text-brand-subtler": "brand-100",

  // ─── Text — Feedback ──────────────────────────────────────────────────────
  "text-danger-base": "red-600",
  "text-danger-bold": "red-700",
  "text-danger-subtle": "red-100",
  "text-info-base": "bright-blue-600",
  "text-info-bold": "bright-blue-700",
  "text-info-subtle": "bright-blue-100",
  "text-success-base": "green-600",
  "text-success-bold": "green-700",
  "text-success-subtle": "green-100",
  "text-warning-base": "amber-600",
  "text-warning-bold": "amber-700",
  "text-warning-subtle": "amber-100",

  // ─── Text — Neutral ───────────────────────────────────────────────────────
  "text-primary": "slate-950",
  "text-primary-inverse": "base-white",
  "text-secondary": "slate-500",
  "text-secondary-inverse": "neutral-300",
  "text-secondary-on-color": "alpha-white-700",
  "text-tertiary": "slate-400",
  "text-tertiary-inverse": "neutral-500",
  "text-tertiary-on-color": "alpha-white-500",
  "text-placeholder": "slate-500",
  "text-placeholder-inverse": "neutral-400",
  "text-placeholder-subtle": "slate-400",

  // ─── Text — Interactive ───────────────────────────────────────────────────
  "text-hover": "brand-500",
  "text-inverse-hover": "base-white",

  // ─── Text — Disabled ──────────────────────────────────────────────────────
  "text-disabled": "slate-400",
  "text-disabled-alpha": "alpha-black-400",
  "text-disabled-inverse": "alpha-white-300",
  "text-disabled-subtle": "slate-300",

  // ─── Icon — Brand ─────────────────────────────────────────────────────────
  "icon-brand-base": "brand-500",
  "icon-brand-base-alt": "brand-alt-500",
  "icon-brand-bold": "brand-900",
  "icon-brand-subtle": "brand-200",
  "icon-brand-subtler": "brand-100",

  // ─── Icon — Feedback ──────────────────────────────────────────────────────
  "icon-danger-base": "red-600",
  "icon-danger-bold": "red-700",
  "icon-danger-subtle": "red-100",
  "icon-info-base": "bright-blue-600",
  "icon-info-bold": "bright-blue-700",
  "icon-info-subtle": "bright-blue-100",
  "icon-success-base": "green-600",
  "icon-success-bold": "green-700",
  "icon-success-subtle": "green-100",
  "icon-warning-base": "amber-600",
  "icon-warning-bold": "amber-700",
  "icon-warning-subtle": "amber-100",

  // ─── Icon — Neutral ───────────────────────────────────────────────────────
  "icon-primary": "slate-950",
  "icon-primary-inverse": "base-white",
  "icon-secondary": "slate-500",
  "icon-secondary-inverse": "neutral-400",
  "icon-secondary-on-color": "alpha-white-700",
  "icon-tertiary": "slate-400",
  "icon-tertiary-inverse": "neutral-500",
  "icon-tertiary-on-color": "alpha-white-500",

  // ─── Icon — Interactive ───────────────────────────────────────────────────
  "icon-hover": "brand-500",
  "icon-inverse-hover": "base-white",

  // ─── Icon — Disabled ──────────────────────────────────────────────────────
  "icon-disabled": "slate-400",
  "icon-disabled-alpha": "alpha-black-400",
  "icon-disabled-inverse": "alpha-white-300",
  "icon-disabled-subtle": "slate-300",
} as const;

export type SemanticAliasToken = keyof typeof semanticAliasReferences;
export type SemanticAliasReferenceToken =
  (typeof semanticAliasReferences)[SemanticAliasToken];
