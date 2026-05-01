import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import LineTitle from "@cspl/line-title";
import type { IntersectionObserverEntry } from "@cspl/observer";
import Observer from "@cspl/observer";
import ShowroomCard from "@cspl/showroom-card";
import React, { useRef } from "react";
import { listingContainerClass, wrapperClass } from "./styles";
import type { ShowroomListingProps } from "./types";

// Re-export types for convenience
export type {
  Configuration,
  CTA,
  CTAWithIcons,
  RedirectionAction,
  ShowroomCardItem,
  ShowroomListingProps,
  ViewGA,
  WidgetHeader,
} from "./types";

const ShowroomListing: React.FC<ShowroomListingProps> = ({
  widgetHeader,
  configuration,
  items,
  className,
  ImageLoader,
  onItemClick = () => {},
  onPrimaryCtaClick = () => {},
  onSecondaryCtaClick = () => {},
  onTertiaryCtaClick = () => {},
  onView,
}) => {
  // Visibility tracking state
  const currentlyVisibleItems = useRef<Set<number>>(new Set());
  const viewedItems = useRef<Set<number>>(new Set());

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
          onView(items[index], index);
          viewedItems.current.add(index);
        }
      });
    },
    [onView, items],
  );

  const { backgroundColor, theme, addExtraPadding } = configuration || {};

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(wrapperClass({ theme, addExtraPadding }), className)}
      style={{ backgroundColor: backgroundColor }}
      data-theme={theme}
    >
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-100">
          <LineTitle
            widgetHeader={widgetHeader}
            mode={theme === "dark" ? Modes.Dark : Modes.Light}
          />
        </div>
      )}

      <div className={listingContainerClass()}>
        {items?.map((item, index) => (
          <Observer
            key={item.id}
            callback={(entries) => handleItemVisibilityChange(index, entries)}
            options={{
              threshold: 0.7,
            }}
          >
            <ShowroomCard
              {...item}
              ImageLoader={ImageLoader}
              onItemClick={(e) => onItemClick?.(e, item, index)}
              onPrimaryCtaClick={(e) => onPrimaryCtaClick?.(e, item, index)}
              onSecondaryCtaClick={(e) => onSecondaryCtaClick?.(e, item, index)}
              onTertiaryCtaClick={(e) => onTertiaryCtaClick?.(e, item, index)}
            />
          </Observer>
        ))}
      </div>
    </div>
  );
};

export type { ShowroomListingRedirectionTypes } from "./types";

// Default export for convenience (still tree-shakable)
export default ShowroomListing;
