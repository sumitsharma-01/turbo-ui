import type { IconButtonProps } from "@cspl/icon-button";
import type { Mode } from "@/utils/mode";
import type { LinkButtonType } from "@cspl/link-button";
import type { TabData as AppBarTabData } from "@cspl/app-bar";
export interface MediaProps {
    /**
     * URL of the image
     */
    url: string;
    /**
     * Alternative text for the image
     */
    alt: string;
    /**
     * Whether to lazy load the image
     */
    lazy?: boolean;
}
export interface WidgetHeader {
    /**
     * The title text to display
     */
    title?: string;
    /**
     * The subtitle text to display
     */
    subTitle?: string;
    /**
     * Additional description text
     */
    description?: string;
    /**
     * Optional tag text
     */
    tag?: string;
}
export type TabData = AppBarTabData;
/**
 * Configuration for right-side icon buttons in TitleHeader.
 * Extends relevant props from IconButtonProps.
 *
 * @example
 * ```tsx
 * // Simple icon without border
 * { icon: "share-1", ariaLabel: "Share" }
 *
 * // Icon with border
 * { icon: "support-filled", ariaLabel: "Support", showBorder: true, theme: "secondary-outline" }
 *
 * // Brand-colored icon with border
 * { icon: "support-filled", ariaLabel: "Support", showBorder: true, theme: "brand-secondary" }
 *
 * // Icon with brand background
 * { icon: "user-filled", ariaLabel: "Profile", showBorder: true, theme: "gray-secondary" }
 *
 * // Custom icon with children
 * { ariaLabel: "Custom", children: <CustomIcon /> }
 * ```
 */
export interface RightIconConfig extends Partial<Pick<IconButtonProps, "icon" | "children" | "iconSize" | "ariaLabel" | "showBorder" | "theme" | "onClick">> {
    /**
     * Unique identifier for the icon button (used as React key)
     */
    id?: string;
}
/**
 * Configuration for left-side icon button in TitleHeader.
 * Supports backward compatibility with string icon names via `leftIcon?: string`.
 */
export interface LeftIconConfig extends Partial<Pick<IconButtonProps, "ariaLabel" | "showBorder" | "iconSize">> {
    /**
     * Icon name from IcoMoon font.
     */
    icon: string;
    /**
     * IconButton theme variant override for the left icon.
     * Falls back to TitleHeader theme when omitted.
     */
    variant?: IconButtonProps["theme"];
}
export interface CtaConfig {
    /**
     * CTA text to display
     */
    text: string;
    /**
     * Optional URL for the link
     */
    url?: string;
    /**
     * Optional target for the link
     */
    target?: string;
    /**
     * Optional leading icon
     */
    leadingIcon?: string;
    /**
     * Optional trailing icon
     */
    trailingIcon?: string;
    /**
     * Click handler for the CTA
     */
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    /**
     * Size of the link button
     */
    size?: "xs" | "sm" | "md" | "lg";
    /**
     * Tone/color of the link button
     */
    tone?: "brand" | "neutral" | "inverse" | "error" | "grey";
    /**
     * Whether the link button is disabled
     */
    disabled?: boolean;
    /**
     * Whether to underline the text
     */
    underline?: boolean;
    /**
     * {@link LinkButton} layout: `pill` = outlined capsule (border follows tone / text color).
     */
    type?: LinkButtonType;
}
export interface TitleHeaderProps {
    /**
     * Color theme for the header (title, subtitle, tabs).
     * - light (default): dark text on light background
     * - dark: white text on dark background (e.g. garage header)
     *
     * @see {@link Mode} / {@link Modes}
     */
    theme?: Mode;
    /**
     * Alignment of the media
     */
    alignment?: "left" | "center";
    /**
     * The title text to display
     */
    title?: string;
    /**
     * Icon to display next to the title (appears on the right with 4px gap)
     */
    titleIcon?: string;
    /**
     * Callback when title icon is clicked
     */
    titleIconClick?: () => void;
    /**
     * The subtitle text to display
     */
    subTitle?: string;
    /**
     * Media displayed on the right side (e.g., car image)
     */
    media?: MediaProps;
    /**
     * Controls whether header shadow is shown.
     * Shadow is applied only when tabs are not present.
     * Defaults to true.
     */
    showHeaderShadow?: boolean;
    /**
     * Controls whether the media image container shows a border.
     * Defaults to true.
     */
    showImageBorder?: boolean;
    /**
     * Right icons to display (array of icon configurations).
     * Each icon can have its own onClick handler.
     */
    rightIcons?: RightIconConfig[];
    /**
     * CTA configuration (link button on the right side)
     */
    cta?: CtaConfig;
    /**
     * Tab items for navigation (AppBar compatible format)
     */
    tabs?: TabData[];
    /**
     * Index of the active tab
     */
    activeTabIndex?: number;
    /**
     * Left icon to display on the left side
     */
    leftIcon?: string | LeftIconConfig;
    /**
     * Callback when left icon is clicked
     */
    leftIconClick?: () => void;
    /**
     * Callback when a tab is clicked
     */
    onTabClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, tab: TabData, index: number) => void;
    /**
     * Custom image loader component
     */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    /**
     * Whether to disable animations in the AppBar tabs
     */
    disableAnimation?: boolean;
    /**
     * Variant for the AppBar tabs - "header" (default) or "rooftop"
     */
    variant?: "header" | "rooftop";
    /**
     * Background color for the header container.
     * Accepts any CSS color value (e.g. "#ffffff", "white", "var(--my-token)").
     * Defaults to "#ffffff".
     */
    bgColor?: string;
    /**
     * Size variant for tabs
     * - small: text-fs-130 (13px) - default
     * - large: text-fs-170 (17px) with font-medium (500) for inactive, font-semibold (600) for active
     */
    tabsVariant?: "small" | "large";
}
//# sourceMappingURL=types.d.ts.map