/* istanbul ignore file */

export type FilterType = "chip" | "dropdown";

export interface FilterItem {
  /** Unique identifier for the filter */
  id: string;
  /** Type of filter - chip or dropdown */
  type: FilterType;
  /** The main text label to display */
  label: string;
  /** Optional caption text (shown in smaller font) */
  caption?: string;
  /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
  icon?: string;
  /** Whether to show background for the icon */
  showIconBg?: boolean;
  /** Whether the filter is in selected state */
  selected?: boolean;
  /** Whether the filter is disabled */
  disabled?: boolean;
  /** Category object with multiple values */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  category?: Record<string, any>;
}

/** Methods exposed by FiltersBar for programmatic control */
export interface FiltersBarRef {
  /** Scroll the filters row to the start */
  scrollToStart: () => void;
}

export interface FiltersBarProps {
  /** Array of filter items to display */
  filters?: FilterItem[];
  /** Click handler for filter items */
  onFilterClick?: (
    event: React.MouseEvent<HTMLButtonElement>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    filterCategory: Record<string, any>,
  ) => void;
  /** Callback when a filter comes into view (for analytics) */
  onView?: (filters: FilterItem[], index: number) => void;
  /** Callback to expose component methods to parent */
  expose?: (methods: FiltersBarRef) => void;
  /** Unique identifier */
  id?: string;
  /** Additional class names */
  className?: string;
  /** Show skeleton loading chips instead of real filters */
  isLoading?: boolean;
}
