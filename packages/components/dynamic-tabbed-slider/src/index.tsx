import Button from "@cspl/button";
import CarCard from "@cspl/car-card";
import Chip from "@cspl/chip";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import React, { useCallback, useEffect, useMemo, useState } from "react";

import { pxToRem } from "@/packages/theme/src";
import type { Mode } from "@/utils/mode";
import {
  widgetContainerClass,
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import type {
  DynamicTab,
  DynamicTabbedSliderItem,
  DynamicTabbedSliderProps,
} from "./types";

const DynamicTabbedSlider: React.FC<DynamicTabbedSliderProps> = ({
  widgetHeader,
  tabs,
  items,
  cta,
  configuration,
  isWishlistedCar,
  ImageLoader,
  onItemClick,
  onWishlist,
  onChipClick,
  onPrimaryCtaClick,
  onView,
  themeType = "custom",
}) => {
  // Configuration values with defaults
  const {
    theme = "light",
    backgroundColor,
    cardsPerView = 1.2,
    gap = 12,
  } = configuration ?? {};

  // Check if there are any items at all - if not, don't render the component
  const hasAnyItems = useMemo(() => {
    if (!items || !tabs) return false;
    return Object.values(items).some(
      /* istanbul ignore next */
      (tabItems) => tabItems && tabItems.length > 0,
    );
  }, [items, tabs]);

  // Filter tabs to only include those with items
  const visibleTabs = useMemo(() => {
    if (!tabs || !items) return [];
    return tabs.filter((tab) => {
      const tabItems = items[tab.key];
      /* istanbul ignore next */
      return tabItems && tabItems.length > 0;
    });
  }, [tabs, items]);

  // Internal state for active tab - initialize with first visible tab if available
  const [activeTabId, setActiveTabId] = useState<string>(
    visibleTabs[0]?.id || "",
  );

  // Set active tab when needed - maintains the reactive behavior from before
  useEffect(() => {
    if (!activeTabId && visibleTabs.length > 0) {
      /* istanbul ignore next */
      setActiveTabId(visibleTabs[0]?.id || "");
    }
  }, [activeTabId, visibleTabs]);

  // Use active tab from visibleTabs (tabs with items)
  const activeTab = useMemo(
    () => visibleTabs?.find((tab) => tab.id === activeTabId),
    [visibleTabs, activeTabId],
  );

  // Get items for the active tab using the tab's key
  const activeItems = useMemo(() => {
    /* istanbul ignore next */
    return activeTab ? items?.[activeTab.key] || [] : [];
  }, [items, activeTab]);

  // Reset active tab if current tab is no longer visible (simple logic)
  useEffect(() => {
    // If current active tab is not in visibleTabs, reset to first visible tab
    if (
      activeTabId &&
      !visibleTabs.some((tab) => tab.id === activeTabId) &&
      visibleTabs.length > 0
    ) {
      setActiveTabId(visibleTabs[0].id);
    }
  }, [activeTabId, visibleTabs]);

  // Handle tab click - update internal state and trigger callbacks
  const handleTabClick = useCallback(
    (tabId: string, tab: DynamicTab) => {
      setActiveTabId(tabId);
      onChipClick?.(tabId, tab);
    },
    [onChipClick],
  );

  // Handle primary button click - use both direct prop and actions
  const handlePrimaryButtonClick = useCallback(() => {
    onPrimaryCtaClick?.();
  }, [onPrimaryCtaClick]);

  // Handle item click - similar to grid component pattern
  const handleItemClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, item: DynamicTabbedSliderItem) => {
      onItemClick?.(e, item);
    },
    [onItemClick],
  );

  // Early return if no items exist
  if (!hasAnyItems) {
    return null;
  }

  // Early return if no visible tabs
  if (visibleTabs.length === 0) {
    return null;
  }

  return (
    <section
      className={widgetContainerClass({
        theme: theme as "light" | "dark",
        addExtraPadding: configuration?.addExtraPadding,
      })}
      style={{ backgroundColor }}
    >
      {/* Header Section using LineTitle */}
      {/* istanbul ignore next */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle widgetHeader={widgetHeader} mode={theme as Mode} />
        </div>
      )}

      {/* Tab Navigation using Chips */}
      {visibleTabs && visibleTabs.length > 1 && (
        <div className="flex gap-80 mb-40 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden -m-80 p-80">
          {visibleTabs.map((tab) => (
            <Chip
              key={tab.id}
              id={tab.id}
              label={tab.label}
              active={activeTabId === tab.id}
              onChipClick={() => handleTabClick(tab.id, tab)}
              size="large"
            />
          ))}
        </div>
      )}

      {/* Content Section using Slider */}
      {activeItems && activeItems.length > 0 && (
        <Slider
          key={activeTabId}
          cardsPerView={cardsPerView}
          gap={pxToRem(gap)}
          edgeGap="0.75rem"
          onView={(i) => onView?.(activeItems[i], i)}
        >
          {activeItems.map((item) => (
            <CarCard
              key={item.appointmentId}
              {...item}
              wishlisted={
                /* istanbul ignore next */
                isWishlistedCar?.(item.appointmentId) || false
              }
              onWishlist={() => {
                onWishlist?.(item);
              }}
              onCardClick={(e) =>
                handleItemClick(
                  e as unknown as React.MouseEvent<HTMLDivElement>,
                  item,
                )
              }
              ImageLoader={ImageLoader}
              theme={theme === "dark" ? "dark" : "light"}
            />
          ))}
        </Slider>
      )}

      {/* Bottom CTA using Button */}

      {cta?.text && (
        <div className={buttonWrapperClass({ spacing: "top" })}>
          <Button
            cta={{
              ...cta,
              text: /* istanbul ignore next */ cta.text || "",
              variant:
                themeType === "default"
                  ? cta?.variant || "primary"
                  : configuration?.theme === "dark"
                    ? "white"
                    : "primary",
              size: "medium",
            }}
            onClick={handlePrimaryButtonClick}
          />
        </div>
      )}
    </section>
  );
};

// Re-export types for convenience
export type {
  DynamicTabbedSliderConfiguration,
  DynamicTabbedSliderCTA,
  DynamicTabbedSliderHeader,
  DynamicTabbedSliderItem,
  DynamicTabbedSliderProps,
} from "./types";

export default DynamicTabbedSlider;
