import React from "react";
import { cn } from "@/utils/cn";
import IconButton from "@cspl/icon-button";
import LinkButton from "@cspl/link-button";
import {
  popoverHeaderVariants,
  headerTextContainerVariants,
  headerTitleVariants,
  headerSubtitleVariants,
} from "./styles";
import type { PopoverHeaderProps } from "./types";

/**
 * PopoverHeader - Header section of the Popover component
 *
 * Features:
 * - Title (required)
 * - Optional subtitle/description
 * - Right action: close icon button, link button, or nothing
 */
export const PopoverHeader: React.FC<PopoverHeaderProps> = ({
  title,
  subtitle,
  actionType,
  onActionClick,
  linkText = "View All",
  className,
}) => {
  return (
    <div
      className={cn(
        popoverHeaderVariants({ hasSubtitle: !!subtitle }),
        className,
      )}
      data-testid="popover-header"
    >
      {/* Title and subtitle container */}
      <div className={headerTextContainerVariants()}>
        <h3 className={headerTitleVariants()} title={title}>
          {title}
        </h3>
        {subtitle && (
          <p className={headerSubtitleVariants()} title={subtitle}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Right action - close icon, link button, or nothing */}
      {actionType === "close" && (
        <IconButton
          onClick={onActionClick}
          theme="light"
          icon="cross-large-outline"
          data-testid="popover-header-close"
          aria-label="Close"
          size="base"
        />
      )}
      {actionType === "link" && (
        <div data-testid="popover-header-link">
          <LinkButton
            size="md"
            tone="brand"
            widgetHeader={{
              cta: {
                text: linkText,
              },
            }}
            onLinkClick={onActionClick}
          />
        </div>
      )}
    </div>
  );
};

export default PopoverHeader;
