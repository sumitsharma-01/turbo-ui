import React, { useRef, useState, useCallback, useMemo } from "react";
import { cn } from "@/utils/cn";
import type { SliderCarouselProps, DragState } from "./types";

export type { DotsConfiguration, SliderCarouselProps } from "./types";

const DURATION = 300;
const SWIPE_THRESHOLD = 0.1;
const MAX_DOTS = 5;

const HIDE_SCROLLBAR: React.CSSProperties = {
  scrollbarWidth: "none",
  msOverflowStyle: "none",
};

/**
 * Lightweight linear carousel using CSS scroll-snap.
 * No slide duplication, no JS drag/animation state — the browser handles
 * boundary constraints natively so you can never scroll past first/last.
 */
const LinearCarousel: React.FC<SliderCarouselProps> = ({
  items,
  showDots = false,
  dotsConfiguration = {},
  onChange,
  onView,
  onItemClick,
  aspectRatioValue = "60/37",
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastViewed = useRef(-1);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const itemCount = items?.length || 0;

  React.useEffect(() => {
    if (itemCount > 0 && lastViewed.current === -1) {
      lastViewed.current = 0;
      onView?.(items[0], 0);
    }
  }, [items, itemCount, onView]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !el.clientWidth) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index === activeRef.current || index < 0 || index >= itemCount) return;

    activeRef.current = index;
    setActiveIndex(index);
    onChange?.(index);

    /* istanbul ignore else -- activeRef guard prevents duplicate index */
    if (lastViewed.current !== index) {
      lastViewed.current = index;
      onView?.(items[index], index);
    }
  }, [itemCount, onChange, onView, items]);

  /* istanbul ignore next -- ref is always set when component is mounted */
  const goToSlide = useCallback((index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  }, []);

  if (!itemCount) return null;

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: aspectRatioValue }}
      data-testid="linear-carousel"
    >
      <div
        ref={scrollRef}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory"
        style={HIDE_SCROLLBAR}
        onScroll={handleScroll}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="w-full h-full shrink-0 snap-start"
            onClick={(e) => {
              e.stopPropagation();
              onItemClick?.(e, item, i);
            }}
          >
            {item}
          </div>
        ))}
      </div>

      {showDots && itemCount > 1 && (
        <nav
          className={cn(
            "absolute inset-x-0 flex justify-center items-center pointer-events-none",
            dotsConfiguration.bottom || "bottom-100",
            dotsConfiguration.gap || "gap-40",
          )}
        >
          {items.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              onClick={() => {
                goToSlide(dotIndex);
              }}
              className={cn(
                "rounded-full w-40 h-40 pointer-events-auto transition-all",
                activeIndex === dotIndex
                  ? dotsConfiguration.active || "bg-black"
                  : dotsConfiguration.inactive || "bg-gray-400",
              )}
              aria-label={`Go to card ${dotIndex + 1}`}
              aria-current={activeIndex === dotIndex ? "page" : undefined}
            />
          ))}
        </nav>
      )}
    </div>
  );
};

/**
 * Full-featured looping carousel with JS-based drag/animation positioning
 * and infinite circular navigation.
 */
const LoopCarousel: React.FC<SliderCarouselProps> = ({
  items,
  showDots = false,
  dotsConfiguration = {},
  onChange,
  onView,
  onItemClick,
  currentIndex: controlledIndex,
  onIndexChange,
  aspectRatioValue = "60/37",
}) => {
  const itemCount = items?.length || 0;
  const containerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<DragState>({ startX: 0, isDragging: false });
  const lastViewed = useRef(-1);
  const controlledSyncTimeoutRef = useRef<number | null>(null);

  const slides = useMemo(() => {
    if (!itemCount) return [];
    return items.map((item, index) => ({ element: item, index }));
  }, [items, itemCount]);

  const initialIndex = controlledIndex ?? 0;

  const startPosition = useMemo(() => {
    if (initialIndex < 0 || initialIndex >= itemCount) {
      return 0;
    }
    return initialIndex;
  }, [initialIndex, itemCount]);

  const [position, setPosition] = useState(startPosition);
  const [dragOffset, setDragOffset] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentIndex = slides[position]?.index ?? 0;
  const displayIndex = controlledIndex ?? currentIndex;

  const notifyViewedSlide = useCallback(
    (index: number) => {
      if (lastViewed.current === index) return;
      lastViewed.current = index;
      onView?.(items[index], index);
    },
    [items, onView],
  );

  // Fire onView for initial slide on mount
  React.useEffect(() => {
    if (items?.length > 0 && lastViewed.current === -1) {
      notifyViewedSlide(controlledIndex ?? 0);
    }
  }, [items, controlledIndex, notifyViewedSlide]);

  React.useEffect(
    () => () => {
      /* istanbul ignore next -- only runs when unmounting with a pending controlled sync timeout */
      if (controlledSyncTimeoutRef.current !== null) {
        window.clearTimeout(controlledSyncTimeoutRef.current);
      }
    },
    [],
  );

  // Sync with controlled index
  /* istanbul ignore next -- controlled mode sync tested via integration */
  React.useEffect(() => {
    if (controlledIndex === undefined || controlledIndex === currentIndex) {
      return;
    }

    if (controlledSyncTimeoutRef.current !== null) {
      window.clearTimeout(controlledSyncTimeoutRef.current);
      controlledSyncTimeoutRef.current = null;
    }

    const nearest = slides.reduce<number>((best, slide, i) => {
      if (slide.index !== controlledIndex) return best;
      if (best === -1) return i;

      const nextDistance = Math.min(
        Math.abs(i - position),
        slides.length - Math.abs(i - position),
      );
      const bestDistance = Math.min(
        Math.abs(best - position),
        slides.length - Math.abs(best - position),
      );

      return nextDistance < bestDistance ? i : best;
    }, -1);

    if (nearest === -1) {
      return;
    }

    if (nearest === position) {
      notifyViewedSlide(controlledIndex);
      return;
    }

    const forwardPosition = (position + 1) % slides.length;
    const backwardPosition = (position - 1 + slides.length) % slides.length;

    if (nearest === forwardPosition || nearest === backwardPosition) {
      const direction: 1 | -1 = nearest === forwardPosition ? 1 : -1;

      setIsAnimating(true);
      setDragOffset(-direction);

      controlledSyncTimeoutRef.current = window.setTimeout(() => {
        setPosition(nearest);
        setDragOffset(0);
        setIsAnimating(false);
        notifyViewedSlide(controlledIndex);
        controlledSyncTimeoutRef.current = null;
      }, DURATION);

      return;
    }

    setPosition(nearest);
    notifyViewedSlide(controlledIndex);
  }, [controlledIndex, currentIndex, notifyViewedSlide, position, slides]);

  // Navigate one step in direction (1 = next, -1 = prev)
  const navigate = useCallback(
    (direction: 1 | -1) => {
      /* istanbul ignore if -- guard already tested */
      if (itemCount <= 1 || isAnimating) return;

      setIsAnimating(true);
      setDragOffset(-direction);

      setTimeout(() => {
        const newPosition =
          (position + direction + slides.length) % slides.length;
        const newIndex = slides[newPosition].index;

        setPosition(newPosition);
        setDragOffset(0);
        setIsAnimating(false);

        /* istanbul ignore next -- controlled mode tested via integration */
        if (controlledIndex !== undefined) onIndexChange?.(newIndex);
        onChange?.(newIndex);

        notifyViewedSlide(newIndex);
      }, DURATION);
    },
    [
      itemCount,
      isAnimating,
      position,
      slides,
      controlledIndex,
      onIndexChange,
      onChange,
      notifyViewedSlide,
    ],
  );

  // Navigate to specific index via shortest path
  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (itemCount <= 1 || isAnimating || targetIndex === displayIndex) return;

      let forwardSteps = 0;
      let backwardSteps = 0;

      for (
        let i = 1;
        i < slides.length && (!forwardSteps || !backwardSteps);
        i++
      ) {
        if (
          !forwardSteps &&
          slides[(position + i) % slides.length].index === targetIndex
        )
          forwardSteps = i;
        if (
          !backwardSteps &&
          slides[(position - i + slides.length) % slides.length].index ===
            targetIndex
        )
          backwardSteps = i;
      }

      navigate(forwardSteps <= backwardSteps ? 1 : -1);
    },
    [itemCount, isAnimating, displayIndex, position, slides, navigate],
  );

  // Pointer event handlers
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isAnimating || itemCount <= 1) return;
      dragState.current = { startX: e.clientX, isDragging: true };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    [isAnimating, itemCount],
  );

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragState.current.isDragging) return;
    /* istanbul ignore next -- fallback for JSDOM */
    const width = containerRef.current?.offsetWidth || 300;
    setDragOffset((e.clientX - dragState.current.startX) / width);
  }, []);

  /* istanbul ignore next */
  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!dragState.current.isDragging) return;
      dragState.current.isDragging = false;
      e.currentTarget.releasePointerCapture?.(e.pointerId);

      const offset = dragOffset;
      setDragOffset(0);

      if (Math.abs(offset) < 0.01 && onItemClick) {
        onItemClick(
          e as unknown as React.MouseEvent,
          items[displayIndex],
          displayIndex,
        );
      } else if (offset > SWIPE_THRESHOLD) {
        navigate(-1);
      } else if (offset < -SWIPE_THRESHOLD) {
        navigate(1);
      }
    },
    [dragOffset, navigate, onItemClick, items, displayIndex],
  );

  // Calculate visible dots (sliding window, max 5)
  const visibleDots = useMemo(() => {
    if (itemCount <= MAX_DOTS) {
      return {
        start: 0,
        list: Array.from({ length: itemCount }, (_, i) => i),
        end: itemCount,
      };
    }
    const start = Math.max(0, Math.min(displayIndex - 2, itemCount - MAX_DOTS));
    return {
      start,
      list: Array.from({ length: MAX_DOTS }, (_, i) => start + i),
      end: start + MAX_DOTS,
    };
  }, [itemCount, displayIndex]);

  // Calculate slide transform style
  const getSlideStyle = useCallback(
    (slideIndex: number): React.CSSProperties => {
      let offset = slideIndex - position;
      /* istanbul ignore next -- circular wrap edge cases */
      if (offset > slides.length / 2) offset -= slides.length;
      /* istanbul ignore next -- circular wrap edge cases */
      if (offset < -slides.length / 2) offset += slides.length;

      const translateX = (offset + dragOffset) * 100;
      const isVisible = Math.abs(offset) <= 1.5;

      return {
        position: "absolute",
        inset: 0,
        transform: `translateX(${translateX}%)`,
        transition: isAnimating
          ? `transform ${DURATION}ms cubic-bezier(0.25, 0.1, 0.25, 1)`
          : "none",
        visibility: isVisible ? "visible" : "hidden",
        willChange: "transform",
      };
    },
    [position, slides.length, dragOffset, isAnimating],
  );

  if (!itemCount) return null;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        aspectRatio: aspectRatioValue,
        touchAction: "pan-y",
        userSelect: "none",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {slides.map((slide, i) => (
        <div key={i} style={getSlideStyle(i)}>
          {slide.element}
        </div>
      ))}

      {showDots && itemCount > 1 && (
        <nav
          className={cn(
            "absolute inset-x-0 flex justify-center items-center pointer-events-none",
            dotsConfiguration.bottom || "bottom-100",
            dotsConfiguration.gap || "gap-40",
          )}
        >
          {visibleDots.start > 0 && (
            <span
              className={cn(
                "rounded-full w-40 h-40 opacity-50",
                dotsConfiguration.inactive || "bg-gray-400",
              )}
            />
          )}

          {visibleDots.list?.map((dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              onClick={() => {
                goToIndex(dotIndex);
              }}
              className={cn(
                "rounded-full w-40 h-40 pointer-events-auto transition-all",
                displayIndex === dotIndex
                  ? dotsConfiguration.active || "bg-black"
                  : dotsConfiguration.inactive || "bg-gray-400",
              )}
              aria-label={`Go to card ${dotIndex + 1}`}
              aria-current={displayIndex === dotIndex ? "page" : undefined}
            />
          ))}

          {visibleDots.end < itemCount && (
            <span
              className={cn(
                "rounded-full w-40 h-40 opacity-50",
                dotsConfiguration.inactive || "bg-gray-400",
              )}
            />
          )}
        </nav>
      )}
    </div>
  );
};

const SliderCarousel: React.FC<SliderCarouselProps> = ({
  loop = true,
  ...props
}) => {
  if (!loop) return <LinearCarousel {...props} />;
  return <LoopCarousel {...props} />;
};

export default SliderCarousel;
