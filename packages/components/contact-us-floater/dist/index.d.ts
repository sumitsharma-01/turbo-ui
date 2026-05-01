import React from "react";
import { type VariantProps } from "class-variance-authority";
export interface Redirection {
    action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface Media {
    /** Image URL */
    url: string;
    /** Alt text for the image */
    alt?: string;
    /** Fallback URL if primary URL fails */
    fallbackUrl?: string;
}
declare const floaterVariants: (props?: ({
    size?: "small" | "medium" | "large" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export interface ContactUsFloaterProps extends VariantProps<typeof floaterVariants> {
    /** Media configuration for the floater image */
    media: Media;
    /** Size of the floater: small (28x28), medium (44x44), large (56x56) */
    size?: "small" | "medium" | "large";
    /** Redirection configuration for deep linking */
    redirection?: Redirection;
    /** Callback function when floater is clicked */
    onClick?: (redirection?: Redirection) => void;
    /** Whether to move with scroll (same as BottomNav behavior) */
    hideOnScroll?: boolean;
    /** Height of the BottomNav in pixels (default: 61) */
    bottomNavHeight?: number;
    /** Additional CSS classes */
    className?: string;
    /** Optional custom image loader for the floater image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const ContactUsFloater: React.FC<ContactUsFloaterProps>;
export default ContactUsFloater;
//# sourceMappingURL=index.d.ts.map