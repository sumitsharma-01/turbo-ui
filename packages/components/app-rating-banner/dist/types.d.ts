import type React from "react";
/** Media image configuration with click handler for redirection */
export interface MediaImageConfig {
    /** Image URL */
    imageUrl: string;
    /** Alt text for the image */
    alt?: string;
    /** Click handler for redirection or any custom action */
    onClick: () => void;
}
/** Banner image displayed in the hero section (e.g. phone mockup) */
export interface BannerImageConfig {
    /** Image URL */
    url: string;
    /** Alt text for accessibility */
    alt?: string;
}
/** Rating widget configuration */
export interface RatingConfig {
    /** Rating score (e.g. 4.6) */
    score: number;
    /** Total ratings text (e.g. "42K+ Ratings") */
    totalRatingsText: string;
    /** Maximum number of stars (defaults to 5) */
    maxStars?: number;
}
/** App Rating Banner component props */
export interface AppRatingBannerProps {
    /** Background image URL for the hero section — applied via CSS backgroundImage */
    heroBackgroundUrl?: string;
    /** Banner image displayed in the hero section (e.g. phone mockup) */
    bannerImage?: BannerImageConfig;
    /** Rating widget overlay on the image section */
    rating?: RatingConfig;
    /** Title text */
    title?: string;
    /** Description text below the title */
    description?: string;
    /** Footer text displayed beside the media images */
    footerText?: string;
    /** Array of clickable media images (e.g. App Store, Play Store badges) */
    mediaImages?: MediaImageConfig[];
    /** Custom image loader (e.g. Next.js Image) for media images and banner image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
//# sourceMappingURL=types.d.ts.map