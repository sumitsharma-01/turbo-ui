/* istanbul ignore file */
import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";

export interface FilterItem {
  /** Unique identifier for the filter item */
  id: string;
  /** Main label text */
  label: string;
  /** Optional caption text */
  caption?: string;
  /** Optional count text */
  count?: string;
  /** Icon name from IcoMoon font */
  icon?: string;
  /** Custom icon image URL */
  customIcon?: string;
  /** Display text for the item */
  display?: string;
  /** Whether the item is selected */
  selected?: boolean;
  /** Whether to show background for the icon */
  showIconBg?: boolean;
  /** Whether the item is disabled */
  disabled?: boolean;
  /** SEO-friendly link URL (for crawlers, not for navigation) */
  seoLink?: string;
}

export interface FilterRow {
  /** Unique identifier for the row */
  id: string;
  /** Label for the row */
  label: string;
  /** Array of filter items in this row */
  items: FilterItem[];
  /** Optional filter category object with multiple values */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filterCategory?: Record<string, any>;
}

export interface ButtonConfig {
  /** Button text */
  text: string;
  /** Button variant */
  variant?: "primary" | "secondary" | "tertiary";
  /** Button size */
  size?: "large" | "medium" | "small";
  /** Leading icon */
  leadingIcon?: string;
  /** Trailing icon */
  trailingIcon?: string;
}

/** Configuration for slider view (used when facetType is "single") */
export interface SliderConfiguration {
  /** Number of cards visible per view */
  cardsPerView?: number;
  /** Gap between cards in rem */
  gap?: string;
  /** Edge gap for slider in rem */
  edgeGap?: string;
}

export interface InlineSliderFilterProps {
  /** Array of filter rows, each containing multiple items */
  filterRows: FilterRow[];
  /** Optional widget header configuration using LineTitle component */
  widgetHeader?: WidgetHeader;
  /** Optional button configuration */
  button?: ButtonConfig;
  /** Callback when a filter item is clicked */
  onFilterClick?: (
    item: FilterItem,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    filterCategory?: Record<string, any>,
    selected?: boolean,
  ) => void;
  /** Callback when the button is clicked */
  onButtonClick?: () => void;
  /** Mode for theming (light/dark) */
  mode?: Mode;
  /** Custom background color (overrides default mode-based colors) */
  backgroundColor?: string;
  /** Function to determine if an option is selected */
  isOptionSelected?: (
    item: FilterItem,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    filterCategory?: Record<string, any>,
  ) => boolean;
  /** Callback when a filter item comes into view */
  onView?: (item: FilterItem, row: FilterRow, itemIndex: number) => void;
  /**
   * Facet type determines the display mode:
   * - "multiple": Horizontal chip-based view with row labels (default)
   * - "single": Vertical card slider view without row labels
   */
  facetType?: "single" | "multiple";
  /** Configuration for slider view (used when facetType is "single") */
  sliderConfiguration?: SliderConfiguration;
  /** Whether the button is disabled */
  disabledButton?: boolean;
  /** Whether to show loading state with spinner overlay */
  isLoading?: boolean;
  /** Custom image loader component */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}
