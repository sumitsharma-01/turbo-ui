/**
 * Constants for LoanAmountSelector component
 */
/**
 * Gradient for the gauge ring
 */
export declare const GAUGE_GRADIENT = "radial-gradient(50% 50%, rgba(255, 255, 255, 0) 83.56%, rgba(255, 255, 255, 0.1) 100%), radial-gradient(49.74% 51.65% at 51.65% 50.17%, rgb(98 68 253) 0%, rgb(87 47 241) 60.73%, rgb(90, 49, 244) 76%, rgb(89 60 239) 82.78%, rgb(92 55 247) 90.05%, rgb(87 48 242) 98.08%)";
/**
 * Size presets for the gauge
 * Mobile-first responsive sizing
 * On mobile: smaller gauges for better fit
 * On desktop: full-size gauges
 */
export declare const SIZE_PRESETS: {
    readonly small: {
        readonly mobile: 140;
        readonly desktop: 150;
    };
    readonly medium: {
        readonly mobile: 180;
        readonly desktop: 200;
    };
    readonly large: {
        readonly mobile: 280;
        readonly desktop: 400;
    };
};
/**
 * Dimension ratios (maintain proportions)
 */
export declare const RING_THICKNESS_RATIO = 0.125;
export declare const HANDLE_RADIUS_RATIO = 0.05;
/**
 * Tailwind breakpoint for mobile/desktop detection
 */
export declare const MOBILE_BREAKPOINT = 768;
/**
 * Default number of nodes on the gauge ring
 */
export declare const DEFAULT_NODE_COUNT = 20;
/**
 * Default currency symbol
 */
export declare const DEFAULT_CURRENCY_SYMBOL = "\u20B9";
//# sourceMappingURL=constants.d.ts.map