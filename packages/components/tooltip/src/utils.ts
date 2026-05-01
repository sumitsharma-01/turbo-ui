import { TooltipDirection, TooltipAlignment } from "./types";
import type { TooltipPosition } from "./types";
import { FALLBACK_DIRECTIONS, VIEWPORT_PADDING } from "./constants";

export const getFallbackDirection = (
  direction: TooltipDirection,
): TooltipDirection => {
  return FALLBACK_DIRECTIONS[direction];
};

/**
 * Calculates the absolute coordinates (top, left) for the tooltip based on the preferred
 * direction, alignment, and the dimensions of both the trigger and the tooltip.
 *
 * @param direction - The primary side relative to the trigger (Top, Bottom, Left, Right)
 * @param alignment - The alignment along the secondary axis (Start, Center, End)
 * @param triggerRect - The bounding box of the element triggering the tooltip
 * @param tooltipRect - The bounding box of the tooltip element itself
 * @param offset - The distance (gap) between the trigger and the tooltip
 */
export const calculatePosition = (
  direction: TooltipDirection,
  alignment: TooltipAlignment,
  triggerRect: DOMRect,
  tooltipRect: DOMRect,
  offset: number,
): TooltipPosition => {
  let topPosition = 0;
  let leftPosition = 0;

  // 1. Calculate the position along the primary axis based on direction
  switch (direction) {
    case TooltipDirection.Top:
      topPosition = triggerRect.top - tooltipRect.height - offset;
      break;
    case TooltipDirection.Bottom:
      topPosition = triggerRect.bottom + offset;
      break;
    case TooltipDirection.Left:
      leftPosition = triggerRect.left - tooltipRect.width - offset;
      break;
    case TooltipDirection.Right:
      leftPosition = triggerRect.right + offset;
      break;
  }

  // 2. Calculate the alignment along the secondary (cross) axis
  if (
    direction === TooltipDirection.Top ||
    direction === TooltipDirection.Bottom
  ) {
    // Vertical placement -> Horizontal alignment
    const centeredLeft =
      triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;

    switch (alignment) {
      case TooltipAlignment.Left:
        leftPosition = triggerRect.left;
        break;
      case TooltipAlignment.Center:
        leftPosition = centeredLeft;
        break;
      case TooltipAlignment.Right:
        leftPosition = triggerRect.right - tooltipRect.width;
        break;
      default:
        // Default to center if unknown alignment
        leftPosition = centeredLeft;
    }
  } else {
    // Horizontal placement -> Vertical alignment
    const centeredTop =
      triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;

    switch (alignment) {
      case TooltipAlignment.Top:
        topPosition = triggerRect.top;
        break;
      case TooltipAlignment.Center:
        topPosition = centeredTop;
        break;
      case TooltipAlignment.Bottom:
        topPosition = triggerRect.bottom - tooltipRect.height;
        break;
      default:
        topPosition = centeredTop;
    }
  }

  return { top: topPosition, left: leftPosition };
};

export const isPositionInViewport = (
  position: TooltipPosition,
  dimensions: { width: number; height: number },
  padding = VIEWPORT_PADDING,
): boolean => {
  return (
    position.top >= padding &&
    position.left >= padding &&
    position.top + dimensions.height <= window.innerHeight - padding &&
    position.left + dimensions.width <= window.innerWidth - padding
  );
};

export const constrainToViewport = (
  position: TooltipPosition,
  dimensions: { width: number; height: number },
  padding = VIEWPORT_PADDING,
): TooltipPosition => {
  const constrainedTop = Math.max(
    padding,
    Math.min(position.top, window.innerHeight - dimensions.height - padding),
  );
  const constrainedLeft = Math.max(
    padding,
    Math.min(position.left, window.innerWidth - dimensions.width - padding),
  );

  return { top: constrainedTop, left: constrainedLeft };
};
