/**
 * Wrapper styles for the entire showroom listing component
 * Re-exports common widgetContainerClass as wrapperClass for backward compatibility
 */
declare const wrapperClass: (props?: ({
    theme?: "light" | "dark" | null | undefined;
    addExtraPadding?: boolean | null | undefined;
    padding?: "default" | "no" | "custom" | "xOnly" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Header title styles
 * Uses design system font sizes and theme-based colors
 */
declare const headerTitleClass: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Header subtitle styles
 * Uses design system font sizes and theme-based colors
 */
declare const headerSubTitleClass: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Header description styles
 * Uses smaller font size and theme-based muted colors
 */
declare const headerDescriptionClass: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Listing container styles for vertical card layout
 * Uses design system spacing tokens for consistent gaps
 * Constrains width for better readability and centers content
 */
declare const listingContainerClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
export { headerDescriptionClass, headerSubTitleClass, headerTitleClass, listingContainerClass, wrapperClass, };
//# sourceMappingURL=styles.d.ts.map