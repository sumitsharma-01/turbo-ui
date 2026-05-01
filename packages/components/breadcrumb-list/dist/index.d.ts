import React from "react";
export interface BreadcrumbItemRedirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: {
        url?: string;
        isSeo?: boolean;
    };
    buTag?: string;
}
export interface BreadcrumbItem {
    id: string;
    text: string;
    redirection?: BreadcrumbItemRedirection;
}
export interface BreadcrumbListProps {
    items: BreadcrumbItem[];
    onItemClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLSpanElement>, item: BreadcrumbItem, index: number) => void;
    addSchema?: boolean;
    selectedItemIndex?: number;
    configuration?: {
        theme?: "light" | "dark";
    };
}
declare const BreadcrumbList: React.FC<BreadcrumbListProps>;
export default BreadcrumbList;
//# sourceMappingURL=index.d.ts.map