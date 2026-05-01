/**
 * InlineBanner Component Types
 * Inline alert component for displaying feedback messages
 */

/** Banner state/variant - determines the semantic meaning and icon */
export type InlineBannerState =
  | "warning"
  | "success"
  | "error"
  | "info"
  | "brand";

/** Banner theme - determines the visual appearance (light/dark) */
export type InlineBannerTheme = "light" | "dark";

/** Banner layout - determines the action button type */
export type InlineBannerLayout = "text-button" | "icon-button";

/** Action button configuration */
export interface InlineBannerAction {
  /** Text to display on the action button (only for text-button layout) */
  text?: string;
  /** Click handler for the action button */
  onClick?: () => void;
}

/** Main InlineBanner component props */
export interface InlineBannerProps {
  /** Title text displayed prominently */
  title: string;

  /** Description text displayed below the title */
  description?: string;

  /** Banner state/variant - determines color scheme and default icon */
  state?: InlineBannerState;

  /** Banner theme - light (subtle) or dark (solid/inverse) */
  theme?: InlineBannerTheme;

  /** Layout type - text-button shows pill button, icon-button shows close X */
  layout?: InlineBannerLayout;

  /** Whether to show the leading icon */
  showIcon?: boolean;

  /** Whether to show the action button */
  showAction?: boolean;

  /** Action button configuration */
  action?: InlineBannerAction;

  /** Additional CSS classes */
  className?: string;
}

/** Icon configuration per state */
export interface StateIconConfig {
  /** Icon name for light theme */
  light: string;
  /** Icon name for dark theme */
  dark: string;
}

/** State to icon mapping */
export const STATE_ICONS: Record<InlineBannerState, StateIconConfig> = {
  warning: {
    light: "info-filled",
    dark: "info-filled",
  },
  success: {
    light: "circle-check-filled",
    dark: "circle-check-filled",
  },
  error: {
    light: "info-filled",
    dark: "info-filled",
  },
  info: {
    light: "info-filled",
    dark: "info-filled",
  },
  brand: {
    light: "info-filled",
    dark: "info-filled",
  },
};
