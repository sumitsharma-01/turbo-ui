/**
 * Helper functions for LoanAmountSelector component
 */

import {
  SIZE_PRESETS,
  RING_THICKNESS_RATIO,
  HANDLE_RADIUS_RATIO,
} from "./constants";
import type {
  LoanAmountSelectorSize,
  LoanAmountSelectorTextSize,
} from "./types";

/**
 * Resolve actual gauge size from preset or custom value (responsive)
 */
export const getActualGaugeSize = (
  customSize: number | undefined,
  isMobile: boolean,
  size: LoanAmountSelectorSize,
): number => {
  if (customSize != null) return customSize;
  return isMobile ? SIZE_PRESETS[size].mobile : SIZE_PRESETS[size].desktop;
};

/**
 * Compute ring dimensions from gauge size
 */
export const getRingDimensions = (actualSize: number) => {
  const ringThickness = actualSize * RING_THICKNESS_RATIO;
  const ringRadius = actualSize / 2;
  const handleRadius = actualSize * HANDLE_RADIUS_RATIO;
  const trackRadius = ringRadius - ringThickness / 2;
  return { ringThickness, ringRadius, handleRadius, trackRadius };
};

/**
 * Resolve effective text size (defaults to gauge size)
 */
export const getActualTextSize = (
  textSize: LoanAmountSelectorTextSize | undefined,
  size: LoanAmountSelectorSize,
): LoanAmountSelectorTextSize => textSize ?? size;

/**
 * Convert display percentage to angle in degrees (0° = top, clockwise)
 */
export const getAngleFromPercentage = (displayPercentage: number): number =>
  (displayPercentage / 100) * 360;

/**
 * Compute handle position on the ring from angle and ring dimensions
 */
export const getHandlePosition = (
  angle: number,
  ringRadius: number,
  ringThickness: number,
): { x: number; y: number } => {
  const trackRadius = ringRadius - ringThickness / 2;
  return calculateCircularPosition(angle, trackRadius, ringRadius, ringRadius);
};

/**
 * Compute gauge ring end-cap position from handle position
 */
export const getGaugeRingCapPosition = (
  handleX: number,
  handleY: number,
  ringThickness: number,
) => {
  const capSize = ringThickness;
  return {
    capSize,
    endCapX: handleX - capSize / 2,
    endCapY: handleY - capSize / 2,
  };
};

/**
 * Compute initial percentage and nearest node from amount (for sync on mount/config change)
 */
export const getInitialSyncFromAmount = (
  amount: number,
  minAmount: number,
  maxAmount: number,
  nodeCount: number,
): { percentage: number; node: number } => {
  const rawPercentage = calculatePercentageFromAmount(
    amount,
    minAmount,
    maxAmount,
    nodeCount,
  );
  const node = calculateNearestNode(rawPercentage, nodeCount);
  // Ensure percentage matches the node
  const percentage = nodeCount <= 0 ? rawPercentage : (node / nodeCount) * 100;
  return { percentage, node };
};

/**
 * Get snapped percentage from current node index
 */
export const getSnappedPercentage = (
  currentNode: number,
  nodeCount: number,
): number => (currentNode / nodeCount) * 100;

/**
 * Resolve display percentage: drag value while dragging, otherwise snapped
 */
export const getDisplayPercentage = (
  isDragging: boolean,
  dragPercentage: number,
  snappedPercentage: number,
): number => (isDragging ? dragPercentage : snappedPercentage);

/**
 * Calculate equal steps for each node with remainder in last segment
 * Node 1 starts at minAmount, node `nodeCount` is at maxAmount
 * @param minAmount - Minimum amount
 * @param maxAmount - Maximum amount
 * @param nodeCount - Total number of nodes
 * @returns Array of amounts for each node (length = nodeCount + 1, indexed 0 to nodeCount)
 */
export const calculateNodeSteps = (
  minAmount: number,
  maxAmount: number,
  nodeCount: number,
): number[] => {
  if (nodeCount <= 0) return [minAmount];
  if (nodeCount === 1) return [minAmount, maxAmount];

  const range = maxAmount - minAmount;

  // Handle zero range - all nodes at same value
  if (range === 0) {
    return Array(nodeCount + 1).fill(minAmount);
  }

  // We have nodeCount nodes (1 to nodeCount), so nodeCount-1 segments between them
  // Calculate base step floored to nearest 1000 to prevent intermediate nodes from exceeding maxAmount
  const rawStep = range / (nodeCount - 1);
  const baseStep = Math.floor(rawStep / 1000) * 1000;

  // If flooring to 1000 results in 0, use unrounded linear steps instead
  // This prevents zero-length segments
  if (baseStep === 0) {
    const nodeAmounts: number[] = [minAmount]; // Node 0 (not used in UI)

    for (let i = 1; i <= nodeCount; i++) {
      // Linear interpolation without rounding
      const amount = minAmount + (range * (i - 1)) / (nodeCount - 1);
      nodeAmounts.push(Math.round(amount));
    }

    // Ensure last node is exactly maxAmount
    nodeAmounts[nodeCount] = maxAmount;

    return nodeAmounts;
  }

  // Build node amounts array with floored steps
  const nodeAmounts: number[] = [minAmount]; // Node 0 (not used in UI)
  nodeAmounts.push(minAmount); // Node 1 (start position)

  // Add equal steps for nodes 2 to nodeCount-1
  for (let i = 2; i < nodeCount; i++) {
    nodeAmounts.push(minAmount + baseStep * (i - 1));
  }

  // Last node is always maxAmount (handles remainder)
  nodeAmounts.push(maxAmount);

  return nodeAmounts;
};

/**
 * Calculate angle from client coordinates relative to gauge center
 * @param clientX - Client X coordinate
 * @param clientY - Client Y coordinate
 * @param gaugeRect - Bounding rectangle of the gauge element
 * @returns Angle percentage (0-100)
 */
export const calculateAngleFromEvent = (
  clientX: number,
  clientY: number,
  gaugeRect: DOMRect,
): number => {
  const centerX = gaugeRect.left + gaugeRect.width / 2;
  const centerY = gaugeRect.top + gaugeRect.height / 2;

  const deltaX = clientX - centerX;
  const deltaY = clientY - centerY;

  // Calculate angle: 0° at top, clockwise
  let angle = Math.atan2(deltaX, -deltaY) * (180 / Math.PI);
  if (angle < 0) angle += 360;

  // Convert to percentage (0-100)
  const percentage = (angle / 360) * 100;
  return Math.max(0, Math.min(100, percentage));
};

/**
 * Calculate amount from percentage using equal node steps
 * @param percentage - Percentage (0-100)
 * @param minAmount - Minimum amount
 * @param maxAmount - Maximum amount
 * @param nodeCount - Total number of nodes
 * @returns Calculated amount
 */
export const calculateAmountFromPercentage = (
  percentage: number,
  minAmount: number,
  maxAmount: number,
  nodeCount: number,
): number => {
  // Handle edge case: if nodeCount is invalid, use linear mapping
  if (nodeCount <= 0) {
    const range = maxAmount - minAmount;
    return minAmount + (percentage / 100) * range;
  }

  // Get node steps
  const nodeAmounts = calculateNodeSteps(minAmount, maxAmount, nodeCount);

  // Calculate which segment we're in
  const nodePosition = (percentage / 100) * nodeCount;
  const lowerNodeIndex = Math.floor(nodePosition);
  const upperNodeIndex = Math.ceil(nodePosition);

  // Handle boundary cases
  if (lowerNodeIndex >= nodeCount) return maxAmount;
  if (upperNodeIndex < 1) return minAmount;

  // If we're exactly on a node
  if (lowerNodeIndex === upperNodeIndex) {
    return nodeAmounts[lowerNodeIndex];
  }

  // Interpolate between nodes
  const fraction = nodePosition - lowerNodeIndex;
  const lowerAmount = nodeAmounts[lowerNodeIndex];
  const upperAmount = nodeAmounts[upperNodeIndex];

  return lowerAmount + (upperAmount - lowerAmount) * fraction;
};

/**
 * Calculate percentage from amount using equal node steps
 * @param amount - Current amount
 * @param minAmount - Minimum amount
 * @param maxAmount - Maximum amount
 * @param nodeCount - Total number of nodes
 * @returns Percentage (0-100)
 */
export const calculatePercentageFromAmount = (
  amount: number,
  minAmount: number,
  maxAmount: number,
  nodeCount: number,
): number => {
  const range = maxAmount - minAmount;

  // Handle edge case: if nodeCount is invalid, use linear mapping
  if (nodeCount <= 0) {
    return range === 0 ? 0 : ((amount - minAmount) / range) * 100;
  }

  if (range === 0) return (1 / nodeCount) * 100; // Return node 1's percentage

  // Get node steps
  const nodeAmounts = calculateNodeSteps(minAmount, maxAmount, nodeCount);

  // Clamp amount to valid range
  const clampedAmount = Math.max(minAmount, Math.min(maxAmount, amount));

  // Find which segment the amount falls into
  let lowerNodeIndex = 0;
  for (let i = 0; i < nodeAmounts.length - 1; i++) {
    if (
      clampedAmount >= nodeAmounts[i] &&
      clampedAmount <= nodeAmounts[i + 1]
    ) {
      lowerNodeIndex = i;
      break;
    }
  }

  // Calculate position within segment
  const lowerAmount = nodeAmounts[lowerNodeIndex];
  const upperAmount = nodeAmounts[lowerNodeIndex + 1];
  const segmentRange = upperAmount - lowerAmount;
  const fraction =
    segmentRange === 0 ? 0 : (clampedAmount - lowerAmount) / segmentRange;

  // Convert to percentage
  const nodePosition = lowerNodeIndex + fraction;
  return (nodePosition / nodeCount) * 100;
};

/**
 * Calculate the nearest node based on percentage
 * @param percentage - Current percentage (0-100)
 * @param nodeCount - Total number of nodes
 * @returns Node index (0 to nodeCount)
 */
export const calculateNearestNode = (
  percentage: number,
  nodeCount: number,
): number => {
  if (nodeCount <= 0) return 0;
  const node = Math.round((percentage / 100) * nodeCount);
  return node;
};

/**
 * Snap percentage to nearest node
 * @param percentage - Current percentage (0-100)
 * @param nodeCount - Total number of nodes
 * @returns Snapped percentage
 */
export const snapToNode = (percentage: number, nodeCount: number): number => {
  if (nodeCount <= 0) return percentage;
  const node = calculateNearestNode(percentage, nodeCount);
  return (node / nodeCount) * 100;
};

/**
 * Calculate position for circular elements (handles, nodes, etc.)
 * @param angle - Angle in degrees (0° = top, clockwise)
 * @param radius - Radius of the circle
 * @param centerX - Center X coordinate
 * @param centerY - Center Y coordinate
 * @returns Object with x and y coordinates
 */
export const calculateCircularPosition = (
  angle: number,
  radius: number,
  centerX: number,
  centerY: number,
): { x: number; y: number } => {
  const angleRad = ((angle - 90) * Math.PI) / 180;
  const x = centerX + radius * Math.cos(angleRad);
  const y = centerY + radius * Math.sin(angleRad);
  return { x, y };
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
export const calculateNodePosition = (
  nodeIndex: number,
  nodeCount: number,
  radius: number,
  centerX: number,
  centerY: number,
): { x: number; y: number } => {
  // Guard against division by zero - default to angle 0 (top)
  const nodeAngle = nodeCount <= 0 ? 0 : (nodeIndex / nodeCount) * 360;
  return calculateCircularPosition(nodeAngle, radius, centerX, centerY);
};

/**
 * Check if device is mobile based on window width
 * @param width - Window width
 * @param breakpoint - Mobile breakpoint (default: 768px)
 * @returns True if mobile
 */
export const isMobileWidth = (width: number, breakpoint = 768): boolean => {
  return width < breakpoint;
};
