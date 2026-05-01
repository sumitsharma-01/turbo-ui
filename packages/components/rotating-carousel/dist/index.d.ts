import { type Mode } from "@/utils/mode";
import React from "react";
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface CTA {
    text: string;
    size?: "large" | "medium" | "small" | "xsmall";
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    redirection: Redirection;
}
export interface Media {
    url: string;
    type: "image" | "video";
    alt: string;
    fallbackUrl: string;
    id: string;
}
export interface MediaItem {
    id: string;
    media: Media;
    redirection: Redirection;
}
export interface WidgetHeader {
    title: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface RotatingCarouselConfiguration {
    aspectRatioValue: string | number | "auto";
    aspectRatio: string | number | "auto";
    theme: Mode;
    backgroundColor: string;
    autoPlay: boolean;
    autoPlayInterval: number;
    addExtraPadding: boolean;
    showDots?: boolean;
    showArrows?: boolean;
    showEdgeGradients?: boolean;
    disableScaling?: boolean;
}
export interface RotatingCarouselProps {
    mediaList: MediaItem[];
    configuration: RotatingCarouselConfiguration;
    cta?: CTA;
    widgetHeader?: WidgetHeader;
    slideWidth?: string;
    onView?: (media: MediaItem, index: number) => void;
    onItemClick?: (e: React.MouseEvent, media: MediaItem, index: number) => void;
    onPrev?: (media: MediaItem, index: number) => void;
    onNext?: (media: MediaItem, index: number) => void;
    onPrimaryCTAClick?: () => void;
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const RotatingCarousel: React.FC<RotatingCarouselProps>;
export default RotatingCarousel;
//# sourceMappingURL=index.d.ts.map