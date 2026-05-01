import { type FiltersBarProps } from "@cspl/filters-bar";
import React from "react";
export interface LogoConfig {
    url: string;
    alt?: string;
}
export interface TopHeaderProps {
    logo?: LogoConfig;
    showUseAppButton?: boolean;
    showSearchBar?: boolean;
    searchPlaceholder?: string;
    showLikeIcon?: boolean;
    likeLink?: string;
    filtersBarProps?: FiltersBarProps;
    actions?: {
        onUseAppClick?: () => void;
        onMenuClick?: () => void;
        onSearchClick?: (e?: React.MouseEvent<HTMLElement>) => void;
        onLikeClick?: () => void;
    };
    /** Configuration */
    configuration?: {
        theme?: "dark" | "light";
        backgroundColor?: string;
    };
}
declare const TopHeader: React.MemoExoticComponent<({ logo, showUseAppButton, showSearchBar, searchPlaceholder, showLikeIcon, likeLink, filtersBarProps, actions, configuration, }: TopHeaderProps) => import("react/jsx-runtime").JSX.Element>;
export default TopHeader;
//# sourceMappingURL=index.d.ts.map