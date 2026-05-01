import React from "react";
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface Media {
    url: string;
    alt?: string;
    type?: string;
    lazy?: boolean;
}
export interface NotchTabItem {
    id: string;
    key: string;
    text: string;
    media?: Media;
    redirection?: Redirection;
}
export interface NotchTabsProps {
    items: NotchTabItem[];
    /** Selected tab index; omit for no default selection (no blue sliding indicator). */
    activeIndex?: number;
    onTabChange?: (index: number, item: NotchTabItem, event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    className?: string;
    showIcon?: boolean;
    animationDuration?: number;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const NotchTabs: React.FC<NotchTabsProps>;
export { NotchTabs };
export default NotchTabs;
//# sourceMappingURL=index.d.ts.map