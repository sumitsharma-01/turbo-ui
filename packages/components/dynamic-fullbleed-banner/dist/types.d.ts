import React from "react";
export interface MediaProps {
    /**
     * URL of the image
     */
    url: string;
    /**
     * Alternative text for the image
     */
    alt?: string;
    /**
     * Whether to lazy load the image
     */
    lazy?: boolean;
}
export interface ListCTA {
    /**
     * Text to display on the CTA button
     */
    text: string;
    /**
     * Optional redirection data for the CTA
     */
    redirection?: Record<string, unknown>;
    /**
     * Optional left icon name
     */
    leftIcon?: string;
    /**
     * Optional right icon name
     */
    rightIcon?: string;
    /**
     * Button variant
     */
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
}
export interface DynamicFullbleedBannerProps {
    /**
     * Title text to display
     */
    title?: string;
    /**
     * Subtitle text to display
     */
    subTitle?: string;
    /**
     * Optional icon class name to display before the subtitle
     */
    subTitleIcon?: string;
    /**
     * CTA button configuration
     */
    cta?: ListCTA;
    /**
     * Background media for the component
     */
    bgMedia?: MediaProps;
    /**
     * Secondary media displayed on the right side
     */
    media?: MediaProps;
    /**
     * Aspect ratio for the component container
     * @default "180/41"
     */
    aspectRatioValue?: string;
    /**
     * Callback when CTA button is clicked
     */
    onCtaClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, cta: ListCTA) => void;
    /**
     * Custom image loader component
     */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map