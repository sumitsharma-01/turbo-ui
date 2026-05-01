import { type TabData as BaseTabData } from "@cspl/app-bar";
import { type ChipProps } from "@cspl/chip";
import { type ContextualCardProps } from "@cspl/contextual-card";
import { type LocationNudgeProps } from "@cspl/location-nudge";
import React from "react";
import type { MediaConfig } from "@/utils/content-types";
export interface TabData extends BaseTabData {
    selectedImage?: string;
    unSelectedImage?: string;
    media?: MediaConfig;
    selectedMedia?: MediaConfig;
}
export type BannerImageContent = MediaConfig;
export interface WishlistData {
    icon: string;
    redirection: {
        data: {
            url: string;
            target?: string;
            isSeo: boolean;
        };
        action: string;
    };
}
export type { ChipProps, ContextualCardProps, LocationNudgeProps };
export interface HeaderActionItem {
    leftIcon?: string;
    rightIcon?: string;
    label?: string;
    onClick?: () => void;
    ariaLabel?: string;
}
export interface HeaderData {
    location?: {
        selectedCity?: string;
        area?: string;
    };
    notification?: {
        hasNotification?: boolean;
    };
    theme?: "light" | "dark";
    actions?: {
        onLocationClick: () => void;
        onNotificationClick: () => void;
        onMenuClick: () => void;
        onView: (index: number) => void;
        handleClick: () => void;
    };
    icon?: string;
    profile?: {
        name?: string;
        showProfileIcon?: boolean;
    };
    hasMenu?: boolean;
    logo?: MediaConfig;
    /** Show/hide the location selector. Defaults to true for backward compatibility */
    showLocationSelector?: boolean;
}
export interface RooftopBannerProps {
    placeholder?: {
        fixed: string;
        animated: string[];
    };
    tabs: TabData[];
    chips?: ChipProps[];
    /** When true, renders tabs as grid tiles instead of standard tabs */
    useGridLayout?: boolean;
    /** Hide icons in chips when true */
    hideChipIcons?: boolean;
    header?: HeaderData;
    actions: {
        onLocationClick: () => void;
        onAqiClick: () => void;
        onMenuClick: () => void;
        onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
        onTabChange: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, tab: TabData, index: number) => void;
        onChipClick: (chipId: string) => void;
        onView: (index: number) => void;
        onActivityClick?: () => void;
        onWishlistClick?: () => void;
        onLogoClick?: () => void;
    };
    searchBar?: {
        theme?: "dark" | "light";
    };
    aqi?: {
        text: string;
    };
    activeTabIndex?: number;
    animationConfig?: {
        disableAppBarAnimation?: boolean;
        typingSpeed?: number;
        pauseDuration?: number;
        clearingSpeed?: number;
    };
    configuration: {
        theme?: "dark" | "light";
        backgroundColor?: string;
    };
    viewThreshold?: number;
    showProfileIconOnTopHeader?: boolean;
    activity?: {
        icon: string;
    };
    /** Flexible right-side header actions — each renders as an icon button or pill (icon + label) */
    headerActions?: HeaderActionItem[];
    /** Wishlist data for the wishlist icon */
    wishlistData?: WishlistData;
    /** Show location nudge below the header section */
    showLocationNudge?: boolean;
    /** Props passed through to the location-nudge component */
    locationNudgeProps?: LocationNudgeProps;
    /** Show bottom banner placeholder */
    showBottomBanner?: boolean;
    /** Bottom banner content - image object */
    media?: BannerImageContent;
    /** Contextual card items to display when banner content is not available */
    items?: ContextualCardProps[];
    variant?: "image" | "icon" | "";
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
    /** Per-section style objects for independent layout/sticky control */
    sectionStyles?: {
        header?: React.CSSProperties;
        gridLayout?: React.CSSProperties;
        chips?: React.CSSProperties;
        searchBar?: React.CSSProperties;
        tabs?: React.CSSProperties;
        bottomBanner?: React.CSSProperties;
    };
    /** Per-section className overrides for independent layout/sticky control */
    sectionClassNames?: {
        header?: string;
        gridLayout?: string;
        chips?: string;
        searchBar?: string;
        tabs?: string;
        bottomBanner?: string;
    };
}
declare const RooftopBanner: React.MemoExoticComponent<({ placeholder, tabs, header, actions, chips, useGridLayout, hideChipIcons, aqi, activeTabIndex, animationConfig, configuration, searchBar, viewThreshold, activity, headerActions, wishlistData, showLocationNudge, locationNudgeProps, showBottomBanner, media, items, variant, ImageLoader, sectionStyles, sectionClassNames, }: RooftopBannerProps) => import("react/jsx-runtime").JSX.Element>;
export default RooftopBanner;
//# sourceMappingURL=index.d.ts.map