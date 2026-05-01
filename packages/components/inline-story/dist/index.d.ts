import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
import type { ButtonCTA } from "@cspl/button";
import React from "react";
import InlineStoryDesktop, { type StoryItem, type InlineStoryDesktopProps } from "./InlineStoryDesktop";
export interface InlineStoryProps {
    widgetHeader: WidgetHeader;
    items: {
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
        /** Optional video URLs for story mode - can be a single video or array for multiple stories */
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
    }[];
    className?: string;
    configuration?: {
        aspectRatioValue?: string;
        aspectRatio?: number;
        gap?: number;
        addExtraPadding?: boolean;
        widthRatio?: number;
        cardsPerView?: number;
        theme?: Mode;
    };
    cta?: ButtonCTA;
    playing?: boolean;
    actions?: {
        onPrev?: (e: React.SyntheticEvent, item: any, index: number) => void;
        onNext?: (e: React.SyntheticEvent, item: any, index: number) => void;
        onItemClick?: (item: InlineStoryProps["items"][number], index: number) => void;
        onIndexChange?: (index: number) => void;
    };
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const InlineStory: React.FC<InlineStoryProps>;
export default InlineStory;
export { InlineStoryDesktop };
export type { StoryItem, InlineStoryDesktopProps };
//# sourceMappingURL=index.d.ts.map