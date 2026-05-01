/* istanbul ignore file */
import React, { useCallback, useMemo, useRef, useEffect } from "react";
import { cn } from "@/utils/cn";
import FilterChip from "@cspl/filter-chip";
import FilterDropdown from "@cspl/filter-dropdown";
import Slider from "@cspl/slider";
import type { FiltersBarProps, FiltersBarRef } from "./types";

const FilterChipSkeleton: React.FC = () => (
  <div
    className="pl-40 pr-80 py-40 rounded-200 bg-slate-200 animate-pulse shrink-0"
    style={{ width: "5.5rem" }}
  >
    <div className="min-h-240" />
  </div>
);

const FiltersBar: React.FC<FiltersBarProps> = ({
  filters = [],
  onFilterClick = () => {},
  onView,
  expose,
  id,
  className,
  isLoading = false,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  // Scroll helper - finds the scrollable element inside and scrolls to start
  const scrollToStart = useCallback(() => {
    const container = rowRef.current;
    if (!container) return;
    // Find the scrollable element (has overflow-x-auto class)
    const scrollable = container.querySelector<HTMLElement>(".overflow-x-auto");
    if (scrollable) {
      scrollable.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, []);

  // Expose scroll methods to parent
  useEffect(() => {
    if (expose) {
      const methods: FiltersBarRef = {
        scrollToStart,
      };
      expose(methods);
    }
  }, [expose, scrollToStart]);

  // Separate filters into chips and dropdowns and combine them in order
  const allFilters = useMemo(() => {
    const filterChips = filters.filter((f) => f.type === "chip");
    const filterDropdowns = filters.filter((f) => f.type === "dropdown");
    return [...filterChips, ...filterDropdowns];
  }, [filters]);

  // Handle view callback for filters
  const handleFiltersView = useCallback(
    (index: number) => {
      if (onView && allFilters[index]) {
        onView([allFilters[index]], index);
      }
    },
    [allFilters, onView],
  );

  return (
    <div id={id} ref={rowRef} className={cn("px-120 py-120", className)}>
      {isLoading ? (
        <div
          className="flex overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden items-center"
          style={{ margin: "-0.75rem", padding: "0.75rem", gap: "0.5rem" }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <FilterChipSkeleton key={i} />
          ))}
        </div>
      ) : (
        <Slider
          gap="0.5rem"
          edgeGap="0.75rem"
          cardsPerView={100}
          disableSnap={true}
          onView={handleFiltersView}
        >
          {allFilters?.map((filter) => {
            if (filter.type === "chip") {
              return (
                <FilterChip
                  key={filter.id}
                  id={filter.id}
                  label={filter.label}
                  caption={filter.caption}
                  icon={filter.icon}
                  showIconBg={filter.showIconBg}
                  selected={filter.selected}
                  disabled={filter.disabled}
                  onClick={(e) => onFilterClick(e, filter)}
                />
              );
            } else {
              return (
                <FilterDropdown
                  key={filter.id}
                  id={filter.id}
                  label={filter.label}
                  caption={filter.caption}
                  icon={filter.icon}
                  showIconBg={filter.showIconBg}
                  selected={filter.selected}
                  disabled={filter.disabled}
                  onClick={(e) => onFilterClick(e, filter)}
                />
              );
            }
          })}
        </Slider>
      )}
    </div>
  );
};

// Export types
export type {
  FiltersBarProps,
  FilterItem,
  FilterType,
  FiltersBarRef,
} from "./types";

// Default export
export default FiltersBar;
