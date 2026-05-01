import type { PageItem } from "./types";
/**
 * Calculate total number of pages
 */
export declare const calculateTotalPages: (totalItems: number, limit: number) => number;
/**
 * Generate page items array with ellipsis support
 */
export declare const generatePageItems: (currentPage: number, totalPages: number, maxVisiblePages: number) => PageItem[];
//# sourceMappingURL=utils.d.ts.map