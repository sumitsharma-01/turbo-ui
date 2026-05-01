/**
 * Main card container styles
 * - White background, rounded corners, subtle shadow
 * - Border: tertiary focus color
 */
export declare const stepCardContainerClass: (props?: ({
    showShadow?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Inner container with overflow hidden for rounded corners
 */
export declare const stepCardInnerClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Pre-title bar styles (top bar)
 * - Brand subtle background by default
 * - Centered content with gap
 */
export declare const stepCardPreTitleClass: (props?: ({
    hasBackground?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Pre-title icon styles
 */
export declare const stepCardPreTitleIconClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Pre-title text styles
 * - Caption size (9px), medium weight
 */
export declare const stepCardPreTitleTextClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Content area (image, body, banner, CTA)
 * - Gap between image and body: 0.75rem (12px)
 * - CTA has its own margin-top for 1rem spacing
 */
export declare const stepCardContentClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * CTA button container
 * - Additional margin to make total gap 1rem from body/banner
 */
export declare const stepCardCtaClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Top row with image and chevron
 */
export declare const stepCardTopRowClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Image slot styles
 * - Fixed size: 42px (using tokens w-420 h-420)
 * - Border radius: 8px (rounded-80)
 * - Gap: 10px (gap-100)
 * - Overflow hidden for image containment
 */
export declare const stepCardImageSlotClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Image slot placeholder styles (when no image provided)
 * - Dashed border with pink accent color
 * - Pink background
 */
export declare const stepCardImagePlaceholderClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Image slot placeholder text
 * - Pink text color
 * - Small caption size
 */
export declare const stepCardImagePlaceholderTextClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Image styles for actual image
 */
export declare const stepCardImageClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Body section with title, badge, and description
 */
export declare const stepCardBodyClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Title row with badge
 */
export declare const stepCardTitleRowClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Title text styles
 * - Heading 5 (15px), semibold
 */
export declare const stepCardTitleClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Description text styles
 * - Body 1 (13px), regular
 * - Max 2 lines
 */
export declare const stepCardDescriptionClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Banner slot container
 */
export declare const stepCardBannerClass: (props?: ({
    size?: "small" | "large" | "medium" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Chevron container styles
 * - Right-aligned, vertically centered
 */
export declare const stepCardChevronClass: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
//# sourceMappingURL=styles.d.ts.map