import type { Mode } from "@/utils/mode";
import FilterChip from "@cspl/filter-chip";
import Slider from "@cspl/slider";
import React, { useCallback } from "react";
import {
  filterRowsContainerVariants,
  filterRowVariants,
  rowLabelVariants,
} from "./styles";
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

const MultipleFacetView: React.FC<MultipleFacetViewProps> = ({
  filterRows,
  inverse,
  isOptionSelected,
  onFilterClick,
  mode,
  onView,
  ImageLoader,
}) => {
  const handleView = useCallback(
    (row: FilterRow, itemIndex: number) => {
      const item = row.items[itemIndex];
      if (item) {
        onView?.(item, row, itemIndex);
      }
    },
    [onView],
  );
  return (
    <div className={filterRowsContainerVariants()}>
      {filterRows.map((row) => (
        <div key={row.id} className={filterRowVariants()}>
          {/* Filter Items with Label */}
          <Slider
            cardsPerView={10}
            gap="0.5rem"
            edgeGap="0.75rem"
            disableSnap
            mode={mode}
            onView={(itemIndex) => handleView(row, itemIndex)}
          >
            {/* Row Label */}
            <div className={rowLabelVariants({ inverse })}>
              <p className="whitespace-collapse-collapse overflow-ellipsis overflow-hidden">
                {row.label}
              </p>
            </div>

            {row.items.map((item) => {
              const selected = isOptionSelected?.(item, row.filterCategory);
              return (
                <FilterChip
                  key={item.id}
                  label={item.label || item.display}
                  caption={item.caption || item.count}
                  customIcon={item.icon}
                  selected={selected}
                  inverse={inverse}
                  showIconBg={item.showIconBg}
                  onClick={() =>
                    onFilterClick?.(item, row.filterCategory, !selected)
                  }
                  disabled={item.disabled}
                  ImageLoader={ImageLoader}
                />
              );
            })}
          </Slider>
        </div>
      ))}
    </div>
  );
};

export default MultipleFacetView;
