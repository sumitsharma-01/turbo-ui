/* istanbul ignore file */
import type { IconName } from "@cspl/theme";

// Redirection interface for action handling
export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL" | string;
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

// Contract-based types (matching contract.json structure)
export interface FABConfiguration {
  theme?: "dark" | "light";
}

export interface FABLabel {
  text: string;
}

export interface FABMenuItem {
  id: string;
  label: FABLabel;
  icon: string;
  rightIcon?: string;
  disabled?: boolean;
  redirection?: Redirection;
}

export type EdgePosition = "left" | "right";

export interface FABPosition {
  x: number;
  y: number;
  edge: EdgePosition;
}

export interface SafeAreaMargin {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

export interface FloatingActionButtonProps {
  /** Portal container ID */
  id?: string;

  // Contract-based props (matching contract.json structure - data object)
  /** Main icon for the FAB button */
  mainIcon?: string;
  /** Whether the FAB is disabled */
  disabled?: boolean;
  /** Whether the FAB is draggable */
  draggable?: boolean;
  /** Icon when menu is closed */
  inactiveIcon?: string;
  /** Icon when menu is open */
  activeIcon?: string;
  /** Configuration object from contract */
  configuration?: FABConfiguration;
  /** Array of menu items from contract */
  items?: FABMenuItem[];

  // Additional component props
  /** Controlled expanded state */
  isExpanded?: boolean;
  /** Show dimmer overlay when expanded */
  showDimmer?: boolean;
  /** Initial position of the FAB (deprecated - use initialEdge instead) */
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  /** Initial edge for the FAB to snap to */
  initialEdge?: EdgePosition;
  /** Safe area margin from edges in pixels (default: 16) or object with top, right, bottom, left */
  safeAreaMargin?: number | SafeAreaMargin;

  // Callbacks
  /** Callback when FAB is toggled */
  onToggle?: (expanded: boolean) => void;
  /** Callback when FAB main button is clicked */
  onClick?: () => void;
  /** Callback when menu item is clicked */
  onMenuItemClick?: (item: FABMenuItem, redirection?: Redirection) => void;
  /** Callback when position changes */
  onPositionChange?: (position: FABPosition) => void;
}

// Legacy type for backward compatibility
export interface FABConfig {
  inactiveBackground?: string;
  inactiveIconColor?: string;
  inactiveIcon?: IconName;
  activeBackground?: string;
  activeIconColor?: string;
  activeIcon?: IconName;
}
