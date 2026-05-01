import type { Mode } from "@/utils/mode";
import React from "react";
import type { FilterItem, FilterRow, InlineSliderFilterProps } from "./types";
export interface MultipleFacetViewProps {
    filterRows: FilterRow[];
    inverse: boolean;
    isOptionSelected?: InlineSliderFilterProps["isOptionSelected"];
    onFilterClick?: InlineSliderFilterProps["onFilterClick"];
    mode: Mode;
    onView: (item: FilterItem, row: FilterRow, itemIndex: number) => void;
    ImageLoader?: InlineSliderFilterProps["ImageLoader"];
}
declare const MultipleFacetView: React.FC<MultipleFacetViewProps>;
export default MultipleFacetView;
//# sourceMappingURL=multiple-facet-view.d.ts.map