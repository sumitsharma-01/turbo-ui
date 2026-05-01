import React, { type ComponentProps } from "react";
import ReactPlayer from "react-player";
type ReactPlayerProps = ComponentProps<typeof ReactPlayer>;
import { type SliderGridCTA, type SliderGridItem } from "@cspl/slider-grid";
import { type ButtonCTA } from "@cspl/button";
/**
 * Props for the VideoPlayer component
 */
export interface VideoPlayerProps {
    /** Video source URL(s). Can be a single string or array of strings for story mode */
    src: string | string[];
    /** Optional title displayed in the top bar or bottom overlay */
    title?: string;
    /** Optional description displayed below the title */
    description?: string;
    /** Display variant - "fullscreen" shows full controls, "inline" shows minimal overlay (defaults to "fullscreen") */
    variant?: "inline" | "fullscreen";
    /** Player type - "video" for standard video with controls, "story" for story-like experience (defaults to "video") */
    type?: "video" | "story";
    /** Size variant (currently not implemented in styling) */
    size?: "sm" | "md" | "lg";
    /** Additional CSS classes to apply to the container */
    className?: string;
    /** ReactPlayer configuration props that override default behavior */
    videoPlayerProps?: ReactPlayerProps;
    /** Callback function when close button is clicked */
    onClose?: () => void;
    /** Callback function when share button is clicked */
    onShare?: () => void;
    /** Array of slider grid items to display below the video */
    sliderGridItems?: SliderGridItem[][];
    /** Call-to-action button configuration */
    cta?: SliderGridCTA | ButtonCTA;
    /** Initial story index to start with (defaults to 0) */
    initialStoryIndex?: number;
    /** Optional list of metadata items used to render title/description per story */
    items?: Array<{
        title?: {
            text?: string;
        };
        description?: {
            text?: string;
        };
        media?: {
            url?: string;
            fallbackUrl?: string;
            alt?: string;
            type?: string;
            videoUrl?: string;
            id: string;
            lazy?: boolean;
            thumbnailUrl?: string;
        };
    }>;
    /** Optional custom image loader component, like Next.js Image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onPrev?: (e: React.SyntheticEvent, item: any, index: number) => void;
    onNext?: (e: React.SyntheticEvent, item: any, index: number) => void;
    /** Callback when user watches video at different percentages (0%, 20%, 40%, 60%, 80%, 100%) */
    onWatch?: (item: any, lengthWatched: number) => void;
}
declare const VideoPlayer: React.NamedExoticComponent<VideoPlayerProps>;
export default VideoPlayer;
//# sourceMappingURL=index.d.ts.map