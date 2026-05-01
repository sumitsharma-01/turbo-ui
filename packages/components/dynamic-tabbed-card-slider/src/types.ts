/* istanbul ignore file */
import type { CarCardV4Props, CarCardV4Size } from "@cspl/car-card-v4";
import type { ShowroomCardProps } from "@cspl/showroom-card";
import type { BlogCardProps } from "@cspl/blog-card";
import type { TestimonialItem } from "@cspl/testimonial";
import type { VideoCardProps } from "@cspl/video-card";
import type { FeedbackCardProperties } from "@cspl/feedback-card";
import type React from "react";
import type { ReactNode } from "react";

export enum CardTypeEnum {
  Car = "car",
  Showroom = "showroom",
  Video = "video",
  Testimonial = "testimonial",
  Blog = "blog",
  FeedbackCard = "feedbackCard",
}

// Individual car item in the slider - uses CarCardV4
export type DynamicTabbedCardSliderCarItem = CarCardV4Props & {
  id?: string;
  appointmentId?: string; // For backward compatibility with car data
  cardType?: CardTypeEnum.Car;
};

// Showroom card item
export type DynamicTabbedCardSliderShowroomItem = ShowroomCardProps & {
  cardType?: CardTypeEnum.Showroom;
};

// Video card item
export type DynamicTabbedCardSliderVideoItem = VideoCardProps & {
  id?: string;
  cardType?: CardTypeEnum.Video;
};

// Testimonial card item
export type DynamicTabbedCardSliderTestimonialItem = TestimonialItem & {
  cardType?: CardTypeEnum.Testimonial;
};

// Blog card item
export type DynamicTabbedCardSliderBlogItem = BlogCardProps & {
  id: string;
  cardType: CardTypeEnum.Blog;
};

// Feedback card item
export type DynamicTabbedCardSliderFeedbackCardItem = {
  id?: string;
  cardType?: CardTypeEnum.FeedbackCard;
  properties?: FeedbackCardProperties;
  aspectRatio?: string;
};

// Union type for all possible items
export type DynamicTabbedCardSliderItem =
  | DynamicTabbedCardSliderCarItem
  | DynamicTabbedCardSliderShowroomItem
  | DynamicTabbedCardSliderVideoItem
  | DynamicTabbedCardSliderTestimonialItem
  | DynamicTabbedCardSliderBlogItem
  | DynamicTabbedCardSliderFeedbackCardItem;

// Simplified Media structure
export interface Media {
  type: "image" | "video";
  url: string;
  alt?: string;
}

// Tab configuration with nested items (CMS structure)
export interface DynamicTab<T extends DynamicTabbedCardSliderItem> {
  id: string; // Unique identifier for the tab
  key?: string; // Key for the tab (optional, falls back to id)
  text?: string; // Display text for the tab
  items?: T[]; // Items nested within tab (optional, tabs without items are filtered out)
  media?: Media; // Simplified media structure (optional, not rendered yet)
}

// Widget header configuration (using LineTitle props)
export interface DynamicTabbedCardSliderHeader {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: {
    text: string;
  };
}

// CTA configuration
export interface DynamicTabbedCardSliderCTA {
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
export interface DynamicTabbedCardSliderConfiguration {
  theme?: "light" | "dark" | string;
  backgroundColor?: string;
  cardsPerView?: number;
  gap?: number;
  addExtraPadding?: boolean;
  aspectRatio?: string; // CMS sends "Portrait", "Landscape", etc.
  aspectRatioValue?: string; // Computed value like "16/9", "4/3"
  widthRatio?: number;
  showControls?: boolean; // Show/hide slider arrows and gradient (default: true)
  cardSize?: CarCardV4Size; // Card size for CarCardV4: "small" | "medium" | "large"
  showSideNavigation?: boolean; // Show/hide side navigation arrows for tab slider (default: true)
}

// Main component props (CMS data format)
export interface DynamicTabbedCardSliderDataProps<
  T extends DynamicTabbedCardSliderItem,
> {
  // Content
  widgetHeader?: DynamicTabbedCardSliderHeader;
  tabs: DynamicTab<T>[]; // Tabs with nested items
  cta?: DynamicTabbedCardSliderCTA;
  isSeo?: boolean;

  // Configuration
  configuration?: DynamicTabbedCardSliderConfiguration;

  // Optional image loader to override default <img />
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  // Event handlers
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: DynamicTabbedCardSliderItem,
  ) => void;
  onPrimaryCtaClick?: () => void;
  onChipClick?: (
    chipIdentifier: string,
    tab: DynamicTab<DynamicTabbedCardSliderItem>,
  ) => void;
  onView?: (item: DynamicTabbedCardSliderItem, index: number) => void;
  themeType?: "default" | "custom";
}

// Slider props with specific event handlers for each card type
export interface DynamicVideoSliderProps
  extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderVideoItem> {
  type: CardTypeEnum.Video;
  thumbnailIcon?: ReactNode;
  onFullScreenView?: (item: DynamicTabbedCardSliderVideoItem) => void;
  onWatch?: (
    item: DynamicTabbedCardSliderVideoItem,
    lengthWatched: number,
  ) => void;
}

export interface DynamicShowroomSliderProps
  extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderShowroomItem> {
  type: CardTypeEnum.Showroom;
  onShowroomPrimaryCtaClick?: (
    e: React.MouseEvent,
    item: DynamicTabbedCardSliderShowroomItem,
  ) => void;
  onShowroomSecondaryCtaClick?: (
    e: React.MouseEvent,
    item: DynamicTabbedCardSliderShowroomItem,
  ) => void;
  onShowroomTertiaryCtaClick?: (
    e: React.MouseEvent,
    item: DynamicTabbedCardSliderShowroomItem,
  ) => void;
}

export interface DynamicTestimonialSliderProps
  extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderTestimonialItem> {
  type: CardTypeEnum.Testimonial;
  showInitials?: boolean;
}

export interface DynamicBlogSliderProps
  extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderBlogItem> {
  type: CardTypeEnum.Blog;
  onBlogIconClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: DynamicTabbedCardSliderBlogItem,
  ) => void;
  onBlogVideoPlay?: (item: DynamicTabbedCardSliderBlogItem) => void;
  size: BlogCardProps["size"];
}

export interface DynamicCarSliderProps
  extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderCarItem> {
  type: CardTypeEnum.Car;
  onWishlist?: (carData: DynamicTabbedCardSliderCarItem) => void;
  isWishlistedCar?: (itemKey: string) => boolean;
}

export interface DynamicFeedbackCardSliderProps
  extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderFeedbackCardItem> {
  type: CardTypeEnum.FeedbackCard;
  showDivider?: boolean;
  cardClassName?: string; // Applied to the card container (e.g., for fixed height with scroll)
  onBodyToggle?: (
    isExpanded: boolean,
    item: DynamicTabbedCardSliderFeedbackCardItem,
  ) => void;
}

// Union type for all slider props
export type DynamicTabbedCardSliderProps =
  | DynamicCarSliderProps
  | DynamicShowroomSliderProps
  | DynamicVideoSliderProps
  | DynamicTestimonialSliderProps
  | DynamicBlogSliderProps
  | DynamicFeedbackCardSliderProps;
