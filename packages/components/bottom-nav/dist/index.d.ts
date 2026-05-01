import React from "react";
import { type VariantProps } from "class-variance-authority";
export interface NavItem {
    id: string;
    label: string;
    icon: string;
    /** Icon class for selected/active state. Defaults to `icon` when not set. */
    selectedIcon?: string;
    /** Color for non-active state. When set, overrides theme default. */
    color?: string;
    /** Color for active/selected state. When set, overrides theme default. */
    selectedColor?: string;
    /** URL for the nav item. When provided, renders as an `<a>` tag for SEO crawlability. */
    href?: string;
}
export interface BottomNavProps extends VariantProps<typeof bottomNavVariants> {
    navItems?: NavItem[];
    activeTab?: string;
    onTabChange?: (tabId: string, e: React.MouseEvent) => void;
    theme?: "light" | "dark";
    hideOnScroll?: boolean;
    className?: string;
}
declare const bottomNavVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
    isHidden?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare const BottomNav: React.FC<BottomNavProps>;
export default BottomNav;
//# sourceMappingURL=index.d.ts.map