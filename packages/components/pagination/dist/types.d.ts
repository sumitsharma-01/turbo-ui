import React from "react";
/**
 * Configuration for pagination behavior
 */
export interface PaginationConfig {
    /**
     * Trigger point for loading more items.
     * When the widget at position (items.length - triggerOffset) comes into view,
     * the loadMore callback will be called.
     * For infinite scroll, this dynamically updates as more items load.
     * @default 2
     * @example triggerOffset: 5 means trigger when 5th item from the end comes into view
     */
    triggerOffset?: number;
    /**
     * Number of widgets expected per page (for reference/documentation only)
     * Not used by the component - trigger is calculated from actual items.length
     */
    itemsPerPage?: number;
}
/**
 * Props for the Pagination component
 */
export interface PaginationProps {
    /** Array of widget elements to render */
    items: React.ReactElement[];
    /**
     * Array of next page widget elements (placeholders with isLoading={true} already set by parent)
     * These are rendered as-is to reserve space and prevent CLS
     * When data loads, parent should move these to items array and provide new nextItems
     */
    nextItems?: React.ReactElement[];
    /** Pagination configuration */
    config: PaginationConfig;
    /**
     * Callback fired when more items should be loaded.
     * Called when the trigger point widget comes into view.
     */
    onLoadMore?: () => void;
    /**
     * Gap between items (CSS value)
     * @default "1rem"
     */
    gap?: string;
    /**
     * Whether there are more items to load.
     * When false, the sentinel will not be rendered and onLoadMore won't be called.
     * @default true
     */
    hasMore?: boolean;
    /**
     * Whether items are currently being loaded.
     * When true, prevents multiple simultaneous load requests.
     * @default false
     */
    isLoading?: boolean;
    /**
     * Root margin for the IntersectionObserver (CSS margin syntax)
     * Extends the viewport for early triggering (useful for fast scrolling)
     * @default "200px 0px 200px 0px"
     */
    rootMargin?: string;
}
//# sourceMappingURL=types.d.ts.map