import React from "react";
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
declare const ChipSlider: React.FC<ChipSliderProps>;
export default ChipSlider;
//# sourceMappingURL=index.d.ts.map