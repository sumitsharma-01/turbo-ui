export interface Media {
    url: string;
    caption?: string | null;
    alternativeText?: string;
    mediaType?: string | null;
}
export interface Video {
    url: string;
}
export interface Author {
    name: string;
    image?: Media;
}
export interface Category {
    id: number;
    name: string;
    slug: string;
}
export interface Redirection {
    action?: "DEEP_LINK";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export type BadgeVariant = "neutral" | "information" | "feature" | "success" | "warning" | "error" | "sky-surge" | "drive-pink";
export interface BadgeConfig {
    text: string;
    variant?: BadgeVariant;
}
export interface BlogCardProps {
    aspectRatio?: string;
    title: string;
    /** Thumbnail image; when url is missing, a default image is used for testing ImageLoader */
    thumbnail?: Media;
    summary?: string;
    authors?: Author[];
    readTime?: string | null;
    publishedAt?: string;
    video?: Video;
    redirection?: Redirection;
    size?: "small" | "large";
    badge?: BadgeConfig;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    onVideoPlay?: () => void;
    shouldPauseVideo?: boolean;
    className?: string;
    /** Optional custom image loader for the thumbnail image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
//# sourceMappingURL=types.d.ts.map