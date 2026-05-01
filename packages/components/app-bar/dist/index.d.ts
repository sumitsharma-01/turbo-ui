import { type IntersectionObserverEntry } from "@cspl/observer";
import React from "react";
import type { MediaConfig } from "@/utils/content-types";
export interface TabRedirection {
    action: string;
    data?: {
        url?: string;
        target?: string;
    };
    ga: Record<string, unknown>;
}
export interface TabData {
    id: string;
    text: string;
    icon: string | {
        id: string;
        alt?: string;
        url?: string;
        fallbackUrl?: string;
        type?: string;
    };
    selectedIcon: string | {
        id: string;
        alt?: string;
        url?: string;
        fallbackUrl?: string;
        type?: string;
    };
    color: string;
    theme: "dark" | "light";
    redirection?: TabRedirection;
    placeholder?: {
        fixed: string;
        animated: string[];
    };
    completed?: boolean;
    media?: MediaConfig;
    selectedMedia?: MediaConfig;
    tag?: {
        text: string;
        mode?: "light" | "dark";
    };
    badgeCount?: number | string;
}
export interface MobileTabsProps {
    tabs: TabData[];
    activeTab: number;
    onTabChange?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, tab: TabData, index: number) => void;
    onView?: (index: number, entries: IntersectionObserverEntry[]) => void;
    theme?: "light" | "dark";
    config?: {
        disableAnimation?: boolean;
        viewThreshold?: number;
        variant?: "rooftop" | "header";
        tabsVariant?: "small" | "large";
    };
    tabVariant?: "image" | "icon" | "";
    backgroundColor?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const MobileTabs: ({ tabs, activeTab, onTabChange, theme, config, onView, tabVariant, backgroundColor, ImageLoader, }: MobileTabsProps) => import("react/jsx-runtime").JSX.Element;
export default MobileTabs;
//# sourceMappingURL=index.d.ts.map