import { type LocationNudgeProps } from "@cspl/location-nudge";
import React from "react";
export interface MediaData {
    id: string;
    alt: string;
    url: string;
    type?: "image" | string;
    redirection?: Record<string, unknown>;
    lazy?: boolean;
}
export interface IconData {
    id: string;
    alt: string;
    url: string;
    lazy?: boolean;
    type?: "image" | string;
}
export interface HeaderData {
    location?: {
        selectedCity?: string;
        area?: string;
    };
    theme?: "light" | "dark";
    icon?: string;
}
export type { LocationNudgeProps };
export interface TopHeaderSpaceProps {
    placeholder?: {
        fixed: string;
        animated: string[];
    };
    header: HeaderData;
    actions: {
        onLocationClick: () => void;
        onMenuClick: () => void;
        onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
        onView: (media: MediaData, index: number) => void;
        onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: MediaData) => void;
        onIconClick?: () => void;
        onBackClick?: () => void;
        onWishlistClick?: () => void;
    };
    animationConfig?: {
        typingSpeed?: number;
        pauseDuration?: number;
        clearingSpeed?: number;
        transitionDuration?: number;
    };
    configuration: {
        theme?: "dark" | "light" | "sticky";
        backgroundColor?: string;
        aspectRatioValue?: string;
    };
    media?: MediaData[];
    icon?: IconData;
    /** Show location nudge below the header section */
    showLocationNudge?: boolean;
    /** Props passed through to the location-nudge component */
    locationNudgeProps?: LocationNudgeProps;
    /** When true, the media carousel loops infinitely. Defaults to false. */
    loop?: boolean;
    /** When true, the media carousel auto-advances every 4 seconds in a loop. */
    autoScroll?: boolean;
    /** Custom image loader component (e.g., Next.js Image) */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const TopHeaderSpace: React.MemoExoticComponent<({ placeholder, header, actions, animationConfig, configuration, media: sliderImages, icon, showLocationNudge, locationNudgeProps, loop, autoScroll, ImageLoader, }: TopHeaderSpaceProps) => import("react/jsx-runtime").JSX.Element>;
export default TopHeaderSpace;
//# sourceMappingURL=index.d.ts.map