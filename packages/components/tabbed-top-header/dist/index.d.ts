import type { IconName } from "@/packages/theme/src";
import React from "react";
export interface NavigationTab {
    id: string;
    text: string;
    icon?: string;
    image?: string;
    active?: boolean;
    onClick?: () => void;
}
export interface BannerContent {
    content: React.ReactNode;
    size?: "small" | "large";
}
export interface FilterItem {
    id: string;
    label: string;
    icon?: IconName;
    onClick?: () => void;
}
export interface TabbedTopHeaderProps {
    /** Background color for the header */
    backgroundColor?: string;
    /** Navigation tabs */
    tabs?: NavigationTab[];
    /** Tab style: 'full' (with images, 70px height) or 'chip' (text-only pills, 40px height) */
    tabStyle?: "full" | "chip";
    /** Show search bar */
    showSearch?: boolean;
    /** Search placeholder text */
    searchPlaceholder?: string;
    /** Search click handler */
    onSearchClick?: () => void;
    /** Show action icon button (heart/like) */
    showActionIcon?: boolean;
    /** Action icon click handler */
    onActionIconClick?: () => void;
    /** Banner content slot */
    banner?: BannerContent;
    /** Filter items */
    filters?: FilterItem[];
    /** Additional className */
    className?: string;
    /** Image loader component for custom image loading */
    ImageLoader?: React.ComponentType<{
        src: string;
        alt: string;
        className?: string;
    }>;
}
declare const TabbedTopHeader: React.FC<TabbedTopHeaderProps>;
export default TabbedTopHeader;
//# sourceMappingURL=index.d.ts.map