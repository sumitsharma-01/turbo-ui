/* istanbul ignore file */
import { cn } from "@/utils/cn";
import FilterChip from "@cspl/filter-chip";
import LinkButton from "@cspl/link-button";
import Slider from "@cspl/slider";
import React, { useCallback, useEffect, useRef } from "react";
import { dividerVariants } from "./styles";
import type {
  AppliedFiltersBarProps,
  AppliedFiltersBarRef,
  FilterItem,
} from "./types";

const FilterChipSkeleton: React.FC = () => (
  <div
    className="pl-40 pr-80 py-40 rounded-200 bg-slate-200 animate-pulse shrink-0"
    style={{ width: "5.5rem" }}
  >
    <div className="min-h-240" />
  </div>
);

const AppliedFiltersBar: React.FC<AppliedFiltersBarProps> = ({
  selectedFilters = [],
  clearAllCta,
  viewMoreCta,
  onClearAll,
  onViewMore,
  onSelectedFilterRemove,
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
      const methods: AppliedFiltersBarRef = {
        scrollToStart,
      };
      expose(methods);
    }
  }, [expose, scrollToStart]);

  // Handle view callback for selected filters
  const handleSelectedFiltersView = useCallback(
    (index: number) => {
      // Account for "Clear all" button and divider (2 items before filters) if clearAllCta is provided
      const offset = clearAllCta?.text ? 2 : 0;
      const filterIndex = index - offset;
      if (onView && filterIndex >= 0 && selectedFilters[filterIndex]) {
        const selectedFilter = selectedFilters[filterIndex];
        // Convert SelectedFilter to FilterItem for consistency
        const filterItem: FilterItem = {
          id: selectedFilter.id,
          type: "chip",
          label: selectedFilter.label,
          selected: true,
        };
        onView([filterItem], filterIndex);
      }
    },
    [selectedFilters, onView, clearAllCta?.text],
  );

  // Don't render if no selected filters and not loading
  if (!isLoading && selectedFilters.length === 0) {
    return null;
  }

  return (
    <div id={id} ref={rowRef} className={cn("px-120 pt-40 pb-80", className)}>
      {/* Skeleton chips rendered in a plain flex row, bypassing Slider sizing */}
      {isLoading && (
        <div
          className="flex overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden items-center"
          style={{ margin: "-0.75rem", padding: "0.75rem", gap: "0.5rem" }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <FilterChipSkeleton key={i} />
          ))}
        </div>
      )}
      {!isLoading && (
        <Slider
          gap="0.5rem"
          edgeGap="0.75rem"
          cardsPerView={100}
          disableSnap={true}
          onView={handleSelectedFiltersView}
        >
          {/* Clear all link with cross icon */}
          {clearAllCta?.text && (
            <div className="flex items-center justify-center h-full w-full gap-40">
              <div
                className="flex items-center justify-center h-full w-full cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  onClearAll?.();
                }}
              >
                <LinkButton
                  size="sm"
                  tone="brand"
                  widgetHeader={{
                    cta: {
                      ...clearAllCta,
                      trailingIcon:
                        clearAllCta.trailingIcon ?? "cross-large-filled",
                      redirection: clearAllCta.redirection ?? {
                        action: "CUSTOM",
                        data: {},
                      },
                    },
                  }}
                  trailingIconClass="text-sm text-brand-blue-300"
                />
              </div>

              {/* Divider */}
              <div className={cn(dividerVariants())}>
                <div className="h-0 w-140 border-t border-slate-200" />
              </div>
            </div>
          )}

          {/* Selected filter chips */}
          {selectedFilters.map((selectedFilter) => (
            <FilterChip
              key={selectedFilter.id}
              id={selectedFilter.id}
              label={selectedFilter.label}
              selected={true}
              customIcon={selectedFilter.inlineIcon}
              showIconBg={false}
              onClick={(e) => onSelectedFilterRemove?.(e, selectedFilter)}
            />
          ))}

          {/* View more link */}
          {viewMoreCta?.text && (
            <div className="flex items-center justify-center h-full w-full">
              <LinkButton
                size="sm"
                tone="brand"
                widgetHeader={{
                  cta: {
                    ...viewMoreCta,
                    trailingIcon:
                      viewMoreCta.trailingIcon ?? "chevron-right-outline",
                    redirection: viewMoreCta.redirection ?? {
                      action: "CUSTOM",
                      data: {},
                    },
                  },
                }}
                trailingIconClass="text-sm text-brand-blue-300"
                onLinkClick={(e) => {
                  e.preventDefault();
                  onViewMore?.();
                }}
              />
            </div>
          )}
        </Slider>
      )}
    </div>
  );
};

// Export types
export type {
  AppliedFiltersBarProps,
  AppliedFiltersBarRef,
  FilterItem,
  SelectedFilter,
} from "./types";

// Default export
export default AppliedFiltersBar;
