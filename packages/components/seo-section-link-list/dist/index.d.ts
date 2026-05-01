import type { WidgetHeader } from "@/utils/widget-header";
import React from "react";
export interface SeoSectionLinkListProps {
    widgetHeader?: WidgetHeader;
    items: SeoSectionLinkListCategory[];
    configuration?: {
        backgroundColor?: string;
        gap?: number;
        openFirstByDefault?: boolean;
        theme?: "light" | "dark";
    };
    onItemClick?: (e: React.MouseEvent<HTMLAnchorElement>, item: SeoSectionLinkListLink) => void;
    onView?: (item: SeoSectionLinkListCategory) => void;
    baseUrl?: string;
}
export interface SeoSectionLinkListLink {
    cityCode: string;
    key: string;
    title: string;
    description: string;
    url: string;
}
export interface SeoSectionLinkListCategory {
    title: string;
    heading: string;
    category: string;
    links: SeoSectionLinkListLink[];
}
declare const SeoSectionLinkList: React.FC<SeoSectionLinkListProps>;
export default SeoSectionLinkList;
//# sourceMappingURL=index.d.ts.map