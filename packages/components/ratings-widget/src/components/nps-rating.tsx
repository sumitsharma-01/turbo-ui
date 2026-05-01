/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import React from "react";
import { npsChipClass, npsRatingClass } from "../styles";

interface NPSRatingProps {
  value?: number;
  onChange?: (value: number) => void;
  mode?: Mode;
  scale: number;
  // New format: start/end numbers
  positiveStart?: number;
  positiveEnd?: number;
  negativeStart?: number;
  negativeEnd?: number;
  neutralStart?: number;
  neutralEnd?: number;
  // Legacy format: arrays (for backward compatibility)
  positive?: number[];
  negative?: number[];
  neutral?: number[];
}

// Helper function to convert array to start/end, or use provided start/end, or defaults
// Returns null if no range is provided (to skip that range entirely)
const getRangeFromArrayOrStartEnd = (
  array: number[] | undefined,
  start: number | undefined,
  end: number | undefined,
  defaultStart: number,
  defaultEnd: number,
  useDefaults: boolean = true,
): { start: number; end: number } | null => {
  // Priority: array > start/end > defaults (only if useDefaults is true)
  if (array && array.length > 0) {
    return {
      start: Math.min(...array),
      end: Math.max(...array),
    };
  }
  if (start !== undefined && end !== undefined) {
    return { start, end };
  }
  // Only use defaults if explicitly allowed
  if (useDefaults) {
    return { start: defaultStart, end: defaultEnd };
  }
  return null;
};

const getNPSColor = (
  num: number,
  isSelected: boolean,
  positiveStart?: number,
  positiveEnd?: number,
  negativeStart?: number,
  negativeEnd?: number,
  neutralStart?: number,
  neutralEnd?: number,
  positive?: number[],
  negative?: number[],
  neutral?: number[],
): "red" | "amber" | "green" | "none" => {
  if (!isSelected) return "none";

  // Check if any explicit range props are provided
  const hasExplicitRanges =
    (negative && negative.length > 0) ||
    (negativeStart !== undefined && negativeEnd !== undefined) ||
    (positive && positive.length > 0) ||
    (positiveStart !== undefined && positiveEnd !== undefined) ||
    (neutral && neutral.length > 0) ||
    (neutralStart !== undefined && neutralEnd !== undefined);

  // If explicit ranges are provided, only use provided ranges (don't use defaults for missing ones)
  // Otherwise, use all defaults for backward compatibility
  const useDefaults = !hasExplicitRanges;

  // Get ranges with priority: array > start/end > defaults (only if no explicit ranges provided)
  const negativeRange = getRangeFromArrayOrStartEnd(
    negative,
    negativeStart,
    negativeEnd,
    1,
    5,
    useDefaults,
  );
  const neutralRange = getRangeFromArrayOrStartEnd(
    neutral,
    neutralStart,
    neutralEnd,
    6,
    8,
    useDefaults,
  );
  const positiveRange = getRangeFromArrayOrStartEnd(
    positive,
    positiveStart,
    positiveEnd,
    9,
    10,
    useDefaults,
  );

  if (negativeRange && num >= negativeRange.start && num <= negativeRange.end)
    return "red";
  if (neutralRange && num >= neutralRange.start && num <= neutralRange.end)
    return "amber";
  if (positiveRange && num >= positiveRange.start && num <= positiveRange.end)
    return "green";
  return "none";
};

export const NPSRating: React.FC<NPSRatingProps> = ({
  value,
  onChange,
  mode = Modes.Light,
  scale,
  positiveStart,
  positiveEnd,
  negativeStart,
  negativeEnd,
  neutralStart,
  neutralEnd,
  positive,
  negative,
  neutral,
}) => {
  const handleChipClick = (num: number) => {
    onChange?.(num);
  };

  return (
    <div
      className={cn(
        npsRatingClass({ mode }),
        "flex flex-wrap",
        "gap-2",
        "w-full",
      )}
    >
      {Array.from({ length: scale }).map((_, index) => {
        const num = index + 1;
        const isSelected = value === num;
        const npsColor = getNPSColor(
          num,
          isSelected,
          positiveStart,
          positiveEnd,
          negativeStart,
          negativeEnd,
          neutralStart,
          neutralEnd,
          positive,
          negative,
          neutral,
        );

        return (
          <button
            key={num}
            type="button"
            className={cn(
              npsChipClass({
                mode,
                selected: isSelected,
                npsColor,
              }),
              "clickBlur",
            )}
            onClick={() => handleChipClick(num)}
          >
            {num}
          </button>
        );
      })}
    </div>
  );
};
