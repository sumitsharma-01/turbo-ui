import { useState, useCallback, useMemo, type CSSProperties } from "react";

export interface UseRotatingSliderLogicOptions {
  itemCount: number;
  initialIndex?: number;
  loop?: boolean;
  onIndexChange?: (index: number) => void;
  disableScaling?: boolean;
  animationDuration?: number;
  baseSpacing?: number;
  slideGap?: number;
}

export interface UseRotatingSliderLogicReturn {
  activeIndex: number;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  getItemStyle: (index: number, dragOffset?: number) => CSSProperties;
  isActive: (index: number) => boolean;
  isPrev: (index: number) => boolean;
  isNext: (index: number) => boolean;
  isVisible: (index: number) => boolean;
  getOffset: (index: number) => number;
  getZIndex: (index: number) => number;
  itemCount: number;
  isAnimating: boolean;
  setIsAnimating: (value: boolean) => void;
  getNormalizedIndex: (index: number) => number;
}

/**
 * A shared, reusable hook for rotating slider/carousel logic.
 * Handles index management, navigation, and transform calculations.
 * UI-agnostic - contains no JSX or media-specific logic.
 */
export function useRotatingSliderLogic(
  options: UseRotatingSliderLogicOptions
): UseRotatingSliderLogicReturn {
  const {
    itemCount,
    initialIndex = 0,
    loop = true,
    onIndexChange,
    disableScaling = false,
    baseSpacing = 90,
    slideGap = 10,
  } = options;

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isAnimating, setIsAnimating] = useState(false);

  /**
   * Normalize an index to be within valid bounds
   */
  const getNormalizedIndex = useCallback(
    (index: number): number => {
      if (itemCount === 0) return 0;
      return ((index % itemCount) + itemCount) % itemCount;
    },
    [itemCount]
  );

  const next = useCallback(() => {
    if (itemCount <= 1) return;

    const nextIndex = loop
      ? (activeIndex + 1) % itemCount
      : Math.min(activeIndex + 1, itemCount - 1);

    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
      onIndexChange?.(nextIndex);
    }
  }, [activeIndex, itemCount, loop, onIndexChange]);


  const prev = useCallback(() => {
    if (itemCount <= 1) return;

    const prevIndex = loop
      ? (activeIndex - 1 + itemCount) % itemCount
      : Math.max(activeIndex - 1, 0);

    if (prevIndex !== activeIndex) {
      setActiveIndex(prevIndex);
      onIndexChange?.(prevIndex);
    }
  }, [activeIndex, itemCount, loop, onIndexChange]);


  const goTo = useCallback(
    (index: number) => {
      const normalizedIndex = getNormalizedIndex(index);
      if (normalizedIndex !== activeIndex) {
        setActiveIndex(normalizedIndex);
        onIndexChange?.(normalizedIndex);
      }
    },
    [activeIndex, getNormalizedIndex, onIndexChange]
  );

  /**
   * Get the relative offset from active for a given index
   * Handles circular wrapping for smooth infinite scrolling
   */
  const getOffset = useCallback(
    (index: number): number => {
      if (itemCount === 0) return 0;

      let offset = index - activeIndex;

      // Handle circular wrapping
      if (offset > itemCount / 2) offset -= itemCount;
      if (offset < -itemCount / 2) offset += itemCount;

      return offset;
    },
    [activeIndex, itemCount]
  );

  const isActive = useCallback(
    (index: number): boolean => {
      return getNormalizedIndex(index) === activeIndex;
    },
    [activeIndex, getNormalizedIndex]
  );

  const isPrev = useCallback(
    (index: number): boolean => {
      const offset = getOffset(index);
      return offset === -1;
    },
    [getOffset]
  );

  const isNext = useCallback(
    (index: number): boolean => {
      const offset = getOffset(index);
      return offset === 1;
    },
    [getOffset]
  );

  const isVisible = useCallback(
    (index: number): boolean => {
      const offset = getOffset(index);
      return Math.abs(offset) <= 2;
    },
    [getOffset]
  );

  const getZIndex = useCallback(
    (index: number): number => {
      const offset = getOffset(index);
      const abs = Math.abs(offset);
      return Math.round(40 - abs * 10);
    },
    [getOffset]
  );

  const getItemStyle = useCallback(
    (index: number, dragOffset: number = 0): CSSProperties => {
      const offset = getOffset(index);
      const raw = offset + dragOffset;
      const abs = Math.abs(raw);

      // Calculate scale (disabled if disableScaling is true)
      const scale = disableScaling ? 1 : Math.max(0.5, 1 - abs * 0.25);

      // Calculate translation
      const actualBaseSpacing = disableScaling ? 105 : baseSpacing;
      const tx = raw * actualBaseSpacing;
      const gapOffset = raw * slideGap;

      // Calculate z-index and opacity
      const zIndex = Math.round(40 - abs * 10);
      const isItemVisible = abs <= 2;
      const opacity = isItemVisible ? 1 : 0;

      return {
        transform: `translate3d(calc(-50% + ${tx}% + ${gapOffset}px), 0, 0) scale(${scale})`,
        transformOrigin: "center center",
        zIndex,
        opacity,
        willChange: "transform",
        backfaceVisibility: "hidden",
        cursor: "pointer",
      };
    },
    [getOffset, disableScaling, baseSpacing, slideGap]
  );

  return useMemo(
    () => ({
      activeIndex,
      next,
      prev,
      goTo,
      getItemStyle,
      isActive,
      isPrev,
      isNext,
      isVisible,
      getOffset,
      getZIndex,
      itemCount,
      isAnimating,
      setIsAnimating,
      getNormalizedIndex,
    }),
    [
      activeIndex,
      next,
      prev,
      goTo,
      getItemStyle,
      isActive,
      isPrev,
      isNext,
      isVisible,
      getOffset,
      getZIndex,
      itemCount,
      isAnimating,
      getNormalizedIndex,
    ]
  );
}

export default useRotatingSliderLogic;

