import type { CompactCarCardProps, CTAButton, DiscountTextItem } from "@cspl/compact-car-card";
import type React from "react";
import type { ButtonCTA } from "@cspl/button";
export interface CarCardSliderItem extends CompactCarCardProps {
    id: string;
}
export interface CarCardSliderTab {
    id: string;
    key: string;
    name: string;
    label: string;
    showBorder?: boolean;
}
export interface CarCardSliderItems {
    [key: string]: CarCardSliderItem[];
}
export interface CarCardSliderHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: {
        text: string;
    };
}
export interface CarCardSliderCTA {
    text: string;
    variant?: ButtonCTA["variant"];
    icon?: {
        name: string;
        color?: string;
    };
}
export interface CarCardSliderConfiguration {
    theme?: "light" | "dark" | string;
    backgroundColor?: string;
    gap?: number;
    addExtraPadding?: boolean;
}
export interface CarCardSliderProps {
    widgetHeader?: CarCardSliderHeader;
    tabs: CarCardSliderTab[];
    items: CarCardSliderItems;
    cta?: CarCardSliderCTA;
    configuration?: CarCardSliderConfiguration;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onWishlistClick?: (carData: CarCardSliderItem) => void;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: CarCardSliderItem) => void;
    onEmiClick?: (item: CarCardSliderItem) => void;
    onAssuranceClick?: (assurance: CompactCarCardProps["assurance"], item: CarCardSliderItem) => void;
    onBusinessTagClick?: (businessTag: CompactCarCardProps["businessTag"], item: CarCardSliderItem) => void;
    onDiscountDataClick?: (e: React.MouseEvent<HTMLSpanElement>, item: DiscountTextItem) => void;
    onPrimaryCtaClick?: () => void;
    onChipClick?: (chipIdentifier: string, tab: CarCardSliderTab) => void;
    onView?: (item: CarCardSliderItem, index: number) => void;
    isWishlistedCar?: (id: string) => boolean;
    isLoading?: boolean;
    showCta?: boolean;
    onCtaClick?: (item: CarCardSliderItem, cta: CTAButton, index: number) => void;
    tabsVariant?: "default" | "inverse" | "translucent";
}
//# sourceMappingURL=types.d.ts.map