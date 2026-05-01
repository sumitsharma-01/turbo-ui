import React from "react";
/** Media configuration for empty state */
export interface EmptyStateMedia {
    /** URL of the media */
    url: string;
    /** Alt text for the image */
    alt?: string;
    /** Aspect ratio of the media (e.g., 1, 16/9) */
    aspectRatio?: number;
    /** Type of media */
    type?: "IMAGE";
}
/** Empty state data structure from backend */
export interface EmptyStateData {
    /** Media configuration */
    media?: EmptyStateMedia;
    /** Title/heading for empty state */
    title?: string;
    /** Description/subheading for empty state */
    description?: string;
}
export interface SegmentTab {
    /** UUID identifier from backend */
    id: string;
    /** Human-readable key (e.g., 'alerts', 'orders') - used as identifier when available */
    key?: string;
    /** Display label */
    label: string;
    /** Optional name field */
    name?: string;
    /** Leading icon as string */
    leadingIcon?: string;
    /** Trailing icon as string */
    trailingIcon?: string;
    /** Whether the tab is disabled */
    disabled?: boolean;
    /** Empty state data from backend */
    emptyData?: EmptyStateData;
}
export interface SegmentTabsProps {
    /** Array of tabs from backend (can include extra fields like emptyData) */
    tabs: SegmentTab[];
    /** Currently active tab identifier (uses key if available, otherwise id) */
    activeTabId: string;
    /** Callback when a tab is clicked (receives key if available, otherwise id) */
    onTabChange: (tabId: string) => void;
    /** Visual variant of the segment control */
    variant?: "light" | "dark" | "brand";
    /** Size variant */
    size?: "sm" | "md" | "lg";
    /** Apply fully rounded style (border-radius: 99px) */
    rounded?: boolean;
    /** Additional className for the container */
    className?: string;
}
declare const SegmentTabs: React.FC<SegmentTabsProps>;
/** Props for TabSpinner component */
export interface TabSpinnerProps {
    /** Size variant of the spinner */
    size?: "sm" | "md" | "lg";
    /** Additional className */
    className?: string;
}
/**
 * TabSpinner component for loading states
 * Uses design tokens with rem-based sizing
 */
export declare const TabSpinner: React.FC<TabSpinnerProps>;
/** Props for EmptyState component */
export interface EmptyStateProps {
    /** Empty state data containing media, title, and description */
    data?: EmptyStateData;
    /** Additional className for the container */
    className?: string;
    /** Loading state */
    isLoading?: boolean;
}
export declare const EmptyState: React.FC<EmptyStateProps>;
export default SegmentTabs;
//# sourceMappingURL=index.d.ts.map