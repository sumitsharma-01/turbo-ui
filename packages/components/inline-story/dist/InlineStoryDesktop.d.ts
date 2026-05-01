import React from "react";
import type { ButtonCTA } from "@cspl/button";
import { type Mode } from "@/utils/mode";
export interface StoryItem {
    id: string;
    media: {
        url?: string;
        fallbackUrl?: string;
        alt?: string;
        type?: "image" | "video";
        videoUrl?: string;
        id: string;
        lazy?: boolean;
        thumbnailUrl?: string;
    };
    videoUrls?: string | string[];
    redirection?: {
        action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
        data?: Record<string, unknown>;
        ga?: Record<string, unknown>;
    } & Record<string, unknown>;
    title?: {
        text: string;
        properties?: {
            characterLimit?: number;
            lineLimit?: number;
        };
    };
    subTitle?: {
        text: string;
        properties?: {
            characterLimit?: number;
            lineLimit?: number;
        };
    };
    description?: {
        text: string;
        properties?: {
            characterLimit?: number;
            lineLimit?: number;
        };
    };
    tag?: {
        text: string;
        properties?: {
            characterLimit?: number;
            lineLimit?: number;
        };
    };
}
export interface InlineStoryDesktopProps {
    items: StoryItem[];
    className?: string;
    cta?: ButtonCTA;
    theme?: Mode;
    cardSize?: number;
    onItemClick?: (item: StoryItem, index: number) => void;
    onPrev?: (e: React.SyntheticEvent, item: StoryItem, index: number) => void;
    onNext?: (e: React.SyntheticEvent, item: StoryItem, index: number) => void;
    onIndexChange?: (index: number) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    autoPlay?: boolean;
    showDots?: boolean;
}
declare const InlineStoryDesktop: React.FC<InlineStoryDesktopProps>;
export default InlineStoryDesktop;
//# sourceMappingURL=InlineStoryDesktop.d.ts.map