/**
 * Main container styles
 * Base: flex container with rounded corners, shadow, and proper spacing
 */
export declare const inlineBannerContainerVariants: (props?: ({
    state?: "warning" | "success" | "error" | "info" | "brand" | null | undefined;
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Icon container styles
 * 24x24 icon size with proper alignment
 */
export declare const inlineBannerIconVariants: (props?: ({
    state?: "warning" | "success" | "error" | "info" | "brand" | null | undefined;
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Content container styles
 * Contains title and description with proper spacing
 */
export declare const inlineBannerContentVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Title text styles
 * 17px medium font
 */
export declare const inlineBannerTitleStyles = "text-fs-170 font-medium leading-[1.18] w-full";
/**
 * Description text styles
 * 15px regular font
 */
export declare const inlineBannerDescriptionStyles = "text-fs-150 font-normal leading-[1.33] w-full";
/**
 * Pill button (text action) styles
 * Semi-transparent background with rounded full
 */
export declare const inlineBannerPillButtonVariants: (props?: ({
    state?: "warning" | "success" | "error" | "info" | "brand" | null | undefined;
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Pill button text styles
 */
export declare const inlineBannerPillButtonTextStyles = "text-fs-150 font-semibold leading-[1.2]";
/**
 * Icon button (close) container styles
 */
export declare const inlineBannerIconButtonVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Close icon styles within icon button
 */
export declare const inlineBannerCloseIconVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Inner shadow overlay styles
 * Provides subtle inner border effect
 */
export declare const inlineBannerOverlayStyles = "absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_1px_rgba(0,0,0,0.08)]";
/**
 * Banner shadow styles
 * Applied to the main container for depth
 */
export declare const inlineBannerShadowStyles = "shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]";
//# sourceMappingURL=styles.d.ts.map