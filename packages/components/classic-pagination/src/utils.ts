import type { PageItem } from "./types";

/**
 * Calculate total number of pages
 */
export const calculateTotalPages = (
  totalItems: number,
  limit: number,
): number => {
  if (totalItems <= 0 || limit <= 0) return 0;
  return Math.ceil(totalItems / limit);
};

/**
 * Generate page items array with ellipsis support
 */
export const generatePageItems = (
  currentPage: number,
  totalPages: number,
  maxVisiblePages: number,
): PageItem[] => {
  if (totalPages <= 0) return [];

  const items: PageItem[] = [];

  // If total pages is less than or equal to max visible, show all
  if (totalPages <= maxVisiblePages) {
    for (let i = 1; i <= totalPages; i++) {
      items.push({
        type: "page",
        page: i,
        isActive: i === currentPage,
      });
    }
    return items;
  }

  // Calculate range around current page
  const halfVisible = Math.floor(maxVisiblePages / 2);
  let startPage = Math.max(1, currentPage - halfVisible);
  let endPage = Math.min(totalPages, currentPage + halfVisible);

  // Adjust range if at the edges
  if (currentPage <= halfVisible) {
    endPage = Math.min(totalPages, maxVisiblePages);
  } else if (currentPage > totalPages - halfVisible) {
    startPage = Math.max(1, totalPages - maxVisiblePages + 1);
  }

  // Add first page and ellipsis if needed
  if (startPage > 1) {
    items.push({ type: "page", page: 1, isActive: currentPage === 1 });
    if (startPage > 2) {
      items.push({ type: "ellipsis" });
    }
  }

  // Add visible page range (skip page 1 if already added, skip last page if will be added)
  for (let i = startPage; i <= endPage; i++) {
    items.push({
      type: "page",
      page: i,
      isActive: i === currentPage,
    });
  }

  // Add last page and ellipsis if needed
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      items.push({ type: "ellipsis" });
    }
    items.push({
      type: "page",
      page: totalPages,
      isActive: currentPage === totalPages,
    });
  }

  return items;
};
