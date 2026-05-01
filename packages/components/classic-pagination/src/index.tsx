/* istanbul ignore file -- @preserve */
import { cn } from "@/utils/cn";
import IconButton from "@cspl/icon-button";
import React, { useCallback } from "react";
import { containerClass } from "./styles";
import type { ClassicPaginationProps } from "./types";
import { calculateTotalPages, generatePageItems } from "./utils";

const ClassicPagination: React.FC<ClassicPaginationProps> = ({
  currentPage,
  totalItems,
  limit,
  onPageChange,
  onPrevClick,
  onNextClick,
  onItemClick,
  maxVisiblePages = 5,
  theme: _theme = "light",
  className,
  size = "lg",
}) => {
  // Theme prop reserved for future dark mode support
  void _theme;
  const totalPages = calculateTotalPages(totalItems, limit);
  const pageItems = generatePageItems(currentPage, totalPages, maxVisiblePages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  const handlePrevClick = useCallback(() => {
    onPrevClick?.(currentPage);
    onPageChange?.(currentPage - 1);
  }, [currentPage, onPrevClick, onPageChange]);

  const handleNextClick = useCallback(() => {
    onNextClick?.(currentPage);
    onPageChange?.(currentPage + 1);
  }, [currentPage, onNextClick, onPageChange]);

  const handlePageClick = useCallback(
    (page: number) => {
      if (page === currentPage) return;
      onItemClick?.(page);
      onPageChange?.(page);
    },
    [currentPage, onItemClick, onPageChange],
  );

  // Don't render if there's only one page or no pages
  if (totalPages <= 1) return null;

  return (
    <nav
      className={cn(containerClass(), className)}
      aria-label="Pagination"
      role="navigation"
    >
      {/* Previous Button */}
      <IconButton
        icon="chevron-right-outline rotate-180"
        theme="light"
        size={size}
        disabled={isFirstPage}
        onClick={handlePrevClick}
        ariaLabel="Go to previous page"
      />

      {/* Page Numbers */}
      {pageItems.map((item, index) =>
        item.type === "ellipsis" ? (
          <IconButton
            key={`ellipsis-${index}`}
            theme="light"
            size={size}
            disabled
            ariaLabel="More pages"
          >
            <span className="text-sm font-medium">...</span>
          </IconButton>
        ) : (
          <IconButton
            key={`page-${item.page}`}
            theme={item.isActive ? "brand" : "light"}
            size={size}
            onClick={() => handlePageClick(item.page!)}
            ariaLabel={`Page ${item.page}`}
          >
            <span
              className={cn(
                "text-sm font-medium",
                item.isActive && "text-white",
              )}
            >
              {item.page}
            </span>
          </IconButton>
        ),
      )}

      {/* Next Button */}
      <IconButton
        icon="chevron-right-outline"
        theme="light"
        size={size}
        disabled={isLastPage}
        onClick={handleNextClick}
        ariaLabel="Go to next page"
      />
    </nav>
  );
};

export default ClassicPagination;
export { ClassicPagination };
export type { ClassicPaginationProps, PageItem, PaginationSize } from "./types";
// eslint-disable-next-line react-refresh/only-export-components
export { calculateTotalPages, generatePageItems } from "./utils";
