/* istanbul ignore file */
import type React from "react";

// Simple text field interface (following slider-grid pattern)
export type TextField = {
  text?: string;
};

// Simple media interface (following slider-grid pattern)
export type Media = {
  url?: string;
  type?: string;
  alt?: string;
  fallbackUrl?: string;
  id?: string | number;
  lazy?: boolean;
  videoUrl?: string;
  thumbnailUrl?: string;
};

// Image object for chip leading/trailing images
export interface ChipImage {
  url: string;
  alt: string;
}

// Redirection interface for action handling
export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

// Tab configuration - extended from dynamic-tabbed-slider with image support
export interface StaticTab {
  id: string; // Unique identifier for the tab
  key: string; // Key to match with items object
  name: string; // Display name
  label: string; // Display label for the tab
  leadingIcon?: string; // Icon name for leading icon
  trailingIcon?: string; // Icon name for trailing icon
  leadingImage?: ChipImage; // Image object for leading image (takes priority over icon)
  trailingImage?: ChipImage; // Image object for trailing image (takes priority over icon)
}

// Item interface (following slider-grid pattern)
export type StaticTabbedSliderItem = {
  id?: string | number;
  media?: Media | null;
  title?: TextField | null;
  subTitle?: TextField | null;
  description?: TextField | null;
  tag?: TextField | null;
  redirection?: Redirection;
  videoUrl?: string;
  thumbnailUrl?: string;
};

// Items structure - object with keys corresponding to tab keys
export interface StaticTabbedSliderItems {
  [key: string]: (StaticTabbedSliderItem | undefined)[][]; // Key-value pairs where key matches tab.key, value is 2D array like slider-grid
}

// Widget header configuration (using LineTitle props)
export interface StaticTabbedSliderHeader {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: {
    text: string;
  };
}

// CTA configuration
export interface StaticTabbedSliderCTA {
  text?: string;
  leftIcon?: string;
  rightIcon?: string;
  redirection?: Redirection;
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
}

// Configuration options for the slider (mix of both components)
export interface StaticTabbedSliderConfiguration {
  theme?: "light" | "dark" | string;
  backgroundColor?: string;
  cardsPerView?: number;
  gap?: number;
  addExtraPadding?: boolean;
  // From slider-grid
  aspectRatioValue?: string;
  aspectRatio?: number;
  itemTheme?: "light" | "dark" | string;
  textPlacement?: "inside" | "outside";
}

// Main component props
export interface StaticTabbedSliderProps {
  // Content
  widgetHeader?: StaticTabbedSliderHeader;
  tabs: StaticTab[]; // Array of tab configurations with image support
  items: StaticTabbedSliderItems; // Object with keys matching tab keys, values are 2D arrays
  cta?: StaticTabbedSliderCTA;

  // Configuration
  configuration?: StaticTabbedSliderConfiguration;

  // Optional image loader to override default <img />
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  // Event handlers
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: StaticTabbedSliderItem,
    rowIndex: number,
    itemIndex: number,
  ) => void;
  onPrimaryCtaClick?: () => void;
  onChipClick?: (chipIdentifier: string, tab: StaticTab) => void;
  onView?: (
    items: (StaticTabbedSliderItem | undefined)[],
    index: number,
  ) => void;
  themeType?: "default" | "custom";
  showSideNavigation?: boolean;
}
