import type React from "react";
import type { BadgeProps } from "@cspl/badge";
import type { WidgetHeader } from "@/utils/widget-header";
export interface ExpandableInfoTileHeader {
    title: string;
    isExpandable?: boolean;
    defaultExpanded?: boolean;
}
export interface ExpandableInfoTileItem {
    title: string;
    subtitle?: string;
    badge?: BadgeProps;
    cta?: WidgetHeader;
}
export interface ExpandableInfoTileProps {
    header?: ExpandableInfoTileHeader;
    items: ExpandableInfoTileItem[];
    onExpandedChange?: (expanded: boolean) => void;
    onItemCtaClick?: (event: React.MouseEvent<HTMLAnchorElement>, item: ExpandableInfoTileItem, index: number) => void;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map