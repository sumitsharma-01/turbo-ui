/* istanbul ignore file */
import type { CarCardProps } from "@cspl/car-card";
import type React from "react";

// Individual car item in the slider
export interface DynamicTabbedSliderItem extends CarCardProps {
  id: string; // Unique identifier for the car item
}

// Tab configuration - new structure
export interface DynamicTab {
  id: string; // Unique identifier for the tab
  key: string; // Key to match with items object
  name: string; // Display name
  label: string; // Display label for the tab
}

// Items structure - object with keys corresponding to tab keys
export interface DynamicTabbedSliderItems {
  [key: string]: DynamicTabbedSliderItem[]; // Key-value pairs where key matches tab.key
}

// Widget header configuration (using LineTitle props)
export interface DynamicTabbedSliderHeader {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: {
    text: string;
  };
}

// CTA configuration
export interface DynamicTabbedSliderCTA {
  text: string;
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
}

// Configuration options for the slider
export interface DynamicTabbedSliderConfiguration {
  theme?: "light" | "dark" | string;
  backgroundColor?: string;
  cardsPerView?: number;
  gap?: number;
  addExtraPadding?: boolean;
}

// Main component props
export interface DynamicTabbedSliderProps {
  // Content
  widgetHeader?: DynamicTabbedSliderHeader;
  tabs: DynamicTab[]; // Array of tab configurations
  items: DynamicTabbedSliderItems; // Object with keys matching tab keys
  cta?: DynamicTabbedSliderCTA;

  // Configuration
  configuration?: DynamicTabbedSliderConfiguration;

  // Optional image loader to override default <img />
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  // Event handlers
  onWishlist?: (carData: DynamicTabbedSliderItem) => void;
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: DynamicTabbedSliderItem,
  ) => void;
  onPrimaryCtaClick?: () => void;
  onChipClick?: (chipIdentifier: string, tab: DynamicTab) => void;
  onView?: (item: DynamicTabbedSliderItem, index: number) => void;
  isWishlistedCar?: (appointmentId: string) => boolean;
  themeType?: "default" | "custom";
}
