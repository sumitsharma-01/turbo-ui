import { type TabData } from "@cspl/app-bar";
import TitleHeader from "@cspl/title-header";
import React from "react";
export type { TabData };
/** Extract TitleHeader's props from its component type */
type TitleHeaderProps = React.ComponentProps<typeof TitleHeader>;
export interface CarData {
    /** Unique identifier for the car */
    id: string;
    /** Vehicle registration number */
    regNumber: string;
    /** Car display name (e.g. "2022 Kia Sonet") */
    carName: string;
    /** Car thumbnail for the car tab pill */
    carImage?: React.ReactNode;
    /** Badge count shown on unselected car tabs */
    badgeCount?: number;
}
export interface BackgroundMedia {
    /** Image URL */
    url: string;
    /** Alt text */
    alt?: string;
    /** Fallback image URL */
    fallbackUrl?: string;
}
export interface GarageHeaderProps {
    /**
     * Passed through to TitleHeader (tabs/activeTabIndex/onTabClick/bgColor/variant/theme are internal).
     * When `cta` is set, `cta.size` defaults to `"sm"` unless you pass another size.
     */
    titleHeaderProps: Omit<TitleHeaderProps, "tabs" | "activeTabIndex" | "onTabClick" | "bgColor" | "variant" | "theme">;
    /** Array of car data for the car tab row */
    cars: CarData[];
    /** Index of the currently active car */
    activeCarIndex?: number;
    /** Callback when user switches car */
    onCarChange?: (index: number) => void;
    /** Tab data for the selection tabs (MobileTabs) */
    tabs: TabData[];
    /** Index of the currently active selection tab */
    activeTabIndex?: number;
    /** Callback when user changes selection tab */
    onTabChange?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, tab: TabData, index: number) => void;
    /** Slot for the large car image in expanded state */
    carImageSlot?: React.ReactNode;
    /** Icon class for the icon shown next to reg number in car info line (e.g. "chakra") */
    carInfoIcon?: string;
    /** Background image from CMS (replaces solid background color) */
    backgroundMedia?: BackgroundMedia;
    /** Configuration options */
    config?: {
        /** Disable all entrance animations */
        disableAnimation?: boolean;
        /** Scroll past this distance (px) to **collapse** the full header (default: 150). */
        scrollThreshold?: number;
        /**
         * When collapsed, **expand** again when scrollY is at or below
         * `scrollThreshold - scrollExpandHysteresis` (default: 48). Reduces boundary flicker.
         */
        scrollExpandHysteresis?: number;
    };
    /** Custom image loader component */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const GarageHeader: React.FC<GarageHeaderProps>;
export default GarageHeader;
//# sourceMappingURL=index.d.ts.map