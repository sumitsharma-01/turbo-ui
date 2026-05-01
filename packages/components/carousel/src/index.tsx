import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import { useRotatingSliderLogic } from "@/utils/use-rotating-slider-logic";
import NavigationArrow from "@cspl/navigation-arrow";
import PaginationDots from "@cspl/pagination-dots";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { carouselVariants, slideVariants } from "./variants";

export interface CarouselConfiguration {
  autoPlay: boolean;
  autoPlayInterval: number;
  addExtraPadding: boolean;
  disableScaling?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  theme?: Mode;
}

export interface CarouselProps {
  children: React.ReactNode[];
  configuration?: CarouselConfiguration;
  slideWidth?: string;
  aspectRatio?: string | number | "auto";
  onChange?: (index: number) => void;
  onSlideClick?: (event: React.MouseEvent, index: number) => void;
  marginBottom?: "none" | "bottom";
  className?: string;
  hideOverflow?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({
  children,
  configuration,
  slideWidth = "75%",
  aspectRatio = "auto",
  onChange,
  onSlideClick,
  marginBottom = "none",
  className,
  hideOverflow = false,
}) => {
  const config: CarouselConfiguration = {
    autoPlay: false,
    autoPlayInterval: 3000,
    addExtraPadding: false,
    disableScaling: false,
    showDots: false,
    showArrows: false,
    theme: Modes.Light,
    ...configuration,
  };

  const SLIDE_GAP = 10;

  /* istanbul ignore next - fallback is defensive, config always provides value */
  const interval = config.autoPlayInterval || 3000;
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const rafRef = useRef<number | null>(null);
  const slideWidthPx = useRef(0);
  const clickStartTime = useRef(0);
  const clickStartPosition = useRef({ x: 0, y: 0 });

  const ANIM_DURATION = 500;
  const THRESHOLD = 0.1;
  const CLICK_THRESHOLD = 5;
  const CLICK_TIME_THRESHOLD = 300;

  const originalCount = children.length;

  // Create duplicated slides array for smooth infinite scrolling
  const duplicatedChildren = React.useMemo(() => {
    if (originalCount === 0) return [];
    const minRequired = Math.max(7, originalCount + 4);
    const duplicated = [];
    while (duplicated.length < minRequired) {
      duplicated.push(...children);
    }
    return duplicated;
  }, [children, originalCount]);

  const count = duplicatedChildren.length;

  // Find the index in duplicated array that corresponds to the 0th original item
  const findCenterIndexForOriginalZero = useCallback(() => {
    if (originalCount === 0) return 0;
    const zeroPositions = [];
    for (let i = 0; i < count; i++) {
      if (i % originalCount === 0) {
        zeroPositions.push(i);
      }
    }
    const middle = Math.floor(count / 2);
    return zeroPositions.reduce((closest, pos) =>
      Math.abs(pos - middle) < Math.abs(closest - middle) ? pos : closest,
    );
  }, [count, originalCount]);

  const initialIndex = findCenterIndexForOriginalZero();

  // Use the shared rotating slider logic for navigation and transforms
  const {
    activeIndex,
    isAnimating,
    setIsAnimating,
    next,
    prev,
    goTo,
    getItemStyle,
  } = useRotatingSliderLogic({
    itemCount: count,
    initialIndex,
    loop: true,
    disableScaling: config.disableScaling,
    baseSpacing: config.disableScaling ? 105 : 90,
    slideGap: SLIDE_GAP,
    onIndexChange: (newIndex) => {
      const newOriginalIndex = newIndex % originalCount;
      onChange?.(newOriginalIndex);
    },
  });

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);

  // Current index for external use (pagination, etc.)
  const currentOriginalIndex = activeIndex % originalCount;

  const navHandler = useCallback(
    /* istanbul ignore next */ (dir: "next" | "prev") => {
      if (isAnimating) return;

      setIsAnimating(true);

      setDragOffset(dir === "next" ? -1 : 1);
      setTimeout(() => {
        if (dir === "next") {
          next();
        } else {
          prev();
        }

        setDragOffset(0);
        setIsAnimating(false);
      }, ANIM_DURATION);
    },
    [isAnimating, next, prev, setIsAnimating],
  );

  const handleDotClick = useCallback(
    (index: number) => {
      /* istanbul ignore next */
      if (isAnimating) return;
      const targetIndex =
        findCenterIndexForOriginalZero() + (index % originalCount);
      goTo(targetIndex);
    },
    [findCenterIndexForOriginalZero, goTo, isAnimating, originalCount],
  );

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    if (config.autoPlay && originalCount > 1 && !isDragging) {
      timerRef.current = setInterval(() => navHandler("next"), interval);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [config.autoPlay, interval, isDragging, originalCount, navHandler]);

  /* istanbul ignore next */
  function onPointerDown(e: React.PointerEvent) {
    if (isAnimating) return;

    // Don't capture pointer if clicking on an interactive element (button, link, etc.)
    // This allows child elements like "Read more" buttons to receive their click events
    const target = e.target as HTMLElement;
    const isInteractiveElement = target.closest(
      'button, a, [role="button"], input, select, textarea, [data-interactive="true"]',
    );
    if (isInteractiveElement) {
      return; // Let the interactive element handle the event
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsDragging(true);
    if (containerRef.current) {
      slideWidthPx.current = containerRef.current.clientWidth;
    }
    startX.current = e.clientX;
    clickStartTime.current = Date.now();
    clickStartPosition.current = { x: e.clientX, y: e.clientY };
    setDragOffset(0);
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  }

  /* istanbul ignore next */
  function onPointerMove(e: React.PointerEvent) {
    if (!isDragging) return;
    const dx = e.clientX - startX.current;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      setDragOffset(dx / slideWidthPx.current);
    });
  }

  /* istanbul ignore next */
  function onPointerUp(e: React.PointerEvent) {
    if (!isDragging) return;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    setIsDragging(false);
    if (e.currentTarget.releasePointerCapture) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const timeDiff = Date.now() - clickStartTime.current;
    const distance = Math.sqrt(
      Math.pow(e.clientX - clickStartPosition.current.x, 2) +
        Math.pow(e.clientY - clickStartPosition.current.y, 2),
    );

    const isClick =
      timeDiff < CLICK_TIME_THRESHOLD && distance < CLICK_THRESHOLD;

    if (isClick && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const clickX = e.clientX;
      const containerCenterX = containerRect.left + containerRect.width / 2;
      const relativeClickX = clickX - containerCenterX;
      const containerWidth = containerRect.width;

      const leftZoneEnd = -containerWidth / 2;
      const rightZoneStart = containerWidth / 2;

      if (relativeClickX < leftZoneEnd) {
        navHandler("prev");
      } else if (relativeClickX > rightZoneStart) {
        navHandler("next");
      } else {
        onSlideClick?.(e, activeIndex % originalCount);
      }
    } else if (dragOffset > THRESHOLD) {
      navHandler("prev");
    } else if (dragOffset < -THRESHOLD) {
      navHandler("next");
    } else {
      setDragOffset(0);
    }
  }

  if (originalCount === 0) return null;

  const showArrows = config.showArrows && originalCount > 1;
  const showDots = config.showDots && originalCount > 1;
  /* istanbul ignore next - config always provides theme value */
  const theme = config.theme || Modes.Light;

  return (
    <div className={cn("relative w-full", hideOverflow && "overflow-hidden")}>
      <div className="relative">
        {/* Carousel Slides Container */}
        <div
          ref={containerRef}
          className={cn(
            carouselVariants({
              size: "md",
              padding: config.addExtraPadding ? "top" : "none",
              marginBottom,
            }),
            aspectRatio === "auto" && "h-45",
            "max-w-4040 max-h-5050",
            className,
          )}
          style={{
            width: slideWidth,
            ...(aspectRatio !== "auto" && { aspectRatio: aspectRatio }),
            touchAction: "pan-y",
            userSelect: "none",
            boxSizing: "border-box",
            display: "block",
            overflow: "visible",
            position: "relative",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {duplicatedChildren.map((child, index) => {
            const itemStyle = getItemStyle(index, dragOffset);
            if (itemStyle.opacity === 0) {
              return null;
            }

            return (
              <div
                key={index}
                className={slideVariants({
                  animation: config.autoPlay ? "fast" : "normal",
                  transition: "smooth",
                  heightMode: aspectRatio === "auto" ? "auto" : "fixed",
                })}
                style={itemStyle}
              >
                {child}
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows with Full-Height Gradients */}
        {showArrows && (
          <>
            {/* Left Gradient Overlay */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[120px] z-20 hidden md:block pointer-events-none"
              style={{
                background:
                  theme === Modes.Dark
                    ? "linear-gradient(to right, rgba(15, 23, 42, 1) 0%, rgba(15, 23, 42, 0) 100%)"
                    : "linear-gradient(to right, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)",
              }}
            />
            {/* Left Arrow */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center pointer-events-auto">
              <NavigationArrow
                direction="left"
                onClick={() => navHandler("prev")}
                theme={theme}
                showShadow
                showGradient={false}
              />
            </div>
          </>
        )}
        {showArrows && (
          <>
            {/* Right Gradient Overlay */}
            <div
              className="absolute right-0 top-0 bottom-0 w-[120px] z-20 hidden md:block pointer-events-none"
              style={{
                background:
                  theme === Modes.Dark
                    ? "linear-gradient(to left, rgba(15, 23, 42, 1) 0%, rgba(15, 23, 42, 0) 100%)"
                    : "linear-gradient(to left, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)",
              }}
            />
            {/* Right Arrow */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center pointer-events-auto">
              <NavigationArrow
                direction="right"
                onClick={() => navHandler("next")}
                theme={theme}
                showShadow
                showGradient={false}
              />
            </div>
          </>
        )}
      </div>

      {/* Pagination Dots */}
      {showDots && (
        <PaginationDots
          total={originalCount}
          current={currentOriginalIndex}
          onDotClick={handleDotClick}
          theme={theme}
        />
      )}
    </div>
  );
};

Carousel.displayName = "Carousel";

export default Carousel;
