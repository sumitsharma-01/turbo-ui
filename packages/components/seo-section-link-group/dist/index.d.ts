import type { WidgetHeader } from "@/utils/widget-header";
import React from "react";
export interface SeoSectionLinkGroupProps {
    widgetHeader: WidgetHeader;
    items: SeoSectionLinkGroupItem[];
    configuration?: {
        pageLength?: number;
        theme?: "light" | "dark";
    };
    onItemClick?: (e: React.MouseEvent<HTMLAnchorElement>, item: SeoSectionLinkGroupItem, chunkIndex: number, itemIndex: number) => void;
    baseUrl?: string;
}
export interface SeoSectionLinkGroupItem {
    url: string;
    description: string;
}
declare const SeoSectionLinkGroup: React.FC<SeoSectionLinkGroupProps>;
export default SeoSectionLinkGroup;
//# sourceMappingURL=index.d.ts.map