import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import { cn } from "@/utils/cn";
import { useRotatingSliderLogic } from "@/utils/use-rotating-slider-logic";
import NavigationArrow from "@cspl/navigation-arrow";
import type { ButtonCTA } from "@cspl/button";
import Button from "@cspl/button";
import PaginationDots from "@cspl/pagination-dots";
import { Modes, type Mode } from "@/utils/mode";

export interface StoryItem {
  id: string;
  media: {
    url?: string;
    fallbackUrl?: string;
    alt?: string;
    type?: "image" | "video";
    videoUrl?: string;
    id: string;
    lazy?: boolean;
    thumbnailUrl?: string;
  };
  videoUrls?: string | string[];
  redirection?: {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
  } & Record<string, unknown>;
  title?: {
    text: string;
    properties?: {
      characterLimit?: number;
      lineLimit?: number;
    };
  };
  subTitle?: {
    text: string;
    properties?: {
      characterLimit?: number;
      lineLimit?: number;
    };
  };
  description?: {
    text: string;
    properties?: {
      characterLimit?: number;
      lineLimit?: number;
    };
  };
  tag?: {
    text: string;
    properties?: {
      characterLimit?: number;
      lineLimit?: number;
    };
  };
}

export interface InlineStoryDesktopProps {
  items: StoryItem[];
  className?: string;
  cta?: ButtonCTA;
  theme?: Mode;
  cardSize?: number;
  onItemClick?: (item: StoryItem, index: number) => void;
  onIndexChange?: (index: number) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  autoPlay?: boolean;
  showDots?: boolean;
}

const IMAGE_DURATION_MS = 10000; // 10 seconds for image stories
const TRANSITION_DURATION_MS = 500;

const InlineStoryDesktop: React.FC<InlineStoryDesktopProps> = ({
  items,
  className,
  cta,
  theme = Modes.Light,
  cardSize: baseCardSize = 404,
  onItemClick,
  onIndexChange,
  ImageLoader,
  autoPlay = true,
  showDots = true,
}) => {
  // Hidden element to read responsive size from Tailwind classes
  const sizeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());
  const videoProgressRef = useRef<Map<number, number>>(new Map());
  const imageStartTimeRef = useRef<number | null>(null);
  const imageTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  const [dragOffset, setDragOffset] = useState(0);
  // Separate progress state for videos and images
  const [videoProgressMap, setVideoProgressMap] = useState<Map<number, number>>(
    new Map(),
  );
  const [imageProgressMap, setImageProgressMap] = useState<Map<number, number>>(
    new Map(),
  );
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  // Read card size from hidden element with Tailwind responsive width
  const [cardSize, setCardSize] = useState(baseCardSize);

  useEffect(() => {
    const updateSize = () => {
      if (sizeRef.current) {
        const computedSize = sizeRef.current.offsetWidth;
        if (computedSize > 0) {
          setCardSize(computedSize);
        }
      }
    };

    updateSize();

    // Use ResizeObserver for efficient updates
    if (typeof ResizeObserver !== "undefined" && sizeRef.current) {
      const observer = new ResizeObserver(updateSize);
      observer.observe(sizeRef.current);
      return () => observer.disconnect();
    }

    // Fallback to window resize
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Determine layout: 3-view for ≤4 items, 5-view for >4 items
  const useFiveViewLayout = items.length > 4;
  const visibilityThreshold = useFiveViewLayout ? 2 : 1;

  // Memoize onIndexChange to avoid unnecessary resets
  const handleIndexChange = useCallback(
    (newIndex: number) => {
      onIndexChange?.(newIndex);
      imageStartTimeRef.current = null;
    },
    [onIndexChange],
  );

  // Use the shared rotating slider logic for infinite carousel behavior
  const sliderLogic = useRotatingSliderLogic({
    itemCount: items.length,
    initialIndex: 0,
    loop: true,
    disableScaling: false,
    baseSpacing: 100, // Not used, we calculate our own
    slideGap: 0,
    onIndexChange: handleIndexChange,
  });

  const {
    activeIndex,
    isAnimating: isSliderAnimating,
    setIsAnimating: setSliderIsAnimating,
    next: sliderNext,
    prev: sliderPrev,
    goTo: sliderGoTo,
  } = sliderLogic;
  const activeItem = items[activeIndex];
  // Determine if active item is an image (no videoUrl and not explicitly a video)
  const isActiveImageStory =
    activeItem &&
    !activeItem?.media?.videoUrl &&
    activeItem?.media?.type !== "video";
  const isActiveVideoStory =
    activeItem?.media?.type === "video" || Boolean(activeItem?.media?.videoUrl);

  // Scale values for 5-item view (matching Figma specs)
  const SIDE_CARD_SCALE = 0.742; // Scale for ±1 position cards
  const OUTER_CARD_SCALE = 0.62; // Scale for ±2 position cards

  // 3-view layout: inactive cards are 75% of active card size
  const THREE_VIEW_SIDE_CARD_SCALE = 0.75;

  // Translate factor relative to cardSize; controls horizontal positioning
  const THREE_VIEW_SIDE_TRANSLATE_FACTOR = 0.75;

  // Infinite carousel: Create render items with duplicates for seamless transitions
  // We need to render enough copies to cover: visible items + buffer items on both sides
  const renderItems = useMemo(() => {
    const itemCount = items.length;
    if (itemCount === 0) return [];
    const renderThreshold = visibilityThreshold + 1; // Buffer for transitions

    // Create virtual items for all positions
    const virtualItems: Array<{
      item: StoryItem;
      originalIndex: number;
      renderKey: string;
      virtualPosition: number;
    }> = [];

    // Generate items for all needed positions relative to activeIndex
    for (
      let offset = -renderThreshold - 1;
      offset <= renderThreshold + 1;
      offset++
    ) {
      const originalIndex = (activeIndex + offset + itemCount) % itemCount;
      const item = items[originalIndex];
      if (!item) continue;

      virtualItems.push({
        item,
        originalIndex,
        renderKey: `${item.id}-pos-${offset}`,
        virtualPosition: offset,
      });
    }

    return virtualItems;
  }, [items, activeIndex, visibilityThreshold]);

  // Navigation handlers with animation for seamless carousel feel
  const navHandler = useCallback(
    (dir: "next" | "prev") => {
      if (isSliderAnimating) return;

      setSliderIsAnimating(true);
      setIsPlaying(false);

      // Reset progress for current item immediately
      if (imageTimerRef.current) {
        window.clearInterval(imageTimerRef.current);
        imageTimerRef.current = null;
      }
      setVideoProgressMap((prev) => {
        const newMap = new Map(prev);
        newMap.set(activeIndex, 0);
        return newMap;
      });
      setImageProgressMap((prev) => {
        const newMap = new Map(prev);
        newMap.set(activeIndex, 0);
        return newMap;
      });

      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }

      // Start the sliding animation by setting dragOffset
      setDragOffset(dir === "next" ? -1 : 1);

      // After animation completes, update the active index and reset
      switchTimerRef.current = window.setTimeout(() => {
        if (dir === "next") {
          sliderNext();
        } else {
          sliderPrev();
        }
        setDragOffset(0);
        setSliderIsAnimating(false);
        setIsPlaying(autoPlay);
      }, TRANSITION_DURATION_MS);
    },
    [
      isSliderAnimating,
      setSliderIsAnimating,
      sliderNext,
      sliderPrev,
      autoPlay,
      activeIndex,
    ],
  );

  // Navigate to specific slide - used for dot clicks AND card clicks
  const goToSlide = useCallback(
    (index: number) => {
      if (isSliderAnimating) return;
      const diff = index - activeIndex;
      if (diff === 0) return;
      setIsPlaying(false);
      setSliderIsAnimating(true);

      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }

      // Calculate the visual offset (where the card currently is in the carousel)
      // This handles wrapping correctly for infinite carousel
      const itemCount = items.length;
      let visualOffset = diff;

      // Normalize to shortest path (-itemCount/2 to +itemCount/2)
      if (visualOffset > itemCount / 2) {
        visualOffset -= itemCount;
      } else if (visualOffset < -itemCount / 2) {
        visualOffset += itemCount;
      }

      // Visual offset tells us where the card is:
      // Negative offset = card is on the LEFT, should slide RIGHT to center (like "prev" arrow)
      // Positive offset = card is on the RIGHT, should slide LEFT to center (like "next" arrow)
      const direction = visualOffset < 0 ? "prev" : "next";
      setDragOffset(direction === "next" ? -1 : 1);

      // After animation completes, update the active index and reset
      switchTimerRef.current = window.setTimeout(() => {
        sliderGoTo(index);
        setDragOffset(0);
        setSliderIsAnimating(false);
        setIsPlaying(autoPlay);
      }, TRANSITION_DURATION_MS);
    },
    [
      isSliderAnimating,
      setSliderIsAnimating,
      sliderGoTo,
      autoPlay,
      items.length,
      activeIndex,
    ],
  );

  // Handle card click - make it active
  const handleCardClick = useCallback(
    (item: StoryItem, index: number) => {
      if (index === activeIndex) {
        // Already active, trigger onItemClick callback
        onItemClick?.(item, index);
      } else {
        // Navigate to this card
        goToSlide(index);
      }
    },
    [activeIndex, goToSlide, onItemClick],
  );

  // Store video ref
  const setVideoRef = useCallback(
    (index: number, element: HTMLVideoElement | null) => {
      if (element) {
        videoRefs.current.set(index, element);
      } else {
        videoRefs.current.delete(index);
      }
    },
    [],
  );

  // Video progress handler - updates videoProgressMap
  const handleTimeUpdate = useCallback((index: number) => {
    const video = videoRefs.current.get(index);
    if (!video || !video.duration) return;

    const fraction = video.currentTime / video.duration;
    videoProgressRef.current.set(index, fraction);

    setVideoProgressMap((prev) => {
      const newMap = new Map(prev);
      newMap.set(index, fraction);
      return newMap;
    });
  }, []);

  const handleVideoEnded = useCallback(
    (index: number) => {
      if (index === activeIndex) {
        navHandler("next");
      }
    },
    [activeIndex, navHandler],
  );

  // Video playback control and progress reset
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (index === activeIndex) {
        // Active video: play it
        if (autoPlay && isPlaying && isActiveVideoStory) {
          video.play().catch((err) => {
            console.log("=>video autoplay blocked", err);
          });
        }
      } else {
        video.pause();
        video.currentTime = 0;
        videoProgressRef.current.set(index, 0);
        setVideoProgressMap((prev) => {
          const newMap = new Map(prev);
          newMap.set(index, 0);
          return newMap;
        });
      }
    });
  }, [activeIndex, autoPlay, isPlaying, isActiveVideoStory]);

  // Reset image progress for non-active items
  useEffect(() => {
    items.forEach((item, index) => {
      if (index !== activeIndex) {
        const isImageItem =
          !item.media?.videoUrl && item.media?.type !== "video";
        if (isImageItem) {
          setImageProgressMap((prev) => {
            const currentVal = prev.get(index);
            if (currentVal === 0) return prev; // Skip if already 0
            const newMap = new Map(prev);
            newMap.set(index, 0);
            return newMap;
          });
        }
      }
    });
  }, [activeIndex, items]);

  // Image story progress animation - completely separate from video
  useEffect(() => {
    // Only run for active image stories
    if (!isActiveImageStory || !isPlaying) {
      if (imageTimerRef.current) {
        window.clearInterval(imageTimerRef.current);
        imageTimerRef.current = null;
      }
      imageStartTimeRef.current = null;
      return;
    }

    // Capture the current active index to avoid stale closure
    const currentActiveIndex = activeIndex;
    imageStartTimeRef.current = performance.now();
    setImageProgressMap((prev) => {
      const newMap = new Map(prev);
      newMap.set(currentActiveIndex, 0);
      return newMap;
    });

    if (imageTimerRef.current) {
      window.clearInterval(imageTimerRef.current);
      imageTimerRef.current = null;
    }

    const tick = () => {
      const now = performance.now();
      const start = imageStartTimeRef.current ?? now;
      const elapsed = now - start;
      const fraction = Math.max(0, Math.min(1, elapsed / IMAGE_DURATION_MS));

      // Update image progress for the captured active index
      setImageProgressMap((prev) => {
        const newMap = new Map(prev);
        newMap.set(currentActiveIndex, fraction);
        return newMap;
      });

      if (fraction >= 1) {
        if (imageTimerRef.current) {
          window.clearInterval(imageTimerRef.current);
          imageTimerRef.current = null;
        }
        imageStartTimeRef.current = null;
        navHandler("next");
        return;
      }
    };
    imageTimerRef.current = window.setInterval(tick, 50);

    return () => {
      if (imageTimerRef.current) {
        window.clearInterval(imageTimerRef.current);
        imageTimerRef.current = null;
      }
    };
  }, [isActiveImageStory, isPlaying, activeIndex, navHandler]);

  // Progress bar overlay style
  const progressBarOverlayStyle = useMemo(
    () => ({
      background:
        "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 100%)",
    }),
    [],
  );

  // Content overlay style (gradient from bottom)
  const contentOverlayStyle = useMemo(
    () => ({
      background:
        "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.64) 45%, rgba(0,0,0,1) 100%)",
    }),
    [],
  );

  // Cleanup on unmount
  useEffect(() => {
    const currentVideoRefs = videoRefs.current;
    const currentProgressRef = videoProgressRef.current;
    return () => {
      currentVideoRefs.clear();
      currentProgressRef.clear();
      if (imageTimerRef.current) {
        window.clearInterval(imageTimerRef.current);
        imageTimerRef.current = null;
      }
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  if (items.length === 0) return null;

  const showArrows = items.length > 1;

  // Container width based on card positions
  // For 5-view: main card + immediate cards (50% each) + outer cards (~40% visible each)
  const containerWidth = useFiveViewLayout
    ? cardSize +
      cardSize * SIDE_CARD_SCALE * 0.9 * 2 +
      cardSize * OUTER_CARD_SCALE * 0.4 * 2 +
      20 // 5-view with outer cards more visible
    : cardSize *
        (2 * THREE_VIEW_SIDE_TRANSLATE_FACTOR + THREE_VIEW_SIDE_CARD_SCALE) +
      20; // 3-view: side cards almost full (95%) with tiny overlap

  const navArrowGap = 28;

  return (
    <div className={cn("w-full", className)}>
      <div
        className="relative w-full flex items-center justify-center"
        style={{ gap: `${navArrowGap}px` }}
      >
        {/* Hidden element for responsive card size - Tailwind handles breakpoints */}
        <div
          ref={sizeRef}
          className="absolute invisible pointer-events-none w-70 md:w-70 min-[9000]:w-85 lg:w-101"
          aria-hidden="true"
        />

        {/* Left gradient overlay - visible only on md breakpoint */}
        {showArrows && (
          <div
            className="hidden md:block lg:hidden absolute left-0 top-0 bottom-0 w-24 z-50 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)",
            }}
          />
        )}

        {/* Left Navigation Arrow - at viewport edge on md, flex on lg+ */}
        {showArrows && (
          <div
            className="shrink-0 z-40 self-center md:absolute md:left-3 lg:static"
            style={{ height: `${cardSize}px` }}
          >
            <NavigationArrow
              direction="left"
              onClick={() => navHandler("prev")}
              theme={theme}
              showShadow
              className="w-14"
            />
          </div>
        )}

        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="relative overflow-visible mx-auto z-20"
          style={{
            width: `${containerWidth}px`,
            height: `${cardSize}px`,
            touchAction: "pan-y",
            userSelect: "none",
          }}
        >
          {renderItems.map((virtualItem) => {
            const { item, originalIndex, renderKey, virtualPosition } =
              virtualItem;

            // Calculate position with dragOffset applied
            const raw = virtualPosition + dragOffset;
            const abs = Math.abs(raw);

            // Render threshold: include extra cards for animation transitions
            const renderThreshold = visibilityThreshold + 1;

            // Skip items beyond render threshold
            if (abs > renderThreshold + 0.5) {
              return null;
            }

            // Visibility threshold for actual display
            const isVisible = abs <= visibilityThreshold + 0.5;
            const isActiveItem = originalIndex === activeIndex;

            // Calculate styles based on virtual position
            const scaleX = (() => {
              if (abs === 0) return 1;
              if (abs === 1) {
                return useFiveViewLayout
                  ? SIDE_CARD_SCALE
                  : THREE_VIEW_SIDE_CARD_SCALE;
              }
              return OUTER_CARD_SCALE;
            })();

            // Always use uniform scaling to prevent stretching during transitions
            const scaleY = scaleX;

            const direction = raw >= 0 ? 1 : -1;
            let translateX = 0;

            if (abs === 1) {
              translateX = useFiveViewLayout
                ? direction * (cardSize / 2)
                : direction * (cardSize * THREE_VIEW_SIDE_TRANSLATE_FACTOR);
            } else if (abs === 2) {
              if (useFiveViewLayout) {
                const immediateScaledWidth = cardSize * SIDE_CARD_SCALE;
                translateX =
                  direction * (cardSize / 2 + immediateScaledWidth * 0.45);
              } else {
                translateX =
                  direction * (cardSize * THREE_VIEW_SIDE_TRANSLATE_FACTOR);
              }
            }

            const zIndex = 50 - abs * 10;

            // Opacity: smooth interpolation based on distance from center
            // Active (abs=0): 1.0, Side (abs=1): 0.7, Edge (abs=threshold): 0.5, Beyond: 0
            // This creates smooth transitions during drag/animation
            const opacity = (() => {
              if (abs > visibilityThreshold + 0.5) return 0; // Fully hidden
              if (abs <= visibilityThreshold) {
                // Interpolate: 1.0 at center, 0.7 at abs=1, 0.5 at threshold
                const opacityRange = 0.5; // 1.0 - 0.5 = range of 0.5
                return Math.max(
                  0.5,
                  1 - (abs * opacityRange) / visibilityThreshold,
                );
              }
              // Fade out between threshold and threshold+0.5
              const fadeProgress = (abs - visibilityThreshold) / 0.5;
              return Math.max(0, 0.5 * (1 - fadeProgress));
            })();

            const itemStyle: React.CSSProperties = {
              transform: `translateX(calc(-50% + ${translateX}px))`,
              transformOrigin: "center center",
              zIndex,
              opacity,
              willChange: "transform",
              backfaceVisibility: "hidden",
              cursor: "pointer",
              pointerEvents: isVisible ? "auto" : "none",
              ["--inline-story-scale-x" as unknown as keyof React.CSSProperties]:
                scaleX,
              ["--inline-story-scale-y" as unknown as keyof React.CSSProperties]:
                scaleY,
            };

            const videoUrl = item.media?.videoUrl || item.media?.url || "";
            const thumbnailUrl =
              item.media?.thumbnailUrl ||
              item.media?.fallbackUrl ||
              item.media?.url ||
              "";
            const isVideoItem =
              item.media?.type === "video" || Boolean(item.media?.videoUrl);
            // Use separate progress maps for videos and images
            const videoProgress = videoProgressMap.get(originalIndex) || 0;
            const imageProgress = imageProgressMap.get(originalIndex) || 0;

            return (
              <div
                key={renderKey}
                className="absolute top-0 left-1/2 will-change-transform transform-gpu transition-all duration-500 ease-out"
                style={{
                  ...itemStyle,
                  width: `${cardSize}px`,
                  height: `${cardSize}px`,
                  // Use the interpolated opacity from itemStyle for smooth transitions
                }}
                onClick={() => handleCardClick(item, originalIndex)}
              >
                {/* Card Content - Each card has a video */}
                <div
                  className={cn(
                    "relative w-full h-full rounded-3xl overflow-hidden bg-neutral-900 object-cover will-change-transform transform-gpu transition-transform duration-500 ease-out",
                  )}
                  style={{
                    transform:
                      "scaleX(var(--inline-story-scale-x)) scaleY(var(--inline-story-scale-y))",
                    transformOrigin: "center center",
                  }}
                >
                  {/* Video element for this card */}
                  {isVideoItem ? (
                    <video
                      ref={(el) => setVideoRef(originalIndex, el)}
                      src={videoUrl}
                      className="w-full h-full object-cover"
                      style={{
                        // Show thumbnail as background while video loads
                        backgroundImage: thumbnailUrl
                          ? `url(${thumbnailUrl})`
                          : undefined,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                      onTimeUpdate={() => handleTimeUpdate(originalIndex)}
                      onEnded={() => handleVideoEnded(originalIndex)}
                      muted
                      playsInline
                      preload="auto"
                      poster={thumbnailUrl}
                    />
                  ) : (
                    // Image story
                    <>
                      {ImageLoader ? (
                        <ImageLoader
                          src={item.media?.url || item.media?.fallbackUrl || ""}
                          alt={item.media?.alt || ""}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={item.media?.url || item.media?.fallbackUrl || ""}
                          alt={item.media?.alt || ""}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      )}
                    </>
                  )}

                  {/* Progress Bar for active card only */}
                  {isActiveItem && (
                    <div
                      className="absolute top-0 left-0 right-0 z-20 px-3 pt-3"
                      style={progressBarOverlayStyle}
                    >
                      <div className="w-full h-1 rounded-full overflow-hidden bg-white-alpha-40">
                        {isVideoItem ? (
                          <div
                            className="h-full bg-white-500 rounded-full"
                            style={{
                              width: `${videoProgress * 100}%`,
                              transition: "width 250ms linear",
                            }}
                          />
                        ) : (
                          <div
                            className="h-full bg-white-500 rounded-full"
                            style={{
                              width: `${imageProgress * 100}%`,
                              transition: "width 50ms linear",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Content overlay - only on active */}
                  {isActiveItem && (
                    <div
                      className="absolute left-0 right-0 bottom-0 pt-7 px-3 pb-4 z-5"
                      style={contentOverlayStyle}
                    >
                      {item.title?.text && (
                        <p className="text-fs-170 text-white font-semibold">
                          {item.title.text}
                        </p>
                      )}
                      {item.description?.text && (
                        <p className="text-fs-150 text-white font-regular">
                          {item.description.text}
                        </p>
                      )}
                      {cta && (
                        <div className="mt-3">
                          <Button cta={cta} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right gradient overlay - visible only on md breakpoint */}
        {showArrows && (
          <div
            className="hidden md:block lg:hidden absolute right-0 top-0 bottom-0 w-24 z-50 pointer-events-none"
            style={{
              background:
                "linear-gradient(to left, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)",
            }}
          />
        )}

        {/* Right Navigation Arrow - at viewport edge on md, flex on lg+ */}
        {showArrows && (
          <div
            className="shrink-0 z-40 self-center md:absolute md:right-3 lg:static"
            style={{ height: `${cardSize}px` }}
          >
            <NavigationArrow
              direction="right"
              onClick={() => navHandler("next")}
              theme={theme}
              showShadow
              className="w-14"
            />
          </div>
        )}
      </div>

      {showDots && items.length > 1 && (
        <div className="mt-12 flex justify-center">
          <PaginationDots
            total={items.length}
            current={activeIndex}
            onDotClick={goToSlide}
            theme={theme}
          />
        </div>
      )}
    </div>
  );
};

export default InlineStoryDesktop;
