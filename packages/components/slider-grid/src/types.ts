import type { Mode } from "@/utils/mode";
import type React from "react";
// Simple text field interface (following list pattern)
export type TextField = {
  text?: string;
};

// Simple media interface (following list pattern)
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

// Redirection interface for action handling
export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

// CTA interface (simplified, following list pattern)
export type SliderGridCTA = {
  text?: string;
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
  leftIcon?: string;
  rightIcon?: string;
  redirection?: Redirection;
};

// Widget header interface (following list pattern)
export type WidgetHeader = {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: SliderGridCTA;
  textMode?: Mode; // optional override for header text mode
};

// Text alignment type
export type TextAlignment = "center" | "left";

// Configuration interface (simplified, following list pattern)
export type SliderGridConfiguration = {
  aspectRatioValue?: string;
  aspectRatio?: number;
  gap?: number;
  theme?: "light" | "dark" | string;
  addExtraPadding?: boolean;
  backgroundColor?: string; // hex value like "#1f2937"
  cardsPerView?: number;
  // Support for itemTheme and textPlacement
  itemTheme?: Mode;
  textPlacement?: "inside" | "outside";
  /** Text alignment for title and description. Default: "center" */
  textAlignment?: TextAlignment;
  /** Whether to show left/right padding. Default: true */
  showPadding?: boolean;
  /** HTML tag for item title (default: "p") */
  itemTitleTypography?: string;
  /** HTML tag for item subTitle (default: "p") */
  itemSubTitleTypography?: string;
  /** HTML tag for item description (default: "p") */
  itemDescriptionTypography?: string;
};

// Item interface (simplified, following list pattern)
export type SliderGridItem = {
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

// Main props interface (following list pattern)
export interface SliderGridProps {
  // JSON API props (explicit only)
  widgetHeader?: WidgetHeader;
  configuration?: SliderGridConfiguration;
  items?: (SliderGridItem | undefined)[][];
  cta?: SliderGridCTA;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  // Events (following list pattern)
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: SliderGridItem,
    rowIndex: number,
    itemIndex: number,
  ) => void;
  onPrimaryCtaClick?: () => void; // bottom CTA click

  // Slider callbacks
  onView?: (item: (SliderGridItem | undefined)[], index: number) => void;
  showSideNavigation?: boolean;
}
