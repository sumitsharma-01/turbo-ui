import type React from "react";
export type TextField = {
    text?: string;
};
export type Media = {
    url?: string;
    type?: string;
    alt?: string;
    fallbackUrl?: string;
    id?: string | number;
    lazy?: boolean;
    videoUrl?: string;
    thumbnailUrl?: string;
};
export interface ChipImage {
    url: string;
    alt: string;
}
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface StaticTab {
    id: string;
    key: string;
    name: string;
    label: string;
    leadingIcon?: string;
    trailingIcon?: string;
    leadingImage?: ChipImage;
    trailingImage?: ChipImage;
}
export type StaticTabbedSliderItem = {
    id?: string | number;
    media?: Media | null;
    title?: TextField | null;
    subTitle?: TextField | null;
    description?: TextField | null;
    tag?: TextField | null;
    redirection?: Redirection;
    videoUrl?: string;
    thumbnailUrl?: string;
};
export interface StaticTabbedSliderItems {
    [key: string]: (StaticTabbedSliderItem | undefined)[][];
}
export interface StaticTabbedSliderHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: {
        text: string;
    };
}
export interface StaticTabbedSliderCTA {
    text?: string;
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
}
export interface StaticTabbedSliderConfiguration {
    theme?: "light" | "dark" | string;
    backgroundColor?: string;
    cardsPerView?: number;
    gap?: number;
    addExtraPadding?: boolean;
    aspectRatioValue?: string;
    aspectRatio?: number;
    itemTheme?: "light" | "dark" | string;
    textPlacement?: "inside" | "outside";
}
export interface StaticTabbedSliderProps {
    widgetHeader?: StaticTabbedSliderHeader;
    tabs: StaticTab[];
    items: StaticTabbedSliderItems;
    cta?: StaticTabbedSliderCTA;
    configuration?: StaticTabbedSliderConfiguration;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: StaticTabbedSliderItem, rowIndex: number, itemIndex: number) => void;
    onPrimaryCtaClick?: () => void;
    onChipClick?: (chipIdentifier: string, tab: StaticTab) => void;
    onView?: (items: (StaticTabbedSliderItem | undefined)[], index: number) => void;
    themeType?: "default" | "custom";
    showSideNavigation?: boolean;
}
//# sourceMappingURL=types.d.ts.map