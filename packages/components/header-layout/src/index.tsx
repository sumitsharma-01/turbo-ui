import React from "react";
import { cn } from "@/utils/cn";
import {
  headerVariants,
  leftSectionVariants,
  centerSectionVariants,
  rightSectionVariants,
  actionItemVariants,
} from "./styles";

export interface HeaderLayoutProps {
  /** Left action - always visible and required (back button, menu, logo, etc.) */
  leftAction: React.ReactNode;

  /** Center content - optional, auto-truncates on overflow (title, search, progress, etc.) */
  centerContent?: React.ReactNode;

  /** Right actions - flexible number of actions with auto-spacing (save, share, menu, profile, etc.) */
  rightActions?: React.ReactNode[];

  /** Container className for custom styling */
  className?: string;

  /** Accessibility label for the header */
  ariaLabel?: string;

  /** Custom gap between elements (default: 8px) */
  gap?: number;

  /** Additional props for the header element */
  headerProps?: React.HTMLAttributes<HTMLElement>;
}

// Map gap values to CVA variants
const getGapVariant = (gap: number): 4 | 8 | 12 | 16 | 20 | 24 => {
  if (gap <= 4) return 4;
  if (gap <= 8) return 8;
  if (gap <= 12) return 12;
  if (gap <= 16) return 16;
  if (gap <= 20) return 20;
  return 24;
};

/**
 * HeaderLayout - Flexible Headless Header Component
 *
 * A universal header layout that works across all contexts:
 * - Mobile app headers (navigation, location, chat, etc.)
 * - Desktop modal headers (dialogs, forms, confirmations)
 * - Desktop panel headers (sidebars, drawers, properties)
 * - Web component headers (cards, widgets, sections)
 * - Toolbar layouts (editors, media players, games)
 *
 * Features:
 * ✅ 1 required left action slot
 * ✅ 1 optional center content slot (auto-truncates)
 * ✅ Up to 3 right action slots (auto-spacing)
 * ✅ Responsive behavior built-in
 * ✅ Full accessibility support
 * ✅ Zero styling opinions - pure layout structure
 * ✅ Works with any React components
 *
 * @example
 * // Mobile navigation header
 * <HeaderLayout
 *   leftAction={<BackButton onClick={goBack} />}
 *   centerContent={<PageTitle>Settings</PageTitle>}
 *   rightActions={[<SaveButton onClick={save} />]}
 * />
 *
 * @example
 * // Desktop modal header
 * <HeaderLayout
 *   leftAction={<ModalTitle>Edit Profile</ModalTitle>}
 *   rightActions={[<CloseButton onClick={close} />]}
 *   className="modal-header border-b p-4"
 * />
 *
 * @example
 * // Location-based header (original mobile-header use case)
 * <HeaderLayout
 *   leftAction={<LocationSelector city="Mumbai" area="Andheri" />}
 *   rightActions={[<NotificationButton />, <ProfileAvatar />]}
 * />
 */
export const HeaderLayout: React.FC<HeaderLayoutProps> = ({
  leftAction,
  centerContent,
  rightActions = [],
  className,
  ariaLabel = "Header",
  gap = 8,
  headerProps = {},
}) => {
  // Get the appropriate gap variant
  const gapVariant = getGapVariant(gap);

  return (
    <header
      role="banner"
      aria-label={ariaLabel}
      className={cn(
        headerVariants({ gap: gapVariant }),
        "grid-cols-[auto_1fr_auto]",
        className,
      )}
      {...headerProps}
      style={{
        gridTemplateAreas: '"left center right"',
      }}
    >
      <div
        className={cn(leftSectionVariants())}
        style={{ gridArea: "left" }}
        role="group"
        aria-label="Primary action"
      >
        {leftAction}
      </div>

      {/* Center Content Section - Optional with CSS-only truncation */}
      {centerContent && (
        <div
          className={cn(centerSectionVariants())}
          style={{ gridArea: "center" }}
          role="group"
          aria-label="Header content"
        >
          {centerContent}
        </div>
      )}

      {/* Right Actions Section - Flexible number of actions */}
      {rightActions.length > 0 && (
        <div
          className={cn(rightSectionVariants({ gap: gapVariant }))}
          style={{ gridArea: "right" }}
          role="group"
          aria-label={`${rightActions.length} header actions`}
        >
          {rightActions.map((action: React.ReactNode, index: number) => (
            <div key={index} className={cn(actionItemVariants())}>
              {action}
            </div>
          ))}
        </div>
      )}
    </header>
  );
};

// Export as default for convenience
export default HeaderLayout;
