import Button, { type ButtonCTA } from "@cspl/button";
import CompactCarCard from "@cspl/compact-car-card";
import Chip from "@cspl/chip";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { pxToRem } from "@cspl/theme";
import type { Mode } from "@/utils/mode";
import {
  widgetContainerClass,
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import type {
  CarCardSliderTab,
  CarCardSliderItem,
  CarCardSliderProps,
} from "./types";

const CarCardSlider: React.FC<CarCardSliderProps> = ({
  widgetHeader,
  tabs,
  items,
  cta,
  configuration,
  isWishlistedCar,
  ImageLoader,
  onItemClick,
  onWishlistClick,
  onDiscountDataClick,
  onChipClick,
  onPrimaryCtaClick,
  onView,
  onCtaClick,
  showCta = false,
  isLoading = false,
  tabsVariant = "default",
}) => {
  const { theme = "light", backgroundColor, gap = 16 } = configuration ?? {};

  const hasAnyItems = useMemo(() => {
    if (!items || !tabs) return false;
    return Object.values(items).some(
      (tabItems) => tabItems && tabItems.length > 0,
    );
  }, [items, tabs]);

  const visibleTabs = useMemo(() => {
    if (!tabs || !items) return [];
    return tabs.filter((tab) => {
      const tabItems = items[tab.key];
      return tabItems && tabItems.length > 0;
    });
  }, [tabs, items]);

  const [activeTabId, setActiveTabId] = useState<string>(
    visibleTabs[0]?.id || "",
  );

  // Track which card indices have been scrolled into view for lazy rendering
  const viewedIndices = useRef<Set<number>>(new Set());
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    if (!activeTabId && visibleTabs.length > 0) {
      setActiveTabId(visibleTabs[0]?.id || "");
    }
  }, [activeTabId, visibleTabs]);

  const activeTab = useMemo(
    () => visibleTabs?.find((tab) => tab.id === activeTabId),
    [visibleTabs, activeTabId],
  );

  const activeItems = useMemo(
    () => (activeTab && items ? items[activeTab.key] : []),
    [items, activeTab],
  );

  useEffect(() => {
    if (
      activeTabId &&
      !visibleTabs.some((tab) => tab.id === activeTabId) &&
      visibleTabs.length > 0
    ) {
      viewedIndices.current = new Set();
      setActiveTabId(visibleTabs[0].id);
    }
  }, [activeTabId, visibleTabs]);

  const handleTabClick = useCallback(
    (tabId: string, tab: CarCardSliderTab) => {
      viewedIndices.current = new Set();
      setActiveTabId(tabId);
      onChipClick?.(tabId, tab);
    },
    [onChipClick],
  );

  const handlePrimaryButtonClick = useCallback(() => {
    onPrimaryCtaClick?.();
  }, [onPrimaryCtaClick]);

  const handleItemClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, item: CarCardSliderItem) => {
      onItemClick?.(e, item);
    },
    [onItemClick],
  );

  const handleCardView = useCallback(
    (index: number) => {
      if (!viewedIndices.current.has(index)) {
        viewedIndices.current.add(index);
        forceUpdate((c) => c + 1);
      }
      if (activeItems[index]) {
        onView?.(activeItems[index], index);
      }
    },
    [activeItems, onView],
  );

  const gapValue = pxToRem(gap);

  if (isLoading) {
    return (
      <section
        className={widgetContainerClass({
          theme: theme as "light" | "dark",
          addExtraPadding: configuration?.addExtraPadding,
        })}
        style={{ backgroundColor }}
      >
        {widgetHeader && Object.keys(widgetHeader)?.length && (
          <div className={lineTitleWrapperClass({ spacing: "normal" })}>
            <LineTitle widgetHeader={widgetHeader} mode={theme as Mode} />
          </div>
        )}

        {tabs && tabs.length > 1 && (
          <div className="flex gap-80 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden -m-120 p-120">
            {tabs.slice(0, 3).map((tab) => (
              <div
                key={tab.id}
                className="h-[2.25rem] w-[5rem] bg-slate-200 rounded-80 animate-pulse"
              />
            ))}
          </div>
        )}

        <Slider cardsPerView={10} gap={gapValue} edgeGap="0.75rem">
          {Array.from({ length: 5 }).map((_, index) => (
            <CompactCarCard
              key={`skeleton-${index}`}
              title=""
              year=""
              make=""
              model=""
              listingPrice={{ display: "" }}
              listingImage={{ url: "" }}
              isLoading={true}
              theme={"light"}
            />
          ))}
        </Slider>

        {cta?.text && (
          <div className={buttonWrapperClass({ spacing: "top" })}>
            <Button
              cta={{
                ...cta,
                text: cta.text,
                variant: configuration?.theme === "dark" ? "white" : "primary",
                size: "medium",
              }}
              onClick={handlePrimaryButtonClick}
            />
          </div>
        )}
      </section>
    );
  }

  if (!hasAnyItems || visibleTabs.length === 0) {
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
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle widgetHeader={widgetHeader} mode={theme as Mode} />
        </div>
      )}

      {visibleTabs.length > 1 && (
        <div className="flex gap-80 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden -m-120 p-120">
          {visibleTabs.map((tab) => (
            <Chip
              key={tab.id}
              id={tab.id}
              label={tab.label}
              active={activeTabId === tab.id}
              onChipClick={() => handleTabClick(tab.id, tab)}
              size="large"
              variant={tabsVariant}
              showBorder={tab?.showBorder ?? false}
            />
          ))}
        </div>
      )}

      {activeItems.length > 0 && (
        <Slider
          key={activeTabId}
          cardsPerView={10}
          gap={gapValue}
          edgeGap="0.75rem"
          viewThreshold={0}
          onView={handleCardView}
        >
          {activeItems.map((item, index) => (
            <CompactCarCard
              key={item.id}
              {...item}
              isWishlisted={isWishlistedCar?.(item.id) || false}
              onWishlistClick={() => {
                onWishlistClick?.(item);
              }}
              onCardClick={(e) => {
                handleItemClick(e as React.MouseEvent<HTMLDivElement>, item);
              }}
              onDiscountDataClick={onDiscountDataClick}
              ImageLoader={ImageLoader}
              theme={"light"}
              isLoading={!viewedIndices.current.has(index)}
              showCta={showCta}
              onCtaClick={(cta, ctaIndex) => {
                onCtaClick?.(item, cta, ctaIndex);
              }}
            />
          ))}
        </Slider>
      )}

      {cta?.text && (
        <div className={buttonWrapperClass({ spacing: "top" })}>
          <Button
            cta={{
              ...cta,
              text: cta.text,
              variant:
                (cta.variant?.toLowerCase() as ButtonCTA["variant"]) ??
                (configuration?.theme === "dark" ? "white" : "primary"),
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
  CarCardSliderConfiguration,
  CarCardSliderCTA,
  CarCardSliderHeader,
  CarCardSliderItem,
  CarCardSliderProps,
  CarCardSliderTab,
  CarCardSliderItems,
} from "./types";

export default CarCardSlider;
