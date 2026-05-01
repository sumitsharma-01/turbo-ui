import React from "react";
import { cn } from "@/utils/cn";
import Chip from "@cspl/chip";
import type { ChipProps } from "@cspl/chip";

export interface ChipSliderItem {
  /** Unique identifier for the chip */
  id: string;
  /** The text label to display */
  label: string;
  /** Leading icon (icon font class or image URL) */
  leadingIcon?: string;
  /** Trailing icon (icon font class or image URL) */
  trailingIcon?: string;
  /** Whether the chip is disabled */
  disabled?: boolean;
}

export interface ChipSliderProps {
  /** Rows of chips — single array for one-line, nested arrays for multi-line */
  items: ChipSliderItem[][];
  /** Array of selected chip IDs (controlled, multi-select) */
  selectedIds?: string[];
  /** Called when a chip is clicked — receives the chip id */
  onChipClick?: (id: string) => void;
  /** Size variant passed to each Chip */
  chipSize?: ChipProps["size"];
  /** Theme variant passed to each Chip */
  chipTheme?: ChipProps["chipTheme"];
  /** Visual variant passed to each Chip */
  chipVariant?: ChipProps["variant"];
  /** Additional CSS classes for the outer container */
  className?: string;
}

const ChipSlider: React.FC<ChipSliderProps> = ({
  items,
  selectedIds = [],
  onChipClick,
  chipSize = "default",
  chipTheme,
  chipVariant = "default",
  className,
}) => {
  const selectedSet = new Set(selectedIds);

  const renderChipRow = (rowItems: ChipSliderItem[]) => {
    if (!rowItems || rowItems.length === 0) return null;

    return (
      <div className="flex flex-row flex-nowrap gap-80 pr-80">
        {rowItems.map((item) => {
          const isActive = selectedSet.has(item.id);
          return (
            <Chip
              key={item.id}
              id={item.id}
              label={item.label}
              leadingIcon={item.leadingIcon}
              trailingIcon={item.trailingIcon}
              active={isActive}
              disabled={item.disabled}
              size={chipSize}
              chipTheme={chipTheme}
              variant={chipVariant}
              onChipClick={onChipClick}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "w-full overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] px-120 pt-80 pb-120",
        className,
      )}
    >
      <div className="flex flex-col gap-80">
        {items.map((rowItems, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {renderChipRow(rowItems)}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ChipSlider;
