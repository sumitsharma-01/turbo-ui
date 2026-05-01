import type { WidgetHeader } from "@/utils/widget-header";
import type { BadgeVariant, BadgeAppearance } from "@cspl/badge";
/**
 * Pre-title bar configuration (top bar with icon, text, and optional link)
 */
export interface StepCardPreTitle {
    /** Icon name for leading icon */
    icon?: string;
    /** Pre-title text (max 26 characters, 1 line) */
    text: string;
    /** Background color for the pre-title bar */
    backgroundColor?: string;
    /** Text color for the pre-title text */
    textColor?: string;
    /** Link button configuration */
    linkButton?: WidgetHeader;
}
/**
 * Badge configuration (inline with title)
 */
export interface StepCardBadge {
    /** Badge text */
    text: string;
    /** Badge variant - uses Badge component variants */
    variant?: BadgeVariant;
    /** Badge appearance */
    appearance?: BadgeAppearance;
    /** Leading icon: icon name string (e.g. "thunder-zap-flash-filled") or React element */
    leadingIcon?: string | React.ReactNode;
    /** Trailing icon: icon name string or React element */
    trailingIcon?: string | React.ReactNode;
}
/**
 * Banner configuration with different sizes
 */
export type StepCardBannerSize = "small" | "medium" | "large";
export interface StepCardBanner {
    /** Size of the banner */
    size?: StepCardBannerSize;
    /** Custom content for the banner slot */
    content?: React.ReactNode;
}
/**
 * Media configuration for image
 */
export interface Media {
    /** Alt text for accessibility */
    alt: string;
    /** Fallback URL if primary URL fails */
    fallbackUrl: string;
    /** Primary media URL */
    url?: string;
}
/**
 * CTA button configuration with click handler
 */
export interface StepCardCTA {
    /** Button text content */
    text: string;
    /** Visual variant */
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    /** Button size */
    size?: "large" | "medium" | "small" | "xsmall";
    /** Button type */
    type?: "button" | "submit" | "reset";
    /** Leading icon identifier */
    leadingIcon?: string;
    /** Trailing icon identifier */
    trailingIcon?: string;
    /** Disable focus box-shadow/ring */
    disableFocusShadow?: boolean;
    /** Whether the button is disabled */
    disabled?: boolean;
    /** Whether the button is in loading state */
    isLoading?: boolean;
    /** Loading text to show when isLoading is true */
    loadingText?: string;
    /** Click handler for the CTA button */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
/**
 * Step Card Props
 */
export interface StepCardProps {
    /** Title text (mandatory, max 20 characters, 1 line) */
    title: string;
    /** Description text (optional, max 90 characters, 2 lines) */
    description?: string;
    /** Pre-title bar configuration (includes icon, text, colors, and link button) */
    preTitle?: StepCardPreTitle;
    /** Badge displayed next to title */
    badge?: StepCardBadge;
    /** Media configuration (image/video with url, alt, fallbackUrl, type) */
    media?: Media;
    /** Show right chevron icon for navigation */
    showChevron?: boolean;
    /** Chevron click handler */
    onChevronClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Show box shadow on the card (default: true) */
    showShadow?: boolean;
    /** Banner slot configuration */
    banner?: StepCardBanner;
    /** Primary CTA button with click handler */
    cta?: StepCardCTA;
    /** Custom class name */
    className?: string;
    /** Image loader component for optimized images */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map