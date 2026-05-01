import type { MediaConfig } from "@/utils/content-types";
export type VideoBannerMedia = MediaConfig;
export interface VideoBannerConfiguration {
    /** Aspect ratio value (e.g., "16/9", "4/3") */
    aspectRatioValue?: string;
    /** Delay in ms before hiding controls (default: 2000) */
    controlsHideDelay?: number;
    /** Minimum buffer time in ms before playing (default: 2000) */
    minBufferTime?: number;
}
export interface VideoBannerProps {
    /** Media object containing video/image information */
    media: VideoBannerMedia;
    /** Configuration options */
    configuration?: VideoBannerConfiguration;
    /** Whether to autoplay the video (default: false) */
    autoPlay?: boolean;
    /** Whether the video is muted (default: true) */
    muted?: boolean;
    /** Whether the video should loop (default: false) */
    loop?: boolean;
    /** Additional CSS classes */
    className?: string;
    /** Callback when play button is clicked */
    onPlay?: () => void;
    /** Callback when video is paused */
    onPause?: () => void;
    /** Callback when video is muted */
    onMute?: () => void;
    /** Callback when video is unmuted */
    onUnmute?: () => void;
}
//# sourceMappingURL=types.d.ts.map