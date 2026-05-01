import type React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
import type { BadgeProps } from "@cspl/badge";
/** Avatar config: 48x48 rounded-full */
export interface InfoTileAvatarConfig {
    type: "avatar";
    /** Image URL for avatar */
    imageUrl?: string;
    /** Fallback name (first letter used as initial) */
    name?: string;
}
/** Media config: 64x64 rounded-lg */
export interface InfoTileMediaConfig {
    type: "media";
    /** Image source URL */
    src: string;
    /** Alt text */
    alt?: string;
}
/** Icon config: 24x24 bare icon */
export interface InfoTileIconConfig {
    type: "icon";
    /** Icon ReactNode */
    icon: React.ReactNode;
}
/** IconContainer config: 48x48 container with 24x24 icon centered */
export interface InfoTileIconContainerConfig {
    type: "icon-container";
    /** Icon ReactNode */
    icon: React.ReactNode;
    /** Optional background class for the container */
    containerClassName?: string;
}
export type InfoTileLeftSideConfig = InfoTileAvatarConfig | InfoTileMediaConfig | InfoTileIconConfig | InfoTileIconContainerConfig;
export type InfoTileInfoMessageType = "negative" | "positive" | "neutral";
export interface InfoTileRightSideMedia {
    url: string;
    alt?: string;
    isLoading?: boolean;
    icon?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
export interface InfoTileRightSideMediaConfig {
    media: InfoTileRightSideMedia;
}
export type InfoTileRightSideConfig = WidgetHeader | InfoTileRightSideMediaConfig;
export interface InfoTileProps {
    /** Optional overhead/caption text above heading */
    overheadText?: string;
    /** Main heading text */
    heading: string;
    /** Optional subtitle (truncated to 2 lines) */
    subtitle?: string;
    /** Optional badge config next to heading (uses DLS Badge component) */
    badge?: BadgeProps;
    /** Optional info/error message below subtitle */
    infoMessage?: string;
    /** Info message type for color styling */
    infoMessageType?: InfoTileInfoMessageType;
    /** Optional link button below content area (uses DLS LinkButton) */
    linkButton?: WidgetHeader;
    /** Callback when link button is clicked */
    onLinkButtonClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    /** Optional left side artwork configuration */
    leftSide?: InfoTileLeftSideConfig;
    /** Optional right side: either link button (WidgetHeader) or media (url + alt) */
    rightSide?: InfoTileRightSideConfig;
    /** Callback when right side is clicked (link button, media image, or icon button) */
    onRightSideClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLImageElement | HTMLButtonElement>) => void;
    /**
     * Trailing icon class name (font icon). Defaults to "chevron-right-outline".
     * Set to empty string to hide.
     */
    trailingIcon?: string;
    /** Custom color for the trailing icon (any valid CSS color string) */
    trailingIconColor?: string;
    /** Callback fired when the trailing icon is clicked */
    trailingIconOnClick?: (e: React.MouseEvent<HTMLElement>) => void;
    /** Show bottom divider (only in standalone mode, uses DLS Divider) */
    divider?: boolean;
    /** When true, subtitle renders in full without line-clamp truncation */
    showFullText?: boolean;
    /** Render inside a card container with border and rounded corners */
    insideCard?: boolean;
    /** Click handler for the entire tile */
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    /** Additional className */
    className?: string;
    /** Optional image loader component (e.g., Next.js Image) */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map