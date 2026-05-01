/* istanbul ignore file */
import React from "react";
import Observer from "@cspl/observer";
import type { SliderProps } from "./types";
import type { IntersectionObserverEntry } from "@cspl/observer";
import NavigationArrow from "@cspl/navigation-arrow";
import {
  sliderContainerClass,
  sliderItemClass,
  dotsContainerClass,
  dotsWrapperClass,
  dotClass,
  controlButtonClass,
} from "./styles";
import { cn } from "@/utils/cn";

const Slider: React.FC<SliderProps> = ({
  children,
  cardsPerView,
  gap = "1rem",
  edgeGap,
  slideBy = 1,
  showDots = false,
  maxDots = 5,
  dotPlacement = "outside",
  controls,
  centerMode = false,
  centeredSidePeek = "0px",
  mode = "light",
  shouldCenterSingleCard = false,
  disableSnap = false,
  viewThreshold = 0.5,
  onView,
}) => {
  const childrenArray = React.Children.toArray(children);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const dotsContainerRef = React.useRef<HTMLElement>(null);

  const [internalCurrentSlide, setInternalCurrentSlide] = React.useState(0);
  // Check if items theoretically fit based on cardsPerView
  const theoreticallyFitsInView = cardsPerView >= childrenArray.length;
  // Track actual overflow state (scroll width > client width)
  const [hasActualOverflow, setHasActualOverflow] = React.useState(
    !theoreticallyFitsInView,
  );
  // All items fit if theoretically fits AND no actual overflow detected
  const allItemsFitInView = theoreticallyFitsInView && !hasActualOverflow;
  const [visibleStartIndex, setVisibleStartIndex] = React.useState(0);
  const [visibleEndIndex, setVisibleEndIndex] = React.useState(
    allItemsFitInView ? childrenArray.length - 1 : 0,
  );

  const {
    showControls = false,
    showGradient = false,
    showShadow = false,
  } = controls || {};

  const currentlyVisibleItems = React.useRef<Set<number>>(new Set());
  const viewedItems = React.useRef<Set<number>>(new Set());
  const isManualNavigating = React.useRef(false);

  // Check for actual overflow (handles intrinsic width items like chips)
  React.useEffect(() => {
    const checkOverflow = () => {
      const element = sliderRef.current;
      if (element) {
        const hasOverflow = element.scrollWidth > element.clientWidth + 1; // +1 for rounding
        setHasActualOverflow(hasOverflow);
      }
    };

    // Check on mount and after render
    checkOverflow();

    // Use ResizeObserver for responsive updates (with fallback for test environments)
    if (typeof ResizeObserver !== "undefined") {
      const resizeObserver = new ResizeObserver(checkOverflow);
      if (sliderRef.current) {
        resizeObserver.observe(sliderRef.current);
      }
      return () => resizeObserver.disconnect();
    }

    // Fallback: use window resize event
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [childrenArray.length]);

  // Sync visibleEndIndex when all items fit in view
  React.useEffect(() => {
    if (allItemsFitInView) {
      setVisibleStartIndex(0);
      setVisibleEndIndex(childrenArray.length - 1);
      setInternalCurrentSlide(0);
    }
  }, [allItemsFitInView, childrenArray.length]);

  const handleDotClick = React.useCallback((slideIndex: number) => {
    const element = sliderRef.current;
    if (!element || !element.clientWidth) return;

    const targetSlide = element.children[slideIndex] as HTMLElement;
    if (!targetSlide) return;

    const firstSlide = element.children[0] as HTMLElement;
    let scrollLeft = targetSlide.offsetLeft;
    // Jest JSDOM may not have correct offsetLeft; fallback to width calculation
    // Only use fallback when slideIndex > 0 and offsetLeft is 0 (indicating JSDOM issue)
    // For slideIndex === 0, offsetLeft === 0 is correct and we should scroll to 0
    if (scrollLeft === 0 && slideIndex > 0 && firstSlide) {
      scrollLeft = slideIndex * firstSlide.offsetWidth;
    }

    // Set flag to prevent visibility handler from overriding during manual navigation
    isManualNavigating.current = true;
    setInternalCurrentSlide(slideIndex);

    element.scrollTo({
      left: scrollLeft,
      behavior: "smooth",
    });

    // Clear the flag after scroll animation completes
    setTimeout(() => {
      isManualNavigating.current = false;
    }, 500);
  }, []);

  const handleDotKeyDown = React.useCallback(
    (event: React.KeyboardEvent, slideIndex: number) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleDotClick(slideIndex);
      }
    },
    [handleDotClick],
  );

  const handleItemVisibilityChange = React.useCallback(
    (index: number, entries: IntersectionObserverEntry[]) => {
      // Skip updating state if all items fit in view - arrows are disabled anyway
      if (allItemsFitInView) {
        // Still track for onView callback
        entries.forEach((entry) => {
          const wasVisible = currentlyVisibleItems.current.has(index);
          const isNowVisible = entry.isIntersecting;

          if (isNowVisible) {
            currentlyVisibleItems.current.add(index);
          } else {
            currentlyVisibleItems.current.delete(index);
          }

          if (onView && isNowVisible && !wasVisible) {
            onView(index);
            viewedItems.current.add(index);
          }
        });
        return;
      }

      entries.forEach((entry) => {
        const wasVisible = currentlyVisibleItems.current.has(index);
        const isNowVisible = entry.isIntersecting;

        if (isNowVisible) {
          currentlyVisibleItems.current.add(index);
        } else {
          currentlyVisibleItems.current.delete(index);
        }

        if (onView && isNowVisible && !wasVisible) {
          onView(index);
          viewedItems.current.add(index);
        }
      });

      if (currentlyVisibleItems.current.size > 0) {
        const visibleIndices = Array.from(currentlyVisibleItems.current);
        const highestVisible = Math.max(...visibleIndices);
        const lowestVisible = Math.min(...visibleIndices);

        if (lowestVisible !== visibleStartIndex) {
          setVisibleStartIndex(lowestVisible);
        }
        // update end index state
        if (highestVisible !== visibleEndIndex) {
          setVisibleEndIndex(highestVisible);
        }

        // Skip updating current slide if we're manually navigating
        // This prevents the visibility handler from overriding arrow clicks
        if (isManualNavigating.current) {
          return;
        }

        const lastIndex = childrenArray.length - 1;

        let newSlideIndex;

        if (
          highestVisible === lastIndex &&
          (currentlyVisibleItems.current.has(lastIndex) ||
            viewedItems.current.has(lastIndex))
        ) {
          newSlideIndex = lastIndex;
        } else {
          newSlideIndex = lowestVisible;
        }

        if (newSlideIndex !== internalCurrentSlide) {
          setInternalCurrentSlide(newSlideIndex);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      onView,
      visibleStartIndex,
      visibleEndIndex,
      childrenArray.length,
      allItemsFitInView,
    ],
  );

  React.useEffect(() => {
    const container = dotsContainerRef.current;
    if (!container || childrenArray.length <= maxDots) return;
    const activeButton = container.querySelector(
      `[data-dot-index="${internalCurrentSlide}"]`,
    ) as HTMLElement | null;
    if (activeButton) {
      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      const targetScrollLeft =
        container.scrollLeft +
        (buttonRect.left - containerRect.left) -
        (containerRect.width - buttonRect.width) / 2;
      container.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth",
      });
    }
  }, [internalCurrentSlide, childrenArray.length, maxDots]);

  const handlePrevSlide = React.useCallback(() => {
    const newIndex = Math.max(0, visibleStartIndex - slideBy);
    handleDotClick(newIndex);
  }, [visibleStartIndex, slideBy, handleDotClick]);

  const handleNextSlide = React.useCallback(() => {
    const maxIndex = childrenArray.length - 1;
    const newIndex = Math.min(maxIndex, visibleEndIndex + slideBy);
    handleDotClick(newIndex);
  }, [visibleEndIndex, childrenArray.length, slideBy, handleDotClick]);

  const needsWrapper = (showDots && dotPlacement === "inside") || showControls;
  const Wrapper = needsWrapper ? "div" : React.Fragment;
  const wrapperProps = needsWrapper ? { className: "relative" } : {};

  return (
    <Wrapper {...wrapperProps}>
      <div
        ref={sliderRef}
        className={cn(
          sliderContainerClass(),
          shouldCenterSingleCard &&
            childrenArray?.length === 1 &&
            "justify-center",
        )}
        style={(() => {
          const base = {
            "--cards-per-view": cardsPerView.toString(),
            "--gap": gap,
            gap,
          } as unknown as React.CSSProperties;

          if (centerMode) {
            return {
              ...base,
              padding: `0.5rem ${centeredSidePeek}`,
              marginTop: `-0.5rem`,
              marginBottom: `-0.5rem`,
            } as React.CSSProperties;
          }

          if (edgeGap) {
            return {
              ...base,
              margin: `-${edgeGap}`,
              padding: edgeGap,
            } as React.CSSProperties;
          }

          return base;
        })()}
      >
        {childrenArray.map((child, index) => (
          <Observer
            key={index}
            callback={(entries) => handleItemVisibilityChange(index, entries)}
            options={{
              threshold: viewThreshold,
              className: sliderItemClass({
                disableSnap,
                cardsPerView12: cardsPerView === 12,
              }),
              style: {
                flex: `0 0 calc((100% - var(--gap) * ${Math.ceil(cardsPerView) - 1}) / var(--cards-per-view) + (${edgeGap || "0px"} / var(--cards-per-view)))`,
              },
            }}
          >
            {child}
          </Observer>
        ))}
      </div>

      {showControls && childrenArray.length > 1 && !allItemsFitInView && (
        <>
          {visibleStartIndex > 0 && (
            <div
              className={controlButtonClass({
                position: "left",
                showGradient: showGradient,
              })}
            >
              <NavigationArrow
                direction="left"
                onClick={handlePrevSlide}
                theme={mode}
                showShadow={showShadow}
                showGradient={false}
                ariaLabel="Previous slide"
              />
            </div>
          )}

          {visibleEndIndex < childrenArray.length - 1 && (
            <div
              className={controlButtonClass({
                position: "right",
                showGradient: showGradient,
              })}
            >
              <NavigationArrow
                direction="right"
                onClick={handleNextSlide}
                theme={mode}
                showShadow={showShadow}
                showGradient={false}
                ariaLabel="Next slide"
              />
            </div>
          )}
        </>
      )}

      {showDots && childrenArray.length > 1 && (
        <div className={dotsWrapperClass({ placement: dotPlacement })}>
          <nav
            ref={dotsContainerRef}
            className={cn(
              dotsContainerClass({
                placement: dotPlacement,
                scrollable: childrenArray.length > maxDots,
              }),
            )}
            role="navigation"
            aria-label="Slide navigation"
          >
            {childrenArray.map((_, index) => {
              const isActive = index === internalCurrentSlide;
              return (
                <button
                  key={index}
                  data-dot-index={index}
                  onClick={() => handleDotClick(index)}
                  onKeyDown={(event) => handleDotKeyDown(event, index)}
                  className={cn(
                    dotClass({ active: isActive }),
                    mode === "dark" && "bg-slate-950",
                    "shrink-0",
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={isActive ? "page" : undefined}
                  tabIndex={0}
                />
              );
            })}
          </nav>
        </div>
      )}
    </Wrapper>
  );
};

export type {
  SliderProps,
  SliderControlsConfig,
  VisibilityInfo,
} from "./types";

export default Slider;
