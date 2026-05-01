import SmallCarCard from "@cspl/small-car-card";

import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import React, { useCallback, useMemo } from "react";

import { pxToRem } from "@/packages/theme/src";
import type { Mode } from "@/utils/mode";
import type { SmallCarCardSliderItem, SmallCarCardSliderProps } from "./types";

const SmallCarCardSlider: React.FC<SmallCarCardSliderProps> = ({
  widgetHeader,
  items,
  configuration,
  ImageLoader,
  onItemClick,
  onDeleteClick,
  onView,
  isLoading = false,
}) => {
  // Configuration values with defaults
  const { theme = "light", gap = 12 } = configuration ?? {};

  const hasAnyItems = useMemo(() => {
    if (!items) return false;
    return items.length > 0;
  }, [items]);

  // Handle item click
  const handleItemClick = useCallback(
    (item: SmallCarCardSliderItem) => {
      return () => {
        const syntheticEvent = {
          stopPropagation: () => {},
          preventDefault: () => {},
        } as React.MouseEvent<HTMLDivElement>;
        onItemClick?.(syntheticEvent, item);
      };
    },
    [onItemClick],
  );

  // Handle delete click
  const handleDeleteClick = useCallback(
    (item: SmallCarCardSliderItem) => {
      onDeleteClick?.(item);
    },
    [onDeleteClick],
  );

  // Skeleton card for loading state
  const SkeletonCard = () => (
    <div className="w-[136px] shrink-0 bg-slate-50 border-[0.5px] border-slate-300 rounded-2xl overflow-hidden">
      <div className="w-full h-[90px] bg-slate-200 animate-pulse" />
      <div className="p-120 flex flex-col gap-40">
        <div className="h-[14px] bg-slate-200 rounded animate-pulse" />
        <div className="h-[12px] bg-slate-200 rounded w-3/4 animate-pulse" />
        <div className="h-[12px] bg-slate-200 rounded w-1/2 animate-pulse" />
      </div>
    </div>
  );

  // If loading, render skeleton cards
  if (isLoading) {
    return (
      <>
        {/* Header Section using LineTitle */}
        {/* istanbul ignore next */}
        {widgetHeader && Object.keys(widgetHeader)?.length && (
          <div className="mb-160">
            <LineTitle widgetHeader={widgetHeader} mode={theme as Mode} />
          </div>
        )}

        {/* Content Section with skeleton cards */}
        <Slider cardsPerView={5} gap={pxToRem(gap)} edgeGap="0.75rem">
          {Array.from({ length: 5 }).map((_, index) => (
            <SkeletonCard key={`skeleton-${index}`} />
          ))}
        </Slider>
      </>
    );
  }

  // Early return if no items exist
  if (!hasAnyItems) {
    return null;
  }

  return (
    <>
      {/* Header Section using LineTitle */}
      {/* istanbul ignore next */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-160">
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}

      {/* Content Section using Slider */}
      {items && items.length > 0 && (
        <Slider
          cardsPerView={10}
          gap={pxToRem(gap)}
          edgeGap="0.75rem"
          onView={(i) => onView?.(items[i], i)}
        >
          {items.map((item) => (
            <SmallCarCard
              key={item.id}
              data={item}
              ImageLoader={ImageLoader}
              onClick={handleItemClick(item)}
              onDelete={
                item.rightIcon?.icon ? () => handleDeleteClick(item) : undefined
              }
            />
          ))}
        </Slider>
      )}
    </>
  );
};

// Re-export types for convenience
export type {
  CarCardSliderConfiguration,
  CarCardSliderHeader,
  SmallCarCardSliderItem,
  CarCardSliderProps,
  SmallCarCardSliderProps,
} from "./types";

export default SmallCarCardSlider;
