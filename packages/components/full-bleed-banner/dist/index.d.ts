import { type Mode } from "@/utils/mode";
import React from "react";
export interface Media {
    url: string;
    type: "image" | "video";
    alt: string;
    fallbackUrl: string;
    id: string;
    videoUrl?: string;
    thumbnailUrl?: string;
}
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface Configuration {
    aspectRatio: number;
    aspectRatioValue: string | number | "auto";
    theme?: Mode;
    backgroundColor?: string;
    autoplay?: boolean;
}
export interface WidgetHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    cta?: {
        text?: string;
        redirection?: Redirection;
    };
}
export interface ViewGa {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export interface BannerContract {
    key: string;
    type: "STATIC_FULL_BLEED";
    data: {
        media: Media;
        redirection: Redirection;
        configuration: Configuration;
    };
    viewGa: ViewGa;
}
export interface FullBleedBannerProps {
    media?: Media;
    redirection: Redirection;
    configuration: Configuration;
    widgetHeader?: WidgetHeader;
    isPreload?: boolean;
    /** When true, adds horizontal padding (px-120 sm:px-400 lg:px-880) to the image container */
    hasSingleBanner?: boolean;
    onItemClick?: (event: React.MouseEvent, media: Media) => void;
    onVideoClick?: (event: React.MouseEvent, media: Media, isPlaying: boolean) => void;
    onHeaderCtaClick?: () => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const FullBleedBanner: React.FC<FullBleedBannerProps>;
export default FullBleedBanner;
//# sourceMappingURL=index.d.ts.map