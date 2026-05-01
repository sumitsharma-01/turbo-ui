import Button from "@cspl/button";
import CarCardV4 from "@cspl/car-card-v4";
import ShowroomCard from "@cspl/showroom-card";
import VideoCard from "@cspl/video-card";
import BlogCard from "@cspl/blog-card";
import type { BlogCardProps } from "@cspl/blog-card";
import { TestimonialCard } from "@cspl/testimonial";
import FeedbackCard from "@cspl/feedback-card";
import Chip from "@cspl/chip";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

const LazyVideoPlayer = React.lazy(() => import("@cspl/video-player"));

import { pxToRem } from "@/packages/theme/src";
import { Modes, type Mode } from "@/utils/mode";
import {
  widgetContainerClass,
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import {
  type DynamicTab,
  type DynamicTabbedCardSliderItem,
  type DynamicTabbedCardSliderProps,
  type DynamicTabbedCardSliderCarItem,
  type DynamicTabbedCardSliderShowroomItem,
  type DynamicTabbedCardSliderVideoItem,
  type DynamicTabbedCardSliderTestimonialItem,
  type DynamicTabbedCardSliderBlogItem,
  type DynamicTabbedCardSliderFeedbackCardItem,
  CardTypeEnum,
  type DynamicShowroomSliderProps,
  type DynamicVideoSliderProps,
  type DynamicTestimonialSliderProps,
  type DynamicBlogSliderProps,
  type DynamicCarSliderProps,
  type DynamicFeedbackCardSliderProps,
} from "./types";

const DynamicTabbedCardSlider: React.FC<DynamicTabbedCardSliderProps> = (
  props,
) => {
  const {
    widgetHeader,
    tabs,
    cta,
    configuration,
    ImageLoader,
    onItemClick,
    onChipClick,
    onPrimaryCtaClick,
    onView,
    themeType = "custom",
    type = CardTypeEnum.Car,
  } = props;
  // Configuration values with defaults
  const {
    theme = Modes.Light,
    backgroundColor,
    cardsPerView = 1.2,
    gap = 12,
    aspectRatioValue,
    showControls = true,
    cardSize = "small",
    showSideNavigation = true,
  } = configuration ?? {};

  // State for video player modal
  const [selectedVideo, setSelectedVideo] = useState<{
    src: string;
    title: string;
    description: string;
    index?: number;
  } | null>(null);

  // Check if there are any items at all - if not, don't render the component
  const hasAnyItems = useMemo(() => {
    if (!tabs) return false;
    return tabs.some((tab) => tab.items && tab.items.length > 0);
  }, [tabs]);

  // Filter tabs to only include those with items
  const visibleTabs = useMemo(() => {
    if (!tabs) return [];
    return tabs.filter((tab) => tab.items && tab.items.length > 0);
  }, [tabs]);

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

  // Get items for the active tab
  const activeItems = useMemo(() => {
    return activeTab?.items || [];
  }, [activeTab]);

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
    (tabId: string, tab: DynamicTab<DynamicTabbedCardSliderItem>) => {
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
    (
      e: React.MouseEvent<HTMLDivElement>,
      item: DynamicTabbedCardSliderItem,
    ) => {
      onItemClick?.(e, item);
    },
    [onItemClick],
  );

  // Early return if no items exist
  if (!hasAnyItems) {
    return null;
  }

  /* istanbul ignore next */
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
        <div className="mb-40 -m-80 p-80 md:mb-100 md:py-140">
          <Slider
            cardsPerView={24}
            gap={pxToRem(12)}
            controls={{
              showControls: showSideNavigation,
              showGradient: showSideNavigation,
              leftIcon: showSideNavigation ? (
                <i className="chevron-right-outline text-xl ml-[-12px] rotate-180 rounded-full bg-white-500 p-2 shadow-md" />
              ) : undefined,
              rightIcon: showSideNavigation ? (
                <i className="chevron-right-outline text-xl mr-[-12px] rounded-full bg-white-500 p-2 shadow-md" />
              ) : undefined,
            }}
          >
            {visibleTabs.map((tab) => (
              <Chip
                key={tab.id}
                id={tab.id}
                label={tab.text}
                active={activeTabId === tab.id}
                onChipClick={() => handleTabClick(tab.id, tab)}
                size="large"
              />
            ))}
          </Slider>
        </div>
      )}

      {/* Content Section using Slider with carousel behavior */}
      {activeItems && activeItems.length > 0 && (
        <Slider
          key={activeTabId}
          cardsPerView={cardsPerView}
          gap={pxToRem(gap)}
          edgeGap="0.75rem"
          slideBy={1}
          disableSnap={false}
          onView={(i) => onView?.(activeItems[i], i)}
          controls={{
            showControls: showControls,
            showGradient: showControls,
            showShadow: showControls,
          }}
          mode={theme === Modes.Dark ? Modes.Dark : Modes.Light}
        >
          {activeItems.map((item, index) => {
            const resolvedCardType =
              (item as DynamicTabbedCardSliderItem)?.cardType ?? type;
            switch (resolvedCardType) {
              case CardTypeEnum.Showroom: {
                const showroomItem =
                  item as DynamicTabbedCardSliderShowroomItem;
                const listProps = props as DynamicShowroomSliderProps;
                return (
                  <ShowroomCard
                    key={showroomItem.id}
                    {...showroomItem}
                    onItemClick={(e) =>
                      handleItemClick(
                        e as React.MouseEvent<HTMLDivElement>,
                        item,
                      )
                    }
                    onPrimaryCtaClick={(e) =>
                      listProps?.onShowroomPrimaryCtaClick?.(e, showroomItem)
                    }
                    onSecondaryCtaClick={(e) =>
                      listProps?.onShowroomSecondaryCtaClick?.(e, showroomItem)
                    }
                    onTertiaryCtaClick={(e) =>
                      listProps?.onShowroomTertiaryCtaClick?.(e, showroomItem)
                    }
                    ImageLoader={ImageLoader}
                    theme={theme === "dark" ? "dark" : "light"}
                    aspectRatio={aspectRatioValue}
                  />
                );
              }

              case CardTypeEnum.Video: {
                const videoItem = item as DynamicTabbedCardSliderVideoItem;
                const listProps = props as DynamicVideoSliderProps;
                const videoSrc = (videoItem.videoProps?.src as string) || "";
                return (
                  <VideoCard
                    key={videoItem.id}
                    {...videoItem}
                    aspectRatio={videoItem.aspectRatio || aspectRatioValue}
                    thumbnailIcon={
                      videoItem.thumbnailIcon || listProps?.thumbnailIcon
                    }
                    className={videoItem.className}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onItemClick?.(e, item);
                      setSelectedVideo({
                        index: index,
                        src: videoSrc,
                        title: videoItem.title || "",
                        description: videoItem.description || "",
                      });
                      listProps?.onFullScreenView?.(videoItem);
                    }}
                  />
                );
              }

              case CardTypeEnum.Testimonial: {
                const testimonialItem =
                  item as DynamicTabbedCardSliderTestimonialItem;
                const listProps = props as DynamicTestimonialSliderProps;
                return (
                  <TestimonialCard
                    key={testimonialItem.id}
                    item={testimonialItem}
                    showInitials={listProps?.showInitials}
                    onClick={(e) => handleItemClick(e, item)}
                    aspectRatio={
                      testimonialItem.aspectRatio || aspectRatioValue
                    }
                  />
                );
              }

              case CardTypeEnum.Blog: {
                const blogItem = item as DynamicTabbedCardSliderBlogItem;
                const listProps = props as DynamicBlogSliderProps;
                return (
                  <BlogCard
                    key={blogItem.id}
                    {...blogItem}
                    onClick={(e) => handleItemClick(e, item)}
                    aspectRatio={blogItem.aspectRatio || aspectRatioValue}
                    onVideoPlay={() => listProps?.onBlogVideoPlay?.(blogItem)}
                    ImageLoader={ImageLoader as BlogCardProps["ImageLoader"]}
                  />
                );
              }

              case CardTypeEnum.FeedbackCard: {
                const feedbackCardItem =
                  item as DynamicTabbedCardSliderFeedbackCardItem;
                const listProps = props as DynamicFeedbackCardSliderProps;
                return (
                  <FeedbackCard
                    key={feedbackCardItem.id}
                    properties={feedbackCardItem.properties}
                    configuration={{
                      theme: theme === Modes.Dark ? Modes.Dark : Modes.Light,
                      showDivider: listProps?.showDivider,
                    }}
                    cardClassName={
                      "h-55 md:h-65 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                    }
                    onBodyToggle={
                      listProps?.onBodyToggle
                        ? (isExpanded) =>
                            listProps.onBodyToggle?.(
                              isExpanded,
                              feedbackCardItem,
                            )
                        : undefined
                    }
                  />
                );
              }

              case CardTypeEnum.Car:
              default: {
                const carItem = item as DynamicTabbedCardSliderCarItem;
                const listProps = props as DynamicCarSliderProps;
                const itemKey =
                  carItem.id || carItem.appointmentId || `car-${index}`;

                return (
                  <CarCardV4
                    key={itemKey}
                    {...carItem}
                    cardSize={cardSize}
                    isWishlisted={
                      /* istanbul ignore next */
                      listProps?.isWishlistedCar?.(itemKey) ||
                      carItem.isWishlisted
                    }
                    onWishlistClick={() => {
                      listProps?.onWishlist?.(carItem);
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
                );
              }
            }
          })}
        </Slider>
      )}

      {/* Fullscreen Video Player - Rendered in Portal */}
      {selectedVideo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 bg-black h-screen w-screen"
            style={{
              zIndex: 9999,
              height: "100dvh",
              minHeight: "-webkit-fill-available",
            }}
          >
            <React.Suspense
              fallback={
                <div className="flex items-center justify-center h-full text-white">
                  Loading...
                </div>
              }
            >
              <LazyVideoPlayer
                src={selectedVideo.src}
                initialStoryIndex={selectedVideo.index}
                items={(activeItems as DynamicTabbedCardSliderVideoItem[]).map(
                  (item) => ({
                    title: item.title ? { text: item.title } : undefined,
                    description: item.description
                      ? { text: item.description }
                      : undefined,
                    media: item.videoProps.src
                      ? {
                          url: item.videoProps.src as string,
                          type: "video",
                          id: item.id || "",
                        }
                      : undefined,
                  }),
                )}
                description={selectedVideo.description}
                variant="fullscreen"
                type="video"
                onClose={() => setSelectedVideo(null)}
                onWatch={(item, lengthWatched) =>
                  (props as DynamicVideoSliderProps)?.onWatch?.(
                    item,
                    lengthWatched,
                  )
                }
                videoPlayerProps={{
                  playing: true,
                  controls: false,
                  muted: false,
                }}
              />
            </React.Suspense>
          </div>,
          document.body,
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
  DynamicTabbedCardSliderConfiguration,
  DynamicTabbedCardSliderCTA,
  DynamicTabbedCardSliderHeader,
  DynamicTabbedCardSliderItem,
  DynamicTabbedCardSliderProps,
} from "./types";

export default DynamicTabbedCardSlider;
