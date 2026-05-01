import React from "react";
import { cn } from "@/utils/cn";
import DateSlot from "@cspl/date-slot";
import Observer from "@cspl/observer";
import type { WidgetHeader } from "@/utils/widget-header";
import type { IntersectionObserverEntry } from "@cspl/observer";
import LineTitle from "@cspl/line-title";

export interface DateSlotItem {
  title: string;
  subTitle: string;
  value: string; // The value used for selection
  isDisabled?: boolean;
}

export interface DateSlotSliderProps {
  items: DateSlotItem[];
  selectedDate?: string;
  onDateSelect?: (
    e: React.MouseEvent,
    item: DateSlotItem,
    index: number,
  ) => void;
  showViewAll?: boolean;
  className?: string;
  widgetHeader?: WidgetHeader;
  /** Callback fired when an item comes into view */
  onView?: (item: DateSlotItem, index: number) => void;
}

const DateSlotSlider: React.FC<DateSlotSliderProps> = ({
  items,
  selectedDate,
  onDateSelect,
  onView,
  showViewAll = false,
  widgetHeader,
}) => {
  // Visibility tracking state
  const currentlyVisibleItems = React.useRef<Set<number>>(new Set());
  const viewedItems = React.useRef<Set<number>>(new Set());
  const hasScrolledRef = React.useRef(false);
  const handleDateSelect = (
    e: React.MouseEvent,
    item: DateSlotItem,
    index: number,
  ) => {
    onDateSelect?.(e, item, index);
  };

  const handleViewAllClick = (
    e: React.MouseEvent,
    item: DateSlotItem,
    index: number,
  ) => {
    onDateSelect?.(e, item, index);
  };

  // Handle item visibility changes
  const handleItemVisibilityChange = React.useCallback(
    (index: number, entries: IntersectionObserverEntry[]) => {
      // Process all entries, not just the last one
      entries.forEach((entry) => {
        const wasVisible = currentlyVisibleItems.current.has(index);
        const isNowVisible = entry.isIntersecting;

        // Update visibility tracking
        if (isNowVisible) {
          currentlyVisibleItems.current.add(index);
        } else {
          currentlyVisibleItems.current.delete(index);
        }

        // Trigger onView when an item comes INTO view (visibility changed from false to true)
        if (onView && isNowVisible && !wasVisible) {
          // Only call onView after user has scrolled
          if (!viewedItems.current.has(index) || hasScrolledRef.current) {
            onView(items[index], index);
            viewedItems.current.add(index);
          }
        }
      });
    },
    [onView, items],
  );

  // Track scroll events to enable onView after user interaction
  const handleScroll = React.useCallback(() => {
    hasScrolledRef.current = true;
  }, []);

  return (
    <div className={cn("w-full px-120 py-160")}>
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-120">
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}
      <div
        className={cn(
          "flex",
          "overflow-x-auto",
          "overflow-y-hidden",
          "scrollbar-none",
          "[&::-webkit-scrollbar]:hidden",
          "gap-120",
          "pb-80",
          "items-center",
          "-mx-120",
          "px-120",
        )}
        onScroll={handleScroll}
      >
        {items.map((item, index) => (
          <Observer
            key={`${item.subTitle}-${index}`}
            callback={(entries) => handleItemVisibilityChange(index, entries)}
            options={{
              threshold: 0.5,
            }}
          >
            <DateSlot
              title={item.title}
              subTitle={item.subTitle}
              selected={selectedDate === item.value}
              isDisabled={item.isDisabled}
              onClick={(e) =>
                !item.isDisabled && handleDateSelect(e, item, index)
              }
            />
          </Observer>
        ))}
        {showViewAll && (
          <DateSlot
            variant="view-all"
            onClick={(e) =>
              handleViewAllClick(
                e,
                {
                  title: "",
                  subTitle: "",
                  value: "",
                },
                0,
              )
            }
          />
        )}
      </div>
    </div>
  );
};

export default DateSlotSlider;
