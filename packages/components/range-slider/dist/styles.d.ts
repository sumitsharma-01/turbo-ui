/**
 * Container for the entire range slider component
 */
export declare const containerVariants: (props?: ({
    disabled?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Container for the labels section (left side)
 * Width is set via inline style based on longest label to prevent layout shift
 */
export declare const labelsContainerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Individual row item containing label and optional tick line
 */
export declare const rowItemVariants: (props?: ({
    active?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Active label container with brand background
 */
export declare const activeLabelVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Active label inner container with arrow pointer
 */
export declare const activeLabelContainerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Active label text
 * Uses fs-110 (11px) font size, medium weight, white color
 */
export declare const activeLabelTextVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Inactive label text
 * Uses fs-110 font size, medium weight, slate-400 color
 */
export declare const inactiveLabelTextVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Horizontal tick line for inactive labels - dashed line
 */
export declare const tickLineVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Slider track container (right side)
 */
export declare const trackContainerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Slider track background
 */
export declare const trackBackgroundVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Track marker (horizontal line on track)
 */
export declare const trackMarkerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Active range overlay on track
 */
export declare const activeRangeOverlayVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Inner track with gradient
 */
export declare const innerTrackVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Slider handle/thumb - centered on its position via inline transform
 * Uses tokens: size-200 (1.25rem/20px), rounded-full, bg-white-500, border-2, border-brand-blue-300, shadow-md/lg/xl
 */
export declare const handleVariants: (props?: ({
    dragging?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Arrow pointer for active label - pointy triangle
 */
export declare const arrowPointerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
//# sourceMappingURL=styles.d.ts.map