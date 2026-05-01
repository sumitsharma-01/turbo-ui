import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
import { type ButtonCTA } from "@cspl/button";
import React, { type ReactNode } from "react";
export interface VideoSliderItem {
    id: string;
    media: {
        url: string;
        type: string;
        alt: string;
        fallbackUrl?: string;
        id: string;
        lazy?: boolean;
        videoUrl: string;
        thumbnailUrl?: string;
    };
    redirection?: {
        action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
        data: Record<string, unknown>;
        ga: Record<string, unknown>;
    };
    title?: {
        text: string;
        properties: {
            characterLimit: number;
            lineLimit?: number;
        };
    };
    subTitle?: {
        text: string;
        properties: {
            characterLimit: number;
            lineLimit?: number;
        };
    };
    description?: {
        text: string;
        properties: {
            characterLimit: number;
            lineLimit?: number;
        };
    };
    tag?: {
        text: string;
        properties: {
            characterLimit: number;
            lineLimit?: number;
        };
    };
}
export interface VideoSliderProps {
    widgetHeader: WidgetHeader;
    items: VideoSliderItem[];
    className?: string;
    configuration?: {
        aspectRatioValue?: string;
        aspectRatio?: number;
        gap?: number;
        theme?: Mode;
        backgroundColor?: string;
        addExtraPadding?: boolean;
        widthRatio?: number;
        cardsPerView?: number;
    };
    cta?: ButtonCTA;
    thumbnailIcon?: ReactNode;
    onView?: (item: VideoSliderProps["items"][0], index: number) => void;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: VideoSliderProps["items"][0], index: number) => void;
    /** Callback when user views a video in fullscreen */
    onFullScreenView?: (item: VideoSliderProps["items"][0]) => void;
    /** Callback when user watches video at different percentages (0%, 20%, 40%, 60%, 80%, 100%) */
    onWatch?: (item: VideoSliderProps["items"][0], lengthWatched: number) => void;
    /** Optional custom image loader for video thumbnails */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onCtaClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
declare const VideoSlider: React.FC<VideoSliderProps>;
export default VideoSlider;
//# sourceMappingURL=index.d.ts.map