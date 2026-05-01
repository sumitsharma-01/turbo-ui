import type { ListCTA } from "@/utils/widget-header";
export interface SelectedFilter {
    /** Unique identifier for the selected filter */
    id: string;
    /** The text label to display */
    label: string;
    inlineIcon?: string;
}
export interface FilterItem {
    /** Unique identifier for the filter */
    id: string;
    /** Type of filter */
    type: "chip";
    /** The main text label to display */
    label: string;
    /** Whether the filter is in selected state */
    selected?: boolean;
}
/** Methods exposed by AppliedFiltersBar for programmatic control */
export interface AppliedFiltersBarRef {
    /** Scroll the applied filters row to the start */
    scrollToStart: () => void;
}
export interface AppliedFiltersBarProps {
    /** Array of selected filters to display */
    selectedFilters?: SelectedFilter[];
    /** CTA configuration for the "Clear all" link */
    clearAllCta?: ListCTA;
    /** CTA configuration for the "View more" link */
    viewMoreCta?: ListCTA;
    /** Click handler for "Clear all" link */
    onClearAll?: () => void;
    /** Click handler for "View more" link */
    onViewMore?: () => void;
    /** Click handler for removing a selected filter */
    onSelectedFilterRemove?: (event: React.MouseEvent<HTMLButtonElement>, filter: SelectedFilter) => void;
    /** Callback when a filter comes into view (for analytics) */
    onView?: (filters: FilterItem[], index: number) => void;
    /** Callback to expose component methods to parent */
    expose?: (methods: AppliedFiltersBarRef) => void;
    /** Unique identifier */
    id?: string;
    /** Additional class names */
    className?: string;
    /** Show skeleton loading chips instead of real filters */
    isLoading?: boolean;
}
//# sourceMappingURL=types.d.ts.map