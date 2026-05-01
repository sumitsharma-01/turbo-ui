import React from "react";
import type { MediaConfig } from "@/utils/content-types";
export interface ItemConfig {
    /** Text content of the item */
    text: string;
    /** Optional custom text color */
    color?: string;
}
export type FilterCardSize = "small" | "medium" | "large";
export type FilterCardVariant = "checkbox" | "radio";
export interface FilterCardConfig {
    /** Size of the card - affects height and line clamping */
    size?: FilterCardSize;
    /** Variant type - checkbox or radio */
    variant?: FilterCardVariant;
}
export interface CaptionConfig {
    /** Text content of the caption */
    text: string;
    /** Text color */
    color?: string;
}
export interface FilterCardProps {
    /** Main title/label text */
    title: string;
    /** Caption array to display inline with bullet separator (e.g., [{ text: "138 Cars", color: "#000" }, { text: "3.5km away", color: "#000" }]) */
    caption?: CaptionConfig[];
    /** Single line description text - takes precedence over items for small/medium sizes */
    description?: string;
    /** Array of bullet point items (can be strings or objects with text and color) */
    items?: (string | ItemConfig)[];
    /** Configuration object for size and variant */
    config?: FilterCardConfig;
    /** Media configuration for the right side (supports image and video types) */
    media?: MediaConfig;
    /** URL to redirect when media is clicked */
    mediaRedirection?: string;
    /** Badge configuration - renders on the right side of the checkbox */
    badge?: MediaConfig;
    /** Custom image loader component (e.g., Next.js Image) - used for badge and media */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    /** Whether the card is selected */
    selected?: boolean;
    /** Whether the card is disabled */
    disabled?: boolean;
    /** Click handler for card */
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    /** Click handler for media section */
    onMediaClick?: (event: React.MouseEvent<HTMLDivElement>, data: {
        media?: MediaConfig;
        mediaRedirection?: string;
    }) => void;
    /** Change handler for selection */
    onChange?: (selected: boolean, event: React.MouseEvent<HTMLDivElement>) => void;
    /** Unique identifier */
    id?: string;
    /** Radio button name for grouping */
    name?: string;
    /** Additional CSS classes */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map