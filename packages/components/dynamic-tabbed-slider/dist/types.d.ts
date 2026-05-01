import type { CarCardProps } from "@cspl/car-card";
import type React from "react";
export interface DynamicTabbedSliderItem extends CarCardProps {
    id: string;
}
export interface DynamicTab {
    id: string;
    key: string;
    name: string;
    label: string;
}
export interface DynamicTabbedSliderItems {
    [key: string]: DynamicTabbedSliderItem[];
}
export interface DynamicTabbedSliderHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: {
        text: string;
    };
}
export interface DynamicTabbedSliderCTA {
    text: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
}
export interface DynamicTabbedSliderConfiguration {
    theme?: "light" | "dark" | string;
    backgroundColor?: string;
    cardsPerView?: number;
    gap?: number;
    addExtraPadding?: boolean;
}
export interface DynamicTabbedSliderProps {
    widgetHeader?: DynamicTabbedSliderHeader;
    tabs: DynamicTab[];
    items: DynamicTabbedSliderItems;
    cta?: DynamicTabbedSliderCTA;
    configuration?: DynamicTabbedSliderConfiguration;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onWishlist?: (carData: DynamicTabbedSliderItem) => void;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: DynamicTabbedSliderItem) => void;
    onPrimaryCtaClick?: () => void;
    onChipClick?: (chipIdentifier: string, tab: DynamicTab) => void;
    onView?: (item: DynamicTabbedSliderItem, index: number) => void;
    isWishlistedCar?: (appointmentId: string) => boolean;
    themeType?: "default" | "custom";
}
//# sourceMappingURL=types.d.ts.map