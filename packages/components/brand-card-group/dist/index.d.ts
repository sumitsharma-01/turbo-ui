import type { WidgetHeader } from "@/utils/widget-header";
import BrandCard, { type BrandItem } from "@cspl/brand-card";
import React from "react";
import type { ButtonCTA } from "@cspl/button";
export interface BrandCardGroupProps {
    widgetHeader?: WidgetHeader;
    items: BrandItem[][];
    searchBar?: {
        visible?: boolean;
        placeholder?: string;
        value?: string;
        onChange?: (value: string) => void;
        onSearch?: (value: string) => void;
    };
    cta?: {
        text: string;
        onClick?: (event: React.MouseEvent<HTMLButtonElement>, cta: ButtonCTA) => void;
        variant?: "primary" | "secondary";
    };
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onBrandClick?: (event: React.MouseEvent<HTMLDivElement>, brand: BrandItem, index: number) => void;
}
declare const BrandCardGroup: React.FC<BrandCardGroupProps>;
export { BrandCard };
export default BrandCardGroup;
//# sourceMappingURL=index.d.ts.map