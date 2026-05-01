import React from "react";
import type { FilterItem } from "./types";
export interface FilterCardProps {
    item: FilterItem;
    selected?: boolean;
    inverse?: boolean;
    onClick?: () => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const FilterCard: React.FC<FilterCardProps>;
export default FilterCard;
//# sourceMappingURL=filter-card.d.ts.map