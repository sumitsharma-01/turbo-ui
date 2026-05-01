import React from "react";
import { type Mode } from "@/utils/mode";
export interface Media {
    url: string;
    type?: string;
    alt?: string;
    fallbackUrl?: string;
}
export interface TitleProperties {
    characterLimit?: number | null;
    lineLimit?: number;
}
export interface Title {
    text: string;
    description?: string;
    properties?: TitleProperties;
}
export interface Configuration {
    theme?: Mode;
    backgroundColor?: string;
    backgroundImage?: Media;
}
export interface Redirection {
    action?: string;
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface DownloadLink {
    media: Media;
    redirection?: Redirection;
}
export interface SeoBannerActions {
    /** Callback when a download link is clicked */
    onDownloadLinkClick?: (link: DownloadLink, index: number) => void;
}
export interface SeoBannerProps {
    media: Media;
    configuration?: Configuration;
    title: Title;
    downloadLinks?: DownloadLink[];
    actions?: SeoBannerActions;
    className?: string;
    typography?: string;
    /** Optional custom image loader for banner, download link, and background images (e.g. Next/Image with fill/width/height) */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const SeoBanner: React.FC<SeoBannerProps>;
export default SeoBanner;
//# sourceMappingURL=index.d.ts.map