/**
 * Helper functions for LoanAmountSelector component
 */
import type { LoanAmountSelectorSize, LoanAmountSelectorTextSize } from "./types";
/**
 * Resolve actual gauge size from preset or custom value (responsive)
 */
export declare const getActualGaugeSize: (customSize: number | undefined, isMobile: boolean, size: LoanAmountSelectorSize) => number;
/**
 * Compute ring dimensions from gauge size
 */
export declare const getRingDimensions: (actualSize: number) => {
    ringThickness: number;
    ringRadius: number;
    handleRadius: number;
    trackRadius: number;
};
/**
 * Resolve effective text size (defaults to gauge size)
 */
export declare const getActualTextSize: (textSize: LoanAmountSelectorTextSize | undefined, size: LoanAmountSelectorSize) => LoanAmountSelectorTextSize;
/**
 * Convert display percentage to angle in degrees (0° = top, clockwise)
 */
export declare const getAngleFromPercentage: (displayPercentage: number) => number;
/**
 * Compute handle position on the ring from angle and ring dimensions
 */
export declare const getHandlePosition: (angle: number, ringRadius: number, ringThickness: number) => {
    x: number;
    y: number;
};
/**
 * Compute gauge ring end-cap position from handle position
 */
export declare const getGaugeRingCapPosition: (handleX: number, handleY: number, ringThickness: number) => {
    capSize: number;
    endCapX: number;
    endCapY: number;
};
/**
 * Compute initial percentage and nearest node from amount (for sync on mount/config change)
 */
export declare const getInitialSyncFromAmount: (amount: number, minAmount: number, maxAmount: number, nodeCount: number) => {
    percentage: number;
    node: number;
};
/**
 * Get snapped percentage from current node index
 */
export declare const getSnappedPercentage: (currentNode: number, nodeCount: number) => number;
/**
 * Resolve display percentage: drag value while dragging, otherwise snapped
 */
export declare const getDisplayPercentage: (isDragging: boolean, dragPercentage: number, snappedPercentage: number) => number;
/**
 * Calculate equal steps for each node with remainder in last segment
 * Node 1 starts at minAmount, node `nodeCount` is at maxAmount
 * @param minAmount - Minimum amount
 * @param maxAmount - Maximum amount
 * @param nodeCount - Total number of nodes
 * @returns Array of amounts for each node (length = nodeCount + 1, indexed 0 to nodeCount)
 */
export declare const calculateNodeSteps: (minAmount: number, maxAmount: number, nodeCount: number) => number[];
/**
 * Calculate angle from client coordinates relative to gauge center
 * @param clientX - Client X coordinate
 * @param clientY - Client Y coordinate
 * @param gaugeRect - Bounding rectangle of the gauge element
 * @returns Angle percentage (0-100)
 */
export declare const calculateAngleFromEvent: (clientX: number, clientY: number, gaugeRect: DOMRect) => number;
/**
 * Calculate amount from percentage using equal node steps
 * @param percentage - Percentage (0-100)
 * @param minAmount - Minimum amount
 * @param maxAmount - Maximum amount
 * @param nodeCount - Total number of nodes
 * @returns Calculated amount
 */
export declare const calculateAmountFromPercentage: (percentage: number, minAmount: number, maxAmount: number, nodeCount: number) => number;
/**
 * Calculate percentage from amount using equal node steps
 * @param amount - Current amount
 * @param minAmount - Minimum amount
 * @param maxAmount - Maximum amount
 * @param nodeCount - Total number of nodes
 * @returns Percentage (0-100)
 */
export declare const calculatePercentageFromAmount: (amount: number, minAmount: number, maxAmount: number, nodeCount: number) => number;
/**
 * Calculate the nearest node based on percentage
 * @param percentage - Current percentage (0-100)
 * @param nodeCount - Total number of nodes
 * @returns Node index (0 to nodeCount)
 */
export declare const calculateNearestNode: (percentage: number, nodeCount: number) => number;
/**
 * Snap percentage to nearest node
 * @param percentage - Current percentage (0-100)
 * @param nodeCount - Total number of nodes
 * @returns Snapped percentage
 */
export declare const snapToNode: (percentage: number, nodeCount: number) => number;
/**
 * Calculate position for circular elements (handles, nodes, etc.)
 * @param angle - Angle in degrees (0° = top, clockwise)
 * @param radius - Radius of the circle
 * @param centerX - Center X coordinate
 * @param centerY - Center Y coordinate
 * @returns Object with x and y coordinates
 */
export declare const calculateCircularPosition: (angle: number, radius: number, centerX: number, centerY: number) => {
    x: number;
    y: number;
};
/**
 * Calculate node position on the ring
 * @param nodeIndex - Index of the node
 * @param nodeCount - Total number of nodes
 * @param radius - Radius of the circle
 * @param centerX - Center X coordinate
 * @param centerY - Center Y coordinate
 * @returns Object with x and y coordinates
 */
export declare const calculateNodePosition: (nodeIndex: number, nodeCount: number, radius: number, centerX: number, centerY: number) => {
    x: number;
    y: number;
};
/**
 * Check if device is mobile based on window width
 * @param width - Window width
 * @param breakpoint - Mobile breakpoint (default: 768px)
 * @returns True if mobile
 */
export declare const isMobileWidth: (width: number, breakpoint?: number) => boolean;
//# sourceMappingURL=helpers.d.ts.map