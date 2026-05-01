import { TooltipDirection, TooltipAlignment } from "./types";
import type { TooltipPosition } from "./types";
export declare const getFallbackDirection: (direction: TooltipDirection) => TooltipDirection;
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
export declare const calculatePosition: (direction: TooltipDirection, alignment: TooltipAlignment, triggerRect: DOMRect, tooltipRect: DOMRect, offset: number) => TooltipPosition;
export declare const isPositionInViewport: (position: TooltipPosition, dimensions: {
    width: number;
    height: number;
}, padding?: number) => boolean;
export declare const constrainToViewport: (position: TooltipPosition, dimensions: {
    width: number;
    height: number;
}, padding?: number) => TooltipPosition;
//# sourceMappingURL=utils.d.ts.map