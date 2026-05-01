/* istanbul ignore file */
import type {
  CompactCarCardProps,
  CTAButton,
  DiscountTextItem,
} from "@cspl/compact-car-card";
import type React from "react";
import type { ButtonCTA } from "@cspl/button";

// Individual car item in the slider
export interface CarCardSliderItem extends CompactCarCardProps {
  id: string; // Unique identifier for the car item
}

// Tab configuration - new structure
export interface CarCardSliderTab {
  id: string; // Unique identifier for the tab
  key: string; // Key to match with items object
  name: string; // Display name
  label: string; // Display label for the tab
  showBorder?: boolean;
}

// Items structure - object with keys corresponding to tab keys
export interface CarCardSliderItems {
  [key: string]: CarCardSliderItem[]; // Key-value pairs where key matches tab.key
}

// Widget header configuration (using LineTitle props)
export interface CarCardSliderHeader {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: {
    text: string;
  };
}

// CTA configuration
export interface CarCardSliderCTA {
  text: string;
  variant?: ButtonCTA["variant"];
  icon?: {
    name: string;
    color?: string;
  };
}

// Configuration options for the slider
export interface CarCardSliderConfiguration {
  theme?: "light" | "dark" | string;
  backgroundColor?: string;
  gap?: number;
  addExtraPadding?: boolean;
}

// Main component props
export interface CarCardSliderProps {
  // Content
  widgetHeader?: CarCardSliderHeader;
  tabs: CarCardSliderTab[]; // Array of tab configurations
  items: CarCardSliderItems; // Object with keys matching tab keys
  cta?: CarCardSliderCTA;

  // Configuration
  configuration?: CarCardSliderConfiguration;

  // Optional image loader to override default <img />
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  // Event handlers
  onWishlistClick?: (carData: CarCardSliderItem) => void;
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: CarCardSliderItem,
  ) => void;
  onEmiClick?: (item: CarCardSliderItem) => void;
  onAssuranceClick?: (
    assurance: CompactCarCardProps["assurance"],
    item: CarCardSliderItem,
  ) => void;
  onBusinessTagClick?: (
    businessTag: CompactCarCardProps["businessTag"],
    item: CarCardSliderItem,
  ) => void;
  onDiscountDataClick?: (
    e: React.MouseEvent<HTMLSpanElement>,
    item: DiscountTextItem,
  ) => void;
  onPrimaryCtaClick?: () => void;
  onChipClick?: (chipIdentifier: string, tab: CarCardSliderTab) => void;
  onView?: (item: CarCardSliderItem, index: number) => void;
  isWishlistedCar?: (id: string) => boolean;
  isLoading?: boolean;
  showCta?: boolean;
  onCtaClick?: (item: CarCardSliderItem, cta: CTAButton, index: number) => void;
  tabsVariant?: "default" | "inverse" | "translucent";
}
