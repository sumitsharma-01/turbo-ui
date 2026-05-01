import React from "react";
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
export declare const HeaderLayout: React.FC<HeaderLayoutProps>;
export default HeaderLayout;
//# sourceMappingURL=index.d.ts.map