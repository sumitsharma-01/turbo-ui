import type React from "react";
import type { BadgeVariant, BadgeAppearance, BadgeSize } from "@cspl/badge";
/** Configuration for the CTA button appearance */
export interface ButtonConfig {
    /** Visual variant of the button */
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    /** Button size */
    size?: "large" | "medium" | "small" | "xsmall";
    /** Trailing icon identifier */
    trailingIcon?: string;
}
/** Configuration for title subtitle and icon support */
export interface TitleConfig {
    /** Optional subtitle text (e.g., "₹600") */
    subtitle?: string;
    /** Optional icon name for subtitle (from @cspl/theme icons) */
    subtitleIcon?: string;
    /** IconButton theme for clickable subtitle icon */
    subtitleIconTheme?: "light" | "dark" | "brand" | "brand-gradient" | "black" | "black-inverse" | "secondary-outline" | "secondary-outline-inverse" | "white" | "white-inverse" | "gray" | "gray-inverse" | "gray-secondary" | "gray-secondary-inverse" | "tertiary" | "tertiary-inverse" | "brand-secondary" | "brand-secondary-inverse" | "surface";
    /** IconButton size for clickable subtitle icon */
    subtitleIconSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
    /** Icon size inside the IconButton (for getIconClass) */
    subtitleIconInnerSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
}
/** Configuration for the identifier tag appearance */
export interface IdentifierTagConfig {
    /** Icon URL - when provided, shows icon + text instead of diamond + text + diamond */
    iconUrl?: string;
}
/** Configuration for individual badge */
export interface BadgeConfig {
    /** Badge text */
    text: string;
    /** Badge variant */
    variant?: BadgeVariant;
    /** Badge appearance */
    appearance?: BadgeAppearance;
    /** Badge size */
    size?: BadgeSize;
    /** Leading icon URL */
    leadingIconUrl?: string;
    /** Trailing icon URL */
    trailingIconUrl?: string;
}
/** Props for IdentifierTag component */
export interface IdentifierTagProps {
    text: string;
    iconUrl?: string;
    ImageLoader?: React.ComponentType<{
        src: string;
        alt: string;
        className?: string;
    }>;
}
/** Props for SubtitleIcon component */
export interface SubtitleIconProps {
    /** Icon name from @cspl/theme icons */
    icon: string;
    /** Click handler for the icon button */
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    /** IconButton theme */
    theme?: "light" | "dark" | "brand" | "brand-gradient" | "black" | "black-inverse" | "secondary-outline" | "secondary-outline-inverse" | "white" | "white-inverse" | "gray" | "gray-inverse" | "gray-secondary" | "gray-secondary-inverse" | "tertiary" | "tertiary-inverse" | "brand-secondary" | "brand-secondary-inverse" | "surface";
    /** IconButton size */
    size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
    /** Icon size for getIconClass */
    iconSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
}
export interface ContextualCardV2Props {
    /** Uppercase highlight text above title */
    highlightText: string;
    /** Main title - Heading 6, up to 2 lines */
    title: string;
    /** Optional title configuration for subtitle and icon support */
    titleConfig?: TitleConfig;
    /** Sub text - Body 3 */
    subText: string;
    /** Badge labels (string[]) or badge configurations (BadgeConfig[]) */
    badges: string[] | BadgeConfig[];
    /** Image URL for the thumbnail */
    imageUrl?: string;
    /** Alt text for image */
    imageAlt?: string;
    /** Identifier tag text below image (e.g. "DL2CBF2212") */
    identifierTag?: string;
    /** Optional identifier tag configuration for variant and icon */
    identifierTagConfig?: IdentifierTagConfig;
    /** Button label — omit or pass empty string to hide the CTA */
    buttonText?: string;
    /** Optional button configuration for variant, size, and trailing icon */
    buttonConfig?: ButtonConfig;
    /** Optional image loader component */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    /** Single card (full width) vs slider card (fixed 288px) */
    isSingleCard?: boolean;
    /** Click handler for the card body */
    onCardClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    /** Click handler for the CTA button */
    onCtaClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    /** Click handler for the subtitle icon */
    onSubtitleIconClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    /** Show border around the card */
    showBorder?: boolean;
    /** Additional class name */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map