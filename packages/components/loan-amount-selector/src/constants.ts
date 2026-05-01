/**
 * Constants for LoanAmountSelector component
 */

/**
 * Gradient for the gauge ring
 */
export const GAUGE_GRADIENT =
  "radial-gradient(50% 50%, rgba(255, 255, 255, 0) 83.56%, rgba(255, 255, 255, 0.1) 100%), radial-gradient(49.74% 51.65% at 51.65% 50.17%, rgb(98 68 253) 0%, rgb(87 47 241) 60.73%, rgb(90, 49, 244) 76%, rgb(89 60 239) 82.78%, rgb(92 55 247) 90.05%, rgb(87 48 242) 98.08%)";

/**
 * Size presets for the gauge
 * Mobile-first responsive sizing
 * On mobile: smaller gauges for better fit
 * On desktop: full-size gauges
 */
export const SIZE_PRESETS = {
  small: { mobile: 140, desktop: 150 },
  medium: { mobile: 180, desktop: 200 },
  large: { mobile: 280, desktop: 400 },
} as const;

/**
 * Dimension ratios (maintain proportions)
 */
export const RING_THICKNESS_RATIO = 0.125; // ringThickness = size * 0.125 (25/200)
export const HANDLE_RADIUS_RATIO = 0.05;

/**
 * Tailwind breakpoint for mobile/desktop detection
 */
export const MOBILE_BREAKPOINT = 768; // 768px is Tailwind's 'md' breakpoint

/**
 * Default number of nodes on the gauge ring
 */
export const DEFAULT_NODE_COUNT = 20;

/**
 * Default currency symbol
 */
export const DEFAULT_CURRENCY_SYMBOL = "₹";
