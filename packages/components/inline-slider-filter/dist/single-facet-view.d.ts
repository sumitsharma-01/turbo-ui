import React from "react";
import type { FilterRow, InlineSliderFilterProps } from "./types";
export interface SingleFacetViewProps {
    filterRows: FilterRow[];
    inverse: boolean;
    isOptionSelected?: InlineSliderFilterProps["isOptionSelected"];
    onFilterClick?: InlineSliderFilterProps["onFilterClick"];
    sliderConfiguration?: InlineSliderFilterProps["sliderConfiguration"];
    ImageLoader?: InlineSliderFilterProps["ImageLoader"];
}
declare const SingleFacetView: React.FC<SingleFacetViewProps>;
export default SingleFacetView;
//# sourceMappingURL=single-facet-view.d.ts.map