import type React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
import type { Mode } from "@/utils/mode";
export interface Redirection {
    url?: string;
    action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface Media {
    url?: string;
    type?: "image" | "video";
    alt?: string;
    fallbackUrl?: string;
    tag?: string;
    tagIcon?: string;
    tagBgColor?: string;
    tagTextColor?: string;
    id?: string;
}
export interface MediaConfiguration {
    aspectRatio?: number;
    theme?: Mode;
}
export interface Configuration {
    theme?: Mode;
}
export interface TextProperties {
    characterLimit?: number | string | null;
    lineLimit?: number;
    leftIcon?: string;
    rightIcon?: string;
    color?: string;
}
export interface Title {
    text: string;
    properties?: TextProperties;
}
export interface BadgeProperties {
    characterLimit?: number | string | null;
    lineLimit?: number;
    leftIcon?: string;
    rightIcon?: string;
    color?: string;
    bgColor?: string;
}
export interface Badge {
    badgeText?: string;
    properties?: BadgeProperties;
}
export interface InternalListCardPointer {
    id?: string;
    /** Text content for the pointer */
    text: string;
    /** Properties for the pointer text */
    properties?: TextProperties;
    /** Badge configuration */
    badge?: Badge;
}
export interface CTA {
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
}
export interface LinkCTA {
    text?: string;
    primaryIcon?: string;
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
}
export interface InternalListCardData {
    /** Unique identifier */
    id?: string | number;
    /** Media configuration */
    media?: Media;
    /** Media configuration for display */
    mediaConfiguration?: MediaConfiguration;
    /** General configuration */
    configuration?: Configuration;
    /** Title configuration */
    title: Title;
    /** Primary CTA button */
    cta?: CTA;
    /** List of pointers/features */
    pointers?: InternalListCardPointer[];
    /** Link CTA button */
    linkCta?: LinkCTA;
    /** Custom media slot content - React element */
    mediaSlot?: React.ReactNode;
    /** Custom Image loader component */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>;
    /** Click handler for the card */
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}
export interface InternalListCardProps extends InternalListCardData {
    /** Additional class name */
    className?: string;
    /** Show corner tag from media */
    showTag?: boolean;
}
export interface InternalListCardWidgetProps {
    /** Widget header configuration */
    widgetHeader?: WidgetHeader;
    /** List of cards to display */
    cards: InternalListCardData[];
    /** Number of columns (2 or 3) */
    columns?: 2 | 3;
    /** Show section header */
    showHeader?: boolean;
    /** Mode (light/dark) */
    mode?: Mode;
    /** Additional class name */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map