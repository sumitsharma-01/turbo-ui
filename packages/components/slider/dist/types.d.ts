import React from "react";
import type { IntersectionObserverEntry } from "@cspl/observer";
export interface VisibilityInfo {
    /** The index of the slider item */
    index: number;
    /** Whether the item is currently intersecting with the viewport */
    isIntersecting: boolean;
    /** The intersection ratio (0-1) indicating how much of the item is visible */
    intersectionRatio: number;
    /** The intersection observer entry for detailed information */
    entry: IntersectionObserverEntry;
}
export interface SliderControlsConfig {
    /** Whether to show navigation controls */
    showControls?: boolean;
    /** Custom icon element for left navigation. Passed as children to IconButton */
    leftIcon?: React.ReactNode;
    /** Custom icon element for right navigation. Passed as children to IconButton */
    rightIcon?: React.ReactNode;
    showGradient?: boolean;
    /** Whether to show desktop shadow on navigation controls */
    showShadow?: boolean;
}
export interface SliderProps {
    children: React.ReactNode;
    cardsPerView: number;
    gap?: string;
    edgeGap?: string;
    /** Number of items to move per arrow click */
    slideBy?: number;
    showDots?: boolean;
    /**
     * Maximum number of dots to display (default: 5)
     * When there are more slides than maxDots, dots represent groups/pages of slides
     */
    maxDots?: number;
    /**
     * Placement of navigation dots
     * - "outside": Dots are positioned below the slider (default)
     * - "inside": Dots are absolutely positioned at the bottom of the slider
     */
    dotPlacement?: "outside" | "inside";
    /** Navigation controls configuration */
    controls?: SliderControlsConfig;
    /**
     * When enabled, the slider will center a single slide and reveal equal peek widths on both sides.
     * The slide width becomes `100% - 2 * centeredSidePeek` and the container adds equal horizontal padding.
     */
    centerMode?: boolean;
    /** CSS length for the side peek on each side, e.g., '24px', '1rem'. Only used when centerMode is true. */
    centeredSidePeek?: string;
    mode?: "light" | "dark";
    shouldCenterSingleCard?: boolean;
    disableSnap?: boolean;
    /** IntersectionObserver threshold for triggering onView (0–1). Defaults to 0.5. Use 0 to fire as soon as any part is visible. */
    viewThreshold?: number;
    /** Callback fired when an item comes into view */
    onView?: (item: number) => void;
}
//# sourceMappingURL=types.d.ts.map