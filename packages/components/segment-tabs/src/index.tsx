/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  containerVariants,
  sliderVariants,
  tabVariants,
  labelVariants,
  iconVariants,
  emptyStateContainerVariants,
  emptyStateImageWrapperVariants,
  emptyStateImageVariants,
  emptyStateTitleVariants,
  emptyStateDescriptionVariants,
  loadingContainerVariants,
  spinnerVariants,
} from "./styles";

/** Media configuration for empty state */
export interface EmptyStateMedia {
  /** URL of the media */
  url: string;
  /** Alt text for the image */
  alt?: string;
  /** Aspect ratio of the media (e.g., 1, 16/9) */
  aspectRatio?: number;
  /** Type of media */
  type?: "IMAGE";
}

/** Empty state data structure from backend */
export interface EmptyStateData {
  /** Media configuration */
  media?: EmptyStateMedia;
  /** Title/heading for empty state */
  title?: string;
  /** Description/subheading for empty state */
  description?: string;
}

export interface SegmentTab {
  /** UUID identifier from backend */
  id: string;
  /** Human-readable key (e.g., 'alerts', 'orders') - used as identifier when available */
  key?: string;
  /** Display label */
  label: string;
  /** Optional name field */
  name?: string;
  /** Leading icon as string */
  leadingIcon?: string;
  /** Trailing icon as string */
  trailingIcon?: string;
  /** Whether the tab is disabled */
  disabled?: boolean;
  /** Empty state data from backend */
  emptyData?: EmptyStateData;
}

export interface SegmentTabsProps {
  /** Array of tabs from backend (can include extra fields like emptyData) */
  tabs: SegmentTab[];
  /** Currently active tab identifier (uses key if available, otherwise id) */
  activeTabId: string;
  /** Callback when a tab is clicked (receives key if available, otherwise id) */
  onTabChange: (tabId: string) => void;
  /** Visual variant of the segment control */
  variant?: "light" | "dark" | "brand";
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Apply fully rounded style (border-radius: 99px) */
  rounded?: boolean;
  /** Additional className for the container */
  className?: string;
}

const SegmentTabs: React.FC<SegmentTabsProps> = ({
  tabs,
  activeTabId,
  onTabChange,
  variant = "light",
  size = "md",
  rounded = false,
  className,
}) => {
  // Find active tab index for CSS-based sliding
  const activeTabIndex = tabs.findIndex((tab) => {
    const tabIdentifier = tab.key || tab.id;
    return tabIdentifier === activeTabId;
  });

  const handleTabClick = (tabId: string, disabled?: boolean) => {
    if (disabled) return;
    onTabChange(tabId);
  };

  const tabCount = tabs.length;

  // Padding offset for slider (p-1 = 4px for sm/md, p-1.5 = 6px for lg)
  const paddingOffset = size === "lg" ? "0.375rem" : "0.25rem";

  return (
    <div
      className={cn(
        containerVariants({
          variant,
          size,
          rounded,
        }),
        className,
      )}
    >
      {/* Sliding indicator - CSS only */}
      {tabCount > 0 && activeTabIndex >= 0 && (
        <div
          className={cn(
            sliderVariants({
              variant,
              size,
              rounded,
            }),
          )}
          style={{
            width: `calc((100% - ${paddingOffset} * 2) / ${tabCount})`,
            transform: `translateX(${activeTabIndex * 100}%)`,
          }}
        />
      )}

      {tabs.map((tab) => {
        // Prefer key over id for matching and identification
        const tabIdentifier = tab.key || tab.id;
        const isActive = tabIdentifier === activeTabId;
        const isDisabled = tab.disabled;

        return (
          <button
            key={tab.id}
            type="button"
            className={cn(
              tabVariants({
                variant,
                size,
                rounded,
                active: isActive,
                disabled: isDisabled,
              }),
            )}
            onClick={() => handleTabClick(tabIdentifier, isDisabled)}
            disabled={isDisabled}
          >
            {tab.leadingIcon && (
              <span
                className={cn(
                  iconVariants({
                    variant,
                    size,
                    active: isActive,
                    disabled: isDisabled,
                  }),
                  "icon",
                  `icon-${tab.leadingIcon}`,
                  `${tab.leadingIcon}`,
                )}
              />
            )}

            <span
              className={cn(
                labelVariants({
                  variant,
                  size,
                  active: isActive,
                  disabled: isDisabled,
                }),
              )}
            >
              {tab.label}
            </span>

            {tab.trailingIcon && (
              <span
                className={cn(
                  iconVariants({
                    variant,
                    size,
                    active: isActive,
                    disabled: isDisabled,
                  }),
                  "icon",
                  `icon-${tab.trailingIcon}`,
                  `${tab.trailingIcon}`,
                )}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

/** Props for TabSpinner component */
export interface TabSpinnerProps {
  /** Size variant of the spinner */
  size?: "sm" | "md" | "lg";
  /** Additional className */
  className?: string;
}

/**
 * TabSpinner component for loading states
 * Uses design tokens with rem-based sizing
 */
export const TabSpinner: React.FC<TabSpinnerProps> = ({
  size = "md",
  className,
}) => {
  return (
    <div
      className={cn(spinnerVariants({ size }), className)}
      role="status"
      aria-label="Loading"
    ></div>
  );
};

/** Props for EmptyState component */
export interface EmptyStateProps {
  /** Empty state data containing media, title, and description */
  data?: EmptyStateData;
  /** Additional className for the container */
  className?: string;
  /** Loading state */
  isLoading?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  data,
  className = "",
  isLoading = false,
}) => {
  // Show loading state
  if (isLoading) {
    return (
      <div className={cn(loadingContainerVariants(), className)}>
        <TabSpinner />
      </div>
    );
  }

  // Destructure data
  const { media, title, description } = data || {};

  return (
    <div className={cn(emptyStateContainerVariants(), className)}>
      {/* Media Section */}
      {media?.url && (
        <div className={cn(emptyStateImageWrapperVariants())}>
          <img
            src={media.url}
            alt={media.alt || title || "Empty state"}
            className={cn(emptyStateImageVariants())}
            style={{
              aspectRatio: media.aspectRatio || 1,
            }}
          />
        </div>
      )}

      {/* Title */}
      {title && <h3 className={cn(emptyStateTitleVariants())}>{title}</h3>}

      {/* Description */}
      {description && (
        <p className={cn(emptyStateDescriptionVariants())}>{description}</p>
      )}
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default SegmentTabs;
