import React, { useCallback, useRef, useState, useEffect } from "react";
import { cn } from "@/utils/cn";
import type { RangeSliderProps, HandleType } from "./types";
import {
  containerVariants,
  labelsContainerVariants,
  rowItemVariants,
  activeLabelVariants,
  activeLabelContainerVariants,
  activeLabelTextVariants,
  inactiveLabelTextVariants,
  tickLineVariants,
  trackContainerVariants,
  trackBackgroundVariants,
  activeRangeOverlayVariants,
  handleVariants,
  arrowPointerVariants,
} from "./styles";

/**
 * Arrow Pointer SVG component for active labels - pointy triangle
 * Uses brand-blue-300 (#4736fe) from tokens
 */
const ArrowPointer: React.FC = () => (
  <svg
    width="6"
    height="13"
    viewBox="0 0 6 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={arrowPointerVariants()}
    aria-hidden="true"
  >
    <path
      d="M6.06413e-07 13L0 0C1.01451e-07 2.17486 3.30649 4.34972 5.49415 5.55065C6.19345 5.93455 6.15946 6.99954 5.44332 7.35514C3.25567 8.4414 4.88915e-07 10.4811 6.06413e-07 13Z"
      className="fill-brand-blue-300"
    />
  </svg>
);

/**
 * Active Label Row - displays the selected range endpoints
 * Supports drag interaction to adjust the range by grabbing the label directly
 */
const ActiveLabelRow: React.FC<{
  label: string;
  rowHeight: number;
}> = ({ label, rowHeight }) => (
  <div
    className={activeLabelVariants()}
    style={{ height: `${rowHeight}px` }}
    data-testid="active-label"
  >
    <div className={cn(activeLabelContainerVariants(), "relative")}>
      <span className={activeLabelTextVariants()}>{label}</span>
      {/* Pointy arrow on the right side */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-[6px] z-[2]">
        <ArrowPointer />
      </div>
    </div>
  </div>
);

/**
 * Inactive Label Row - displays labels not at range endpoints
 */
const InactiveLabelRow: React.FC<{
  label: string;
  rowHeight: number;
}> = ({ label, rowHeight }) => (
  <div
    className={rowItemVariants()}
    style={{ height: `${rowHeight}px` }}
    data-testid="inactive-label"
  >
    <span className={inactiveLabelTextVariants()}>{label}</span>
    <div className={tickLineVariants()} />
  </div>
);

/**
 * Handle Grip Indicator - displays grip lines inside handle
 * Uses slate-300 (#cad5e2) from tokens
 */
const HandleGrip: React.FC = () => (
  <div className="flex flex-col gap-20 items-center justify-center">
    <div className="w-80 h-20 bg-slate-300 rounded-20" />
    <div className="w-80 h-20 bg-slate-300 rounded-20" />
  </div>
);

/**
 * RangeSlider Component
 *
 * A vertical range slider component that allows users to select a range
 * between minimum and maximum values. Features draggable handles,
 * labeled tick marks, and visual feedback for the selected range.
 *
 * Handles cannot overlap or meet - min handle must stay at least 1 position below max handle.
 */
const RangeSlider: React.FC<RangeSliderProps> = ({
  items,
  minIndex: controlledMinIndex,
  maxIndex: controlledMaxIndex,
  onChange,
  onDragStart,
  onDragEnd,
  rowHeight = 22,
  disabled = false,
  className,
  showMarkers = true,
  ariaLabel = "Range slider",
  labelWidth,
}) => {
  // Internal state for uncontrolled mode
  const [internalMinIndex, setInternalMinIndex] = useState(0);
  const [internalMaxIndex, setInternalMaxIndex] = useState(items.length - 1);

  // Use controlled values if provided, otherwise use internal state
  const minIndex = controlledMinIndex ?? internalMinIndex;
  const maxIndex = controlledMaxIndex ?? internalMaxIndex;

  // Calculate label width based on longest label if not provided
  // Approximate: ~7px per character + 20px padding for active label styling
  const calculatedLabelWidth = React.useMemo(() => {
    if (labelWidth) return labelWidth;
    const longestLabel = items.reduce(
      (max, item) => (item.label.length > max.length ? item.label : max),
      "",
    );
    // ~7px per character + 24px padding (12px each side) + 6px for arrow
    return Math.max(70, longestLabel.length * 7 + 30);
  }, [items, labelWidth]);

  // Refs for drag handling
  const trackRef = useRef<HTMLDivElement>(null);
  const [draggingHandle, setDraggingHandle] = useState<HandleType | null>(null);

  // Gap between rows in pixels (matches gap-20 token = 0.125rem = 2px)
  const rowGap = 2;

  // Calculate position from index for handles (reversed - lower values at bottom)
  // Both handles are at CENTER of their rows for alignment with labels
  const getHandlePosition = useCallback(
    (index: number): number => {
      // Reverse the index so lower values appear at bottom
      const reversedIndex = items.length - 1 - index;
      // Position at CENTER of row, accounting for gaps between rows
      // Each row contributes rowHeight + gap (except last row has no trailing gap)
      return reversedIndex * (rowHeight + rowGap) + rowHeight / 2;
    },
    [rowHeight, rowGap, items.length],
  );

  // Calculate index from Y position (reversed - lower values at bottom)
  // Both handles use the same logic since they're both at CENTER of their rows
  const getIndexFromPosition = useCallback(
    (y: number): number => {
      // Each row slot is rowHeight + gap (effective row height)
      const effectiveRowHeight = rowHeight + rowGap;
      const visualIndex = Math.floor(y / effectiveRowHeight);

      // Reverse the index since visual position is inverted
      const actualIndex = items.length - 1 - visualIndex;
      return Math.max(0, Math.min(items.length - 1, actualIndex));
    },
    [rowHeight, rowGap, items.length],
  );

  // Handle drag start
  const handleDragStart = useCallback(
    (handle: HandleType) => {
      /* istanbul ignore if -- @preserve defensive check */
      if (disabled) return;
      setDraggingHandle(handle);
      onDragStart?.();
    },
    [disabled, onDragStart],
  );

  // Handle drag move - prevents handles from overlapping or meeting
  const handleDragMove = useCallback(
    (clientY: number) => {
      /* istanbul ignore if -- @preserve defensive check for ref */
      if (!draggingHandle || !trackRef.current) return;

      const rect = trackRef.current.getBoundingClientRect();
      const relativeY = clientY - rect.top;
      const newIndex = getIndexFromPosition(relativeY);

      let newMinIndex = minIndex;
      let newMaxIndex = maxIndex;

      if (draggingHandle === "min") {
        // Min handle must stay at least 1 position below max handle
        newMinIndex = Math.min(newIndex, maxIndex - 1);
      } else {
        // Max handle must stay at least 1 position above min handle
        newMaxIndex = Math.max(newIndex, minIndex + 1);
      }

      // Update state only if indices changed
      /* istanbul ignore else -- @preserve only updates when position changes */
      if (newMinIndex !== minIndex || newMaxIndex !== maxIndex) {
        setInternalMinIndex(newMinIndex);
        setInternalMaxIndex(newMaxIndex);
        onChange?.(newMinIndex, newMaxIndex);
      }
    },
    [draggingHandle, getIndexFromPosition, minIndex, maxIndex, onChange],
  );

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    /* istanbul ignore if -- @preserve defensive check */
    if (!draggingHandle) return;
    setDraggingHandle(null);
    onDragEnd?.();
  }, [draggingHandle, onDragEnd]);

  // Mouse event handlers
  useEffect(() => {
    if (!draggingHandle) return;

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      handleDragMove(e.clientY);
    };

    const handleMouseUp = () => {
      handleDragEnd();
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggingHandle, handleDragMove, handleDragEnd]);

  // Touch event handlers
  useEffect(() => {
    if (!draggingHandle) return;

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length > 0) {
        handleDragMove(e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      handleDragEnd();
    };

    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [draggingHandle, handleDragMove, handleDragEnd]);

  // Calculate handle positions (both at CENTER of their rows)
  const minHandlePosition = getHandlePosition(minIndex);
  const maxHandlePosition = getHandlePosition(maxIndex);

  // Track dimensions - matches labels height exactly (rows + gaps between them)
  const trackHeight = items.length * rowHeight + (items.length - 1) * rowGap;

  return (
    <div
      className={cn(containerVariants({ disabled }), className)}
      role="group"
      aria-label={ariaLabel}
      data-testid="range-slider"
    >
      {/* Labels Section - fixed width to prevent layout shift */}
      <div
        className={labelsContainerVariants()}
        style={{ width: `${calculatedLabelWidth}px` }}
        data-testid="labels-container"
      >
        {[...items].reverse().map((item, visualIndex) => {
          // Convert visual index back to actual index
          const actualIndex = items.length - 1 - visualIndex;
          const isMinHandle = actualIndex === minIndex;
          const isMaxHandle = actualIndex === maxIndex;
          const isActive = isMinHandle || isMaxHandle;

          return (
            <React.Fragment key={item.id}>
              {isActive ? (
                <ActiveLabelRow label={item.label} rowHeight={rowHeight} />
              ) : (
                <InactiveLabelRow label={item.label} rowHeight={rowHeight} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Track Section */}
      <div className={trackContainerVariants()} data-testid="track-container">
        <div
          ref={trackRef}
          className={trackBackgroundVariants()}
          style={{ height: `${trackHeight}px` }}
          data-testid="track-background"
        >
          {/* Active range overlay - solid brand blue, exactly between handles */}
          <div
            className={cn(activeRangeOverlayVariants(), "bg-brand-blue-300")}
            style={{
              // Both handles at center of their rows
              // Blue extends exactly from max handle to min handle (between the handles)
              top: `${maxHandlePosition}px`,
              height: `${minHandlePosition - maxHandlePosition}px`,
            }}
            data-testid="active-range"
          />

          {/* Track markers (tick marks) - absolutely positioned at each row center */}
          {/* White inside selected range, slate-300 outside */}
          {/* Rendered AFTER active range so they appear on top */}
          {showMarkers &&
            [...items].reverse().map((item, visualIndex) => {
              const actualIndex = items.length - 1 - visualIndex;
              const markerPosition = getHandlePosition(actualIndex);
              // Check if this marker is inside the selected range
              const isInsideRange =
                actualIndex >= minIndex && actualIndex <= maxIndex;
              return (
                <div
                  key={`marker-${item.id}`}
                  className={cn(
                    "absolute z-[5] w-40 h-10",
                    isInsideRange ? "bg-white-500" : "bg-slate-300",
                  )}
                  style={{
                    top: `${markerPosition}px`,
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                  data-testid={`track-marker-${actualIndex}`}
                  data-in-range={isInsideRange}
                />
              );
            })}

          {/* Min Handle - positioned at center of its row */}
          <div
            className={handleVariants({
              dragging: draggingHandle === "min",
            })}
            style={{
              top: `${minHandlePosition}px`,
              transform: "translateX(-50%) translateY(-50%)",
            }}
            aria-label={`Minimum value: ${items[minIndex]?.label}`}
            data-testid="min-handle"
          >
            <HandleGrip />
          </div>

          {/* Max Handle - positioned at center of its row */}
          <div
            className={handleVariants({
              dragging: draggingHandle === "max",
            })}
            style={{
              top: `${maxHandlePosition}px`,
              transform: "translateX(-50%) translateY(-50%)",
            }}
            aria-label={`Maximum value: ${items[maxIndex]?.label}`}
            data-testid="max-handle"
          >
            <HandleGrip />
          </div>
        </div>
      </div>

      {/* Unified drag zones — full-width overlays covering both label and handle */}
      {!disabled && (
        <>
          <div
            className="absolute left-0 right-0 z-20 cursor-grab active:cursor-grabbing select-none"
            style={{
              top: `${getHandlePosition(minIndex) - (rowHeight + 10) / 2}px`,
              height: `${rowHeight + 10}px`,
              width: "10rem",
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              handleDragStart("min");
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              handleDragStart("min");
            }}
            data-testid="min-drag-zone"
          />
          <div
            className="absolute left-0 right-0 z-20 cursor-grab active:cursor-grabbing select-none"
            style={{
              top: `${getHandlePosition(maxIndex) - (rowHeight + 10) / 2}px`,
              height: `${rowHeight + 10}px`,
              width: "10rem",
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              handleDragStart("max");
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              handleDragStart("max");
            }}
            data-testid="max-drag-zone"
          />
        </>
      )}
    </div>
  );
};

export type { RangeSliderProps, RangeSliderItem, HandleType } from "./types";
export default RangeSlider;
