import React, { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/utils/cn";
import { tooltipVariants, arrowVariants } from "./styles";
import { TooltipDirection, TooltipAlignment } from "./types";
import type { TooltipProps, TooltipState } from "./types";
import {
  getFallbackDirection,
  calculatePosition,
  isPositionInViewport,
  constrainToViewport,
} from "./utils";

const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  direction = TooltipDirection.Top,
  alignment = TooltipAlignment.Center,
  theme = "dark",
  disabled = false,

  className,
  triggerClassName,
  showArrow = true,
  offset = 8,
  zIndex = 9999,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipState, setTooltipState] = useState<TooltipState>({
    position: { top: 0, left: 0 },
    direction,
    alignment,
  });

  const triggerRef = useRef<HTMLElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const updateTooltipPosition = useCallback(() => {
    const triggerElement = triggerRef.current;
    const tooltipElement = tooltipRef.current;

    /* istanbul ignore next -- @preserve Defensive check for unmount edge cases, refs are always set during normal operation */
    if (!triggerElement || !tooltipElement) return;

    const triggerRect = triggerElement.getBoundingClientRect();
    const tooltipRect = tooltipElement.getBoundingClientRect();
    const tooltipDimensions = {
      width: tooltipRect.width,
      height: tooltipRect.height,
    };

    const primaryPosition = calculatePosition(
      direction,
      alignment,
      triggerRect,
      tooltipRect,
      offset,
    );

    if (isPositionInViewport(primaryPosition, tooltipDimensions)) {
      setTooltipState({ position: primaryPosition, direction, alignment });
      return;
    }

    const fallbackDirection = getFallbackDirection(direction);
    const fallbackPosition = calculatePosition(
      fallbackDirection,
      alignment,
      triggerRect,
      tooltipRect,
      offset,
    );

    if (isPositionInViewport(fallbackPosition, tooltipDimensions)) {
      setTooltipState({
        position: fallbackPosition,
        direction: fallbackDirection,
        alignment,
      });
      return;
    }

    const constrainedPosition = constrainToViewport(
      primaryPosition,
      tooltipDimensions,
    );
    setTooltipState({ position: constrainedPosition, direction, alignment });
  }, [direction, alignment, offset]);

  useEffect(() => {
    if (!isVisible) return;

    updateTooltipPosition();

    window.addEventListener("scroll", updateTooltipPosition, true);
    window.addEventListener("resize", updateTooltipPosition);

    return () => {
      window.removeEventListener("scroll", updateTooltipPosition, true);
      window.removeEventListener("resize", updateTooltipPosition);
    };
  }, [isVisible, updateTooltipPosition]);

  const showTooltip = useCallback(() => {
    if (disabled) return;
    setIsVisible(true);
  }, [disabled]);

  const hideTooltip = useCallback(() => {
    setIsVisible(false);
  }, []);

  return (
    <span
      ref={triggerRef}
      className={cn("relative inline-flex", triggerClassName)}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
      aria-describedby={isVisible ? "tooltip-content" : undefined}
    >
      {children}

      <div
        ref={tooltipRef}
        id="tooltip-content"
        role="tooltip"
        aria-hidden={!isVisible}
        className={cn(
          tooltipVariants({ variant: theme, visible: isVisible }),
          className,
        )}
        style={{
          position: "fixed",
          top: `${tooltipState.position.top}px`,
          left: `${tooltipState.position.left}px`,
          zIndex,
        }}
      >
        {content}

        {showArrow && (
          <div
            className={arrowVariants({
              theme,
              direction: tooltipState.direction,
              alignment: tooltipState.alignment,
            })}
            aria-hidden="true"
          />
        )}
      </div>
    </span>
  );
};

export default Tooltip;
export { TooltipDirection, TooltipAlignment } from "./types";
export type { TooltipProps, TooltipVariant } from "./types";
