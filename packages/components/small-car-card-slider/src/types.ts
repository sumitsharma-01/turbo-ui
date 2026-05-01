/* istanbul ignore file */
import type React from "react";

// Media props for car images
export interface MediaProps {
  url?: string;
  alt?: string;
}

// Text content props
export interface TextContentProps {
  text?: string;
  color?: string;
}

// Price props
export interface PriceProps {
  current?: TextContentProps;
  original?: string;
}

// Corner badge props
export interface CornerBadgeProps {
  badgeUrl?: string;
}

// Right icon props (for delete button)
export interface RightIconProps {
  icon?: string;
}

// Individual car item in the slider
export interface SmallCarCardSliderItem {
  id: string; // Unique identifier for the car item
  media?: MediaProps;
  title?: TextContentProps;
  subTitle?: TextContentProps;
  price?: PriceProps;
  cornerBadge?: CornerBadgeProps;
  rightIcon?: RightIconProps;
  isDisabled?: boolean;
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

// Configuration options for the slider
export interface CarCardSliderConfiguration {
  theme?: "light" | "dark" | string;
  gap?: number;
}

// Main component props
export interface SmallCarCardSliderProps {
  // Content
  widgetHeader?: CarCardSliderHeader;
  items: SmallCarCardSliderItem[]; // Object with keys matching tab keys
  // Configuration
  configuration?: CarCardSliderConfiguration;
  // Optional image loader
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  // Event handlers
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: SmallCarCardSliderItem,
  ) => void;
  onDeleteClick?: (item: SmallCarCardSliderItem) => void;
  onView?: (item: SmallCarCardSliderItem, index: number) => void;
  isLoading?: boolean;
}

// Legacy export for backwards compatibility
export type CarCardSliderProps = SmallCarCardSliderProps;
