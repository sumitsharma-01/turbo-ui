import type { IconName } from "@cspl/theme";
export interface NavItem {
    id: string;
    label: string;
    icon: IconName;
    activeIcon?: IconName;
}
export interface BottomTabBarProps {
    navItems?: NavItem[];
    activeTab?: string;
    onTabChange?: (tabId: string) => void;
    hideOnScroll?: boolean;
    showHomeIndicator?: boolean;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map