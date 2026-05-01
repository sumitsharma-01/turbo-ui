import Slider from "@cspl/slider";
import React from "react";
import FilterCard from "./filter-card";
import { filterCardShimmerVariants } from "./styles";
import type { FilterRow, InlineSliderFilterProps } from "./types";

export interface SingleFacetViewProps {
  filterRows: FilterRow[];
  inverse: boolean;
  isOptionSelected?: InlineSliderFilterProps["isOptionSelected"];
  onFilterClick?: InlineSliderFilterProps["onFilterClick"];
  sliderConfiguration?: InlineSliderFilterProps["sliderConfiguration"];
  ImageLoader?: InlineSliderFilterProps["ImageLoader"];
}

const SingleFacetView: React.FC<SingleFacetViewProps> = ({
  filterRows,
  inverse,
  isOptionSelected,
  onFilterClick,
  sliderConfiguration,
  ImageLoader,
}) => {
  // Flatten all items from all rows for slider display
  const allItems = filterRows?.flatMap((row) =>
    row.items.map((item) => ({
      item,
      filterCategory: row.filterCategory,
    })),
  );
  const shouldShowShimmer = !allItems?.length;

  const { gap = "0.5rem", edgeGap = "0.75rem" } = sliderConfiguration ?? {};

  const cardsPerView = 10; //Since this is fixed width slider, we can set the cardsPerView to a fixed value

  return (
    <Slider
      cardsPerView={cardsPerView}
      gap={gap}
      edgeGap={edgeGap}
      disableSnap={true}
    >
      {shouldShowShimmer
        ? Array.from({ length: 5 }, (_, index) => (
            <div
              key={`filter-card-shimmer-${index}`}
              className={filterCardShimmerVariants()}
            />
          ))
        : allItems.map(({ item, filterCategory }) => {
            const selected = isOptionSelected?.(item, filterCategory);
            return (
              <FilterCard
                key={item.id}
                item={item}
                selected={selected}
                inverse={inverse}
                onClick={() => onFilterClick?.(item, filterCategory, !selected)}
                ImageLoader={ImageLoader}
              />
            );
          })}
    </Slider>
  );
};

export default SingleFacetView;
