import type { WidgetHeader } from "@/utils/widget-header";
import type { BlogCardProps, BadgeConfig } from "@cspl/blog-card";

// Re-export BadgeConfig for convenience
export type { BadgeConfig };

// Configuration interface
export interface Configuration {
  backgroundColor: string;
  addExtraPadding: boolean;
  theme: "light" | "dark";
  size?: "small" | "large"; // Blog card size
  cardsPerView?: number; // Number of cards visible at once (default: 1.2)
}

// GA tracking interface
export interface ViewGA {
  eventAction: string;
  eventCategory: string;
  eventLabel: string;
}

// Blog card item type (same as BlogCardProps, using index as key)
export type BlogCardItem = BlogCardProps;

// Main component props interface
export interface BlogCardSliderProps {
  widgetHeader?: WidgetHeader;
  configuration: Configuration;
  items: BlogCardItem[];
  viewGa?: ViewGA;
  // Badge configuration - applied to all cards in the slider
  badge?: BadgeConfig;
  onItemClick?: (
    e: React.MouseEvent,
    item: BlogCardItem,
    index: number,
  ) => void;
  onView?: (item: BlogCardItem, index: number) => void;
  /** Optional custom image loader for blog card thumbnails */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

// Re-export types for convenience
export type { BlogCardItem as BlogCardSliderItem, WidgetHeader };
