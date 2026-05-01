import React from "react";
import { cn } from "@/utils/cn";
import type { InlineBannerProps } from "./types";
import { STATE_ICONS } from "./types";
import {
  inlineBannerContainerVariants,
  inlineBannerIconVariants,
  inlineBannerContentVariants,
  inlineBannerTitleStyles,
  inlineBannerDescriptionStyles,
  inlineBannerPillButtonVariants,
  inlineBannerPillButtonTextStyles,
  inlineBannerIconButtonVariants,
  inlineBannerCloseIconVariants,
  inlineBannerOverlayStyles,
  inlineBannerShadowStyles,
} from "./styles";

/**
 * InlineBanner Component
 *
 * An inline alert component for displaying feedback messages with various states and themes.
 * Supports warning, success, error, and info states with light and dark themes.
 *
 * @example
 * ```tsx
 * <InlineBanner
 *   title="New Message Alert"
 *   description="New message received!"
 *   state="success"
 *   theme="dark"
 *   action={{ text: "Undo", onClick: () => {} }}
 * />
 * ```
 */
const InlineBanner: React.FC<InlineBannerProps> = ({
  title,
  description,
  state = "warning",
  theme = "light",
  layout = "text-button",
  showIcon = true,
  showAction = true,
  action,
  className,
}) => {
  // Get the appropriate icon based on state
  const iconConfig = STATE_ICONS[state];
  const iconName = theme === "light" ? iconConfig.light : iconConfig.dark;

  // Handle action button click
  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    action?.onClick?.();
  };

  return (
    <div
      role="alert"
      aria-live="polite"
      data-testid="inline-banner"
      className={cn(
        inlineBannerContainerVariants({ state, theme }),
        inlineBannerShadowStyles,
        className,
      )}
    >
      {/* Leading Icon */}
      {showIcon && (
        <div
          data-testid="inline-banner-icon"
          className={inlineBannerIconVariants({ state, theme })}
        >
          <span
            className={cn("icon", `icon-${iconName}`, iconName, "text-2xl")}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Content Container */}
      <div className={inlineBannerContentVariants({ theme })}>
        {/* Title */}
        <p
          data-testid="inline-banner-title"
          className={inlineBannerTitleStyles}
        >
          {title}
        </p>

        {/* Description */}
        {description && (
          <p
            data-testid="inline-banner-description"
            className={inlineBannerDescriptionStyles}
          >
            {description}
          </p>
        )}
      </div>

      {/* Action Button */}
      {showAction && action && (
        <>
          {layout === "text-button" ? (
            <button
              type="button"
              data-testid="inline-banner-action"
              className={inlineBannerPillButtonVariants({ state, theme })}
              onClick={handleActionClick}
              aria-label={action.text || "Action"}
            >
              <span className={inlineBannerPillButtonTextStyles}>
                {action.text || "Undo"}
              </span>
            </button>
          ) : (
            <button
              type="button"
              data-testid="inline-banner-close"
              className={inlineBannerIconButtonVariants({ theme })}
              onClick={handleActionClick}
              aria-label="Close"
            >
              <span
                className={cn(
                  inlineBannerCloseIconVariants({ theme }),
                  "icon icon-cross-large-outline cross-large-outline",
                )}
                aria-hidden="true"
              />
            </button>
          )}
        </>
      )}

      {/* Inner shadow overlay for subtle border effect */}
      <div aria-hidden="true" className={inlineBannerOverlayStyles} />
    </div>
  );
};

export default InlineBanner;

export type {
  InlineBannerProps,
  InlineBannerState,
  InlineBannerTheme,
  InlineBannerLayout,
  InlineBannerAction,
} from "./types";
