import React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
import { type Mode } from "@/utils/mode";
export interface Media {
    url: string;
    alt: string;
    type?: string;
    lazy?: boolean;
    fallbackUrl?: string;
}
export interface MediaListItem {
    media: Media;
    heading: string;
    subHeading: string;
    contentPosition?: "top" | "bottom";
}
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
export interface SeoRotatingCarouselConfiguration {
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
export interface SeoRotatingCarouselProps {
    mediaList: MediaListItem[];
    configuration: SeoRotatingCarouselConfiguration;
    cta?: CTA;
    widgetHeader?: WidgetHeader;
    slideWidth?: string;
    onView?: (media: MediaListItem, index: number) => void;
    onItemClick?: (e: React.MouseEvent, media: MediaListItem, index: number) => void;
    onPrimaryCTAClick?: () => void;
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const SeoRotatingCarousel: React.FC<SeoRotatingCarouselProps>;
export default SeoRotatingCarousel;
//# sourceMappingURL=index.d.ts.map