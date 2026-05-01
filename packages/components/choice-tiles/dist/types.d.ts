import type React from "react";
export interface Media {
    url: string;
    type: "image" | "video";
    alt: string;
    fallbackUrl?: string;
    id: string;
    lazy?: boolean;
}
export interface Redirection {
    action: string;
    data: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface TextProperties {
    characterLimit?: number;
    lineLimit?: number;
    subTitleColor?: string;
    titleColor?: string;
}
export interface DescriptionProperties extends TextProperties {
    descriptionColor?: string;
}
export interface SubTitle {
    text: string;
    properties?: TextProperties;
}
export interface Title {
    text: string;
    properties?: TextProperties;
}
export interface Description {
    text: string;
    properties?: DescriptionProperties;
}
export interface CardProperties {
    lineLimit?: number;
    leftIcon?: string;
    cardTheme?: string;
}
export interface ChoiceTileItem {
    id: string;
    key: string;
    media: Media;
    redirection: Redirection;
    subTitle?: SubTitle;
    title: Title;
    description?: Description;
    cardProperties?: CardProperties;
    isSelected?: boolean;
}
export interface Configuration {
    aspectRatioValue?: string;
    aspectRatio?: number;
    gap?: number;
    theme?: "light" | "dark";
    backgroundColor?: string;
    addExtraPadding?: boolean;
    widthRatio?: number;
    cardsPerView?: number;
}
export interface ChoiceTilesProps {
    configuration: Configuration;
    items: ChoiceTileItem[][];
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    edgeGap?: string;
    onItemClick?: (item: ChoiceTileItem) => void;
    onView?: (items: ChoiceTileItem[], index: number) => void;
}
//# sourceMappingURL=types.d.ts.map