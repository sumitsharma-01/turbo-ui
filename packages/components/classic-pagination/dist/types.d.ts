export type PaginationSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
export interface ClassicPaginationProps {
    /** Current active page (1-indexed) */
    currentPage: number;
    /** Total number of items */
    totalItems: number;
    /** Number of items per page */
    limit: number;
    /** Callback when page changes */
    onPageChange?: (page: number) => void;
    /** Callback when previous button is clicked */
    onPrevClick?: (currentPage: number) => void;
    /** Callback when next button is clicked */
    onNextClick?: (currentPage: number) => void;
    /** Callback when a specific page item is clicked */
    onItemClick?: (page: number) => void;
    /** Maximum number of page buttons to show (default: 5) */
    maxVisiblePages?: number;
    /** Theme for the component */
    theme?: "light" | "dark";
    /** Custom class name */
    className?: string;
    /** Size of pagination buttons (default: "lg", xl = 32px) */
    size?: PaginationSize;
}
export interface PageItem {
    type: "page" | "ellipsis";
    page?: number;
    isActive?: boolean;
}
//# sourceMappingURL=types.d.ts.map