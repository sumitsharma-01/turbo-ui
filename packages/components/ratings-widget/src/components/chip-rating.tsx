/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import Chip from "@cspl/chip";
import React from "react";
import { chipGridClass } from "../styles";
import type { RatingOption } from "../types";

interface ChipRatingProps {
  options: RatingOption[];
  value?: string | number;
  onChange?: (value: string | number, option?: RatingOption) => void;
  mode?: typeof Modes.Light | typeof Modes.Dark;
  columns: 2 | 3;
}

export const ChipRating: React.FC<ChipRatingProps> = ({
  options,
  value,
  onChange,
  columns,
}) => {
  const handleChipClick = (id: string) => {
    if (!onChange) return;

    if (id.startsWith("chip-")) {
      const index = parseInt(id.replace("chip-", ""), 10);
      onChange(index + 1, options[index]);
      return;
    }
  };

  const getIsSelected = (option: RatingOption, index: number): boolean => {
    if (value === undefined || value === null) return false;
    if (typeof value === "number") return value === index + 1;
    if (typeof value === "string") return value === option.label;
    return false;
  };

  const displayOptions = options.slice(0, columns);

  return (
    <div className={cn(chipGridClass({ columns }), "gap-3 items-stretch")}>
      {displayOptions.map((option, index) => {
        const isSelected = getIsSelected(option, index);

        return (
          <div
            key={`chip-wrapper-${index}`}
            className="flex flex-col gap-2 [&_button>div:last-child]:text-[9px] [&_button>div:last-child]:text-slate-500 [&_button>span:first-child]:w-200 [&_button>span:first-child]:h-200 self-stretch"
          >
            <Chip
              id={`chip-${index}`}
              label={option.label}
              topIcon={option.icon ?? undefined}
              description={option.caption ? `(${option.caption})` : undefined}
              active={isSelected}
              size="medium"
              chipTheme={option?.chipTheme}
              onChipClick={handleChipClick}
            />
          </div>
        );
      })}
    </div>
  );
};
