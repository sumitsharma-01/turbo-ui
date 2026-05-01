/* istanbul ignore file */
import React, { useCallback } from "react";
import { cn } from "@/utils/cn";
import { pxToRem } from "@cspl/theme";
import Slider from "@cspl/slider";
import { ChoiceTile } from "@cspl/choice-tile";
import type { ChoiceTilesProps, ChoiceTileItem } from "./types";

const ChoiceTiles: React.FC<ChoiceTilesProps> = ({
  configuration,
  items,
  ImageLoader,
  edgeGap = "0.6rem",
  onItemClick,
  onView,
}) => {
  const handleItemClick = useCallback(
    (e: React.MouseEvent, item: ChoiceTileItem) => {
      e.preventDefault();
      onItemClick?.(item);
    },
    [onItemClick],
  );

  const handleView = useCallback(
    (columnIndex: number) => {
      // Get all items from column index across all rows
      const columnItems =
        items?.map((row) => row[columnIndex]).filter(Boolean) || [];
      onView?.(columnItems, columnIndex);
    },
    [items, onView],
  );

  const { gap = 8 } = configuration ?? {};
  const gapValue = pxToRem(gap);

  // Flatten items array (items is array of arrays)
  const flattenedItems = items?.flat() || [];

  return (
    <div
      className={cn(
        "flex flex-col gap-120 px-120 py-80 w-full",
        configuration?.addExtraPadding && "mt-120 mb-120",
      )}
      style={
        configuration?.backgroundColor
          ? { backgroundColor: configuration.backgroundColor }
          : undefined
      }
    >
      {/* Tiles container - wrapped with Slider */}
      <Slider
        cardsPerView={configuration?.cardsPerView || 2.5}
        gap={gapValue}
        edgeGap={edgeGap}
        onView={handleView}
        disableSnap={true}
      >
        {flattenedItems.map((item) => (
          <ChoiceTile
            key={item.id}
            item={item}
            fixedHeight="h-[4.125rem]"
            onItemClick={(e) => handleItemClick(e, item)}
            ImageLoader={ImageLoader}
          />
        ))}
      </Slider>
    </div>
  );
};

export { ChoiceTile } from "@cspl/choice-tile";
export type {
  ChoiceTilesProps,
  ChoiceTileItem,
  Configuration,
  Media,
  Redirection,
} from "./types";
export default ChoiceTiles;
