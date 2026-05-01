import { pxToRem } from "@/packages/theme/src";
import { cn } from "@/utils/cn";
import {
  buttonWrapperClass,
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import Chip from "@cspl/chip";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import Tag from "@cspl/tag";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  descriptionClass,
  imageClass,
  overlayContainerClass,
  rootClass,
  titleClass,
} from "./styles";
import type {
  StaticTab,
  StaticTabbedSliderItem,
  StaticTabbedSliderProps,
} from "./types";

// Re-export types for convenience
export type {
  ChipImage,
  Media,
  Redirection,
  StaticTab,
  StaticTabbedSliderConfiguration,
  StaticTabbedSliderCTA,
  StaticTabbedSliderHeader,
  StaticTabbedSliderItem,
  StaticTabbedSliderItems,
  StaticTabbedSliderProps,
  TextField,
} from "./types";
export { StaticTabbedSlider };

export type TitleSize = "sm" | "md" | "xs";
export type DesktopSize = "sm" | "md" | "lg";

// Simple card component for individual items (following slider-grid pattern)
const StaticTabbedSliderCard: React.FC<{
  item: StaticTabbedSliderItem;
  onItemClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  textPlacement?: "inside" | "outside";
  itemTheme?: string;
  aspectRatio?: string;
  titleSize?: TitleSize;
  desktopSize?: DesktopSize;
  cardsPerView?: number;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}> = ({
  item,
  textPlacement,
  itemTheme,
  aspectRatio,
  titleSize,
  desktopSize,
  cardsPerView,
  ImageLoader,
  onItemClick,
}) => {
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      onItemClick?.(e as React.MouseEvent<HTMLDivElement>);
    },
    [onItemClick],
  );

  const deepLinkUrl =
    item.redirection?.action === "DEEP_LINK"
      ? ((item.redirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  const commonProps = React.useMemo(
    () => ({
      src: item.media?.url || "",
      alt: item.media?.alt || "",
      className: imageClass(),
      loading:
        item.media?.lazy === false ? ("eager" as const) : ("lazy" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (item.media?.fallbackUrl) {
          e.currentTarget.src = item.media.fallbackUrl;
        }
      },
    }),
    [item.media],
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  return (
    <Container
      className={cn(
        "relative w-full cursor-pointer block flex-1",
        "clickBlur",
        textPlacement === "outside" ? "flex flex-col" : "overflow-hidden",
      )}
      aria-label={item.media?.alt}
      href={deepLinkUrl || ""}
      onClick={handleClick}
    >
      {/* Image container with aspect ratio */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio }}>
        {imageElement}

        {/* Content overlay for inside placement */}
        {textPlacement === "inside" && (
          <div
            className={overlayContainerClass({
              largePadding: cardsPerView && cardsPerView < 3 ? true : false,
              textPlacement,
            })}
          >
            {/* Content - left side */}
            {/* Title */}
            <div className="flex justify-between w-full gap-40">
              <h3
                className={titleClass({
                  textPlacement: "inside",
                  itemTheme,
                  size: titleSize,
                  desktopSize,
                })}
              >
                {item.title?.text}
              </h3>

              {/* Tag - right side */}
              {item.tag?.text && (
                <div className="shrink-0 flex align-start">
                  <Tag mode="light" size="small">
                    {item.tag.text}
                  </Tag>
                </div>
              )}
            </div>

            {/* Description */}
            {item.description?.text && (
              <p
                className={descriptionClass({
                  textPlacement: "inside",
                  itemTheme,
                  size: titleSize,
                  desktopSize,
                })}
              >
                {item.description.text}
              </p>
            )}
          </div>
        )}

        {/* Tag overlay for outside placement - positioned like inside but only tag */}
        {textPlacement === "outside" && item.tag?.text && (
          <div
            className={overlayContainerClass({
              largePadding:
                /* istanbul ignore next */
                cardsPerView && cardsPerView < 3 ? true : false,
              textPlacement,
            })}
          >
            <div className="shrink-0 flex items-center">
              <Tag mode="light" size="small">
                {item.tag.text}
              </Tag>
            </div>
          </div>
        )}
      </div>

      {/* Content below image for outside placement */}
      {textPlacement === "outside" && (
        <>
          {/* Title */}
          <p
            className={titleClass({
              textPlacement: "outside",
              itemTheme,
              size: titleSize,
              desktopSize,
            })}
          >
            {item.title?.text}
          </p>

          {item.description?.text && (
            <p
              className={cn(
                descriptionClass({
                  textPlacement: "outside",
                  itemTheme,
                  size: titleSize,
                  desktopSize,
                }),
              )}
            >
              {item.description.text}
            </p>
          )}
        </>
      )}
    </Container>
  );
};

const StaticTabbedSlider: React.FC<StaticTabbedSliderProps> = ({
  widgetHeader,
  tabs,
  items,
  cta,
  configuration,
  ImageLoader,
  onItemClick,
  onPrimaryCtaClick,
  onChipClick,
  onView,
  themeType = "custom",
  showSideNavigation,
}) => {
  // Configuration values with defaults
  const {
    theme = "light",
    backgroundColor,
    cardsPerView = 2.5,
    gap = 16,
    aspectRatioValue = "16/9",
    textPlacement = "outside",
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
    /* istanbul ignore next */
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

  // Get items for the active tab using the tab's key (2D array like slider-grid)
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
    (tabId: string, tab: StaticTab) => {
      setActiveTabId(tabId);
      onChipClick?.(tabId, tab);
    },
    [onChipClick],
  );

  // Handle primary button click
  const handlePrimaryButtonClick = useCallback(() => {
    onPrimaryCtaClick?.();
  }, [onPrimaryCtaClick]);

  // Handle item click
  const handleItemClick = useCallback(
    (
      e: React.MouseEvent<HTMLDivElement>,
      item: StaticTabbedSliderItem,
      rowIndex: number,
      itemIndex: number,
    ) => {
      onItemClick?.(e, item, rowIndex, itemIndex);
    },
    [onItemClick],
  );

  // Handle view callback
  const handleView = useCallback(
    (columnIndex: number) => {
      // Get all items from column index across all rows
      /* istanbul ignore next */
      const columnItems =
        activeItems?.map((row) => row[columnIndex]).filter(Boolean) || [];
      /* istanbul ignore next */
      onView?.(columnItems, columnIndex);
    },
    [activeItems, onView],
  );

  // Mobile logic (original, unchanged)
  let titleSize: TitleSize = "sm";
  if (cardsPerView < 2) {
    titleSize = "xs";
  } else if (cardsPerView < 3) {
    titleSize = "md";
  }

  // Desktop logic (new)
  // Desktop: <4 - lg (28px), 4<=6 - md (20px), >6 - sm (16px)
  let desktopSize: DesktopSize = "sm";
  if (cardsPerView < 4) {
    desktopSize = "lg";
  } else if (cardsPerView <= 6) {
    desktopSize = "md";
  } else {
    desktopSize = "sm";
  }

  const gapValue = pxToRem(gap);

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
      className={cn(
        widgetContainerClass({
          theme: theme as "light" | "dark",
          addExtraPadding: configuration?.addExtraPadding,
          padding: "custom",
        }),
        "py-120",
        rootClass(),
      )}
      style={{ backgroundColor }}
    >
      {/* Header Section using LineTitle */}
      {/* istanbul ignore next */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle
            widgetHeader={widgetHeader}
            mode={theme as "light" | "dark"}
          />
        </div>
      )}

      {/* Tab Navigation using Chips */}
      {visibleTabs && visibleTabs.length > 1 && (
        <div className="flex gap-80 mb-40 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden -m-120 p-120">
          {visibleTabs.map((tab) => (
            <Chip
              key={tab.id}
              id={tab.id}
              label={tab.label}
              leadingIcon={tab.leadingImage?.url || tab.leadingIcon}
              trailingIcon={tab.trailingImage?.url || tab.trailingIcon}
              active={activeTabId === tab.id}
              onChipClick={() => handleTabClick(tab.id, tab)}
              size="large"
            />
          ))}
        </div>
      )}

      {/* Content Section using Slider - Grid Layout */}
      {activeItems && activeItems.length > 0 && (
        <div className="relative">
          <Slider
            key={activeTabId}
            cardsPerView={cardsPerView}
            gap={gapValue}
            edgeGap="0.75rem"
            onView={handleView}
            controls={{
              showControls: showSideNavigation,
              showGradient: showSideNavigation,
            }}
          >
            {/* Create vertical stacks for each slide position */}
            {Array.from({
              length:
                /* istanbul ignore next */
                activeItems
                  ? Math.max(...activeItems.map((row) => row.length))
                  : 0,
            }).map((_, slideIndex) => (
              <div
                key={slideIndex}
                className="flex flex-col w-full h-full"
                style={{ gap: gapValue }}
              >
                {activeItems?.map((rowItems, rowIndex) => {
                  const item = rowItems[slideIndex];
                  return item ? (
                    <div
                      key={`${rowIndex}-${item.id}`}
                      className="flex-1 w-full"
                    >
                      <StaticTabbedSliderCard
                        item={item}
                        onItemClick={(e) =>
                          handleItemClick(e, item, rowIndex, slideIndex)
                        }
                        textPlacement={textPlacement}
                        itemTheme={
                          configuration?.itemTheme ?? configuration?.theme
                        }
                        aspectRatio={aspectRatioValue}
                        titleSize={titleSize}
                        desktopSize={desktopSize}
                        cardsPerView={cardsPerView}
                        ImageLoader={ImageLoader}
                      />
                    </div>
                  ) : (
                    <div key={`${rowIndex}-empty`} className="flex-1 w-full" />
                  );
                })}
              </div>
            ))}
          </Slider>
        </div>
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

// Default export
export default StaticTabbedSlider;
