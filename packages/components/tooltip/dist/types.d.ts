import type { Mode } from "@/utils/mode";
import React from "react";
/** Placement direction (primary axis) */
export declare enum TooltipDirection {
    Top = "top",
    Bottom = "bottom",
    Left = "left",
    Right = "right"
}
/** Placement alignment (secondary axis) */
export declare enum TooltipAlignment {
    Left = "left",
    Center = "center",
    Right = "right",
    Top = "top",
    Bottom = "bottom"
}
/** Visual variant of the tooltip */
export type TooltipVariant = "dark" | "light";
/** Position coordinates */
export interface TooltipPosition {
    /** Top position in pixels */
    top: number;
    /** Left position in pixels */
    left: number;
}
/** Tooltip state including position and active placement */
export interface TooltipState {
    /** The position coordinates */
    position: TooltipPosition;
    /** The actual direction being used (may differ from requested due to fallback) */
    direction: TooltipDirection;
    /** The actual alignment being used */
    alignment: TooltipAlignment;
}
/** Tooltip component props */
export interface TooltipProps {
    /** The content to display in the tooltip */
    content: string | React.ReactNode;
    /** The element that triggers the tooltip */
    children: React.ReactElement;
    /** Direction of the tooltip relative to trigger. Default: TooltipDirection.Top */
    direction?: TooltipDirection;
    /** Alignment of the tooltip relative to trigger. Default: TooltipAlignment.Center */
    alignment?: TooltipAlignment;
    /** Visual theme of the tooltip. Default: 'dark' */
    theme?: Mode;
    /** Whether the tooltip is disabled. Default: false */
    disabled?: boolean;
    /** Additional className for the tooltip container */
    className?: string;
    /** Additional className for the trigger wrapper */
    triggerClassName?: string;
    /** Whether to show arrow/pointer. Default: true */
    showArrow?: boolean;
    /** Offset from trigger in pixels. Default: 8 */
    offset?: number;
    /** Custom z-index. Default: 9999 */
    zIndex?: number;
}
//# sourceMappingURL=types.d.ts.map