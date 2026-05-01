export interface MediaSliderProps {
    configuration?: {
        aspectRatioValue?: string;
    };
    items: MediaSliderItem[];
    onView?: (item: MediaSliderItem, index: number) => void;
    /** Callback when user watches video at different percentages (0%, 20%, 40%, 60%, 80%, 100%)*/
    onWatch?: (item: MediaSliderItem, lengthWatched: number) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
export interface MediaSliderItem {
    id: string;
    media: {
        url: string;
        type: "image" | "video";
        alt: string;
        fallbackUrl?: string;
        id: string;
        lazy?: boolean;
        videoUrl?: string;
    };
}
//# sourceMappingURL=types.d.ts.map