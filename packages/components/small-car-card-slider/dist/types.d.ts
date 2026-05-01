import type React from "react";
export interface MediaProps {
    url?: string;
    alt?: string;
}
export interface TextContentProps {
    text?: string;
    color?: string;
}
export interface PriceProps {
    current?: TextContentProps;
    original?: string;
}
export interface CornerBadgeProps {
    badgeUrl?: string;
}
export interface RightIconProps {
    icon?: string;
}
export interface SmallCarCardSliderItem {
    id: string;
    media?: MediaProps;
    title?: TextContentProps;
    subTitle?: TextContentProps;
    price?: PriceProps;
    cornerBadge?: CornerBadgeProps;
    rightIcon?: RightIconProps;
    isDisabled?: boolean;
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
export interface CarCardSliderConfiguration {
    theme?: "light" | "dark" | string;
    gap?: number;
}
export interface SmallCarCardSliderProps {
    widgetHeader?: CarCardSliderHeader;
    items: SmallCarCardSliderItem[];
    configuration?: CarCardSliderConfiguration;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: SmallCarCardSliderItem) => void;
    onDeleteClick?: (item: SmallCarCardSliderItem) => void;
    onView?: (item: SmallCarCardSliderItem, index: number) => void;
    isLoading?: boolean;
}
export type CarCardSliderProps = SmallCarCardSliderProps;
//# sourceMappingURL=types.d.ts.map