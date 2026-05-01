/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import AddressCard, { type AddressCardProps } from "@cspl/address-card";
import type { AddressCardListProps } from "./types";
import { addressCardListClass } from "./styles";
import LineTitle from "@cspl/line-title";
import Observer from "@cspl/observer";

const AddressCardList: React.FC<AddressCardListProps> = ({
  items,
  onClick,
  onView,
  widgetHeader,
}) => {
  const currentlyVisibleItems = React.useRef<Set<number>>(new Set());
  const viewedItems = React.useRef<Set<number>>(new Set());
  const hasScrolledRef = React.useRef(false);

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

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={cn(addressCardListClass)}>
      <LineTitle widgetHeader={widgetHeader} />
      {items.map((item: AddressCardProps, index: number) => {
        const handleItemClick = (e: React.MouseEvent<HTMLDivElement>) => {
          // Use the original item data instead of the reconstructed one from AddressCard
          onClick?.(e, item, index);
        };

        return (
          <Observer
            key={item.id || index}
            callback={(entries) => handleItemVisibilityChange(index, entries)}
            options={{
              threshold: 0.5,
            }}
          >
            <AddressCard
              title={item.title}
              subTitle={item.subTitle}
              leftIcon={item.leftIcon}
              rightIcon={item.rightIcon}
              onClick={handleItemClick}
              leftIconText={item.leftIconText}
            />
          </Observer>
        );
      })}
    </div>
  );
};

export default AddressCardList;
