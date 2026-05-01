import type { WidgetHeader } from "@/utils/widget-header";
import type { BlogCardProps, BadgeConfig } from "@cspl/blog-card";
export type { BadgeConfig };
export interface Configuration {
    backgroundColor: string;
    addExtraPadding: boolean;
    theme: "light" | "dark";
    size?: "small" | "large";
    cardsPerView?: number;
}
export interface ViewGA {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export type BlogCardItem = BlogCardProps;
export interface BlogCardSliderProps {
    widgetHeader?: WidgetHeader;
    configuration: Configuration;
    items: BlogCardItem[];
    viewGa?: ViewGA;
    badge?: BadgeConfig;
    onItemClick?: (e: React.MouseEvent, item: BlogCardItem, index: number) => void;
    onView?: (item: BlogCardItem, index: number) => void;
    /** Optional custom image loader for blog card thumbnails */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
export type { BlogCardItem as BlogCardSliderItem, WidgetHeader };
//# sourceMappingURL=types.d.ts.map