import React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
interface Redirection {
    action: string;
    data?: {
        url?: string;
        target?: string;
    };
    ga: Record<string, unknown>;
}
export interface SeoSectionExpandableListProps {
    widgetHeader: WidgetHeader;
    items: SeoSectionExpandableListItem[];
    configuration?: {
        pageLength?: number;
        numberOfItems?: number;
        theme?: string;
        backgroundColor?: string;
    };
    onItemClick?: (e: React.MouseEvent<HTMLAnchorElement>, item: SeoSectionExpandableListItem, itemIndex: number) => void;
    cta?: {
        text: string;
        leftIcon?: string;
        rightIcon?: string;
        redirection?: Redirection;
    };
    secondaryCta?: {
        text: string;
        leftIcon?: string;
        rightIcon?: string;
        redirection?: Redirection;
    };
    onViewAllClick?: (isExpanded: boolean) => void;
}
export interface SeoSectionExpandableListItem {
    url: string;
    description: string;
    trailingIcon?: string;
}
declare const SeoSectionExpandableList: React.FC<SeoSectionExpandableListProps>;
export default SeoSectionExpandableList;
//# sourceMappingURL=index.d.ts.map