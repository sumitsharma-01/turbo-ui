import React from "react";
import type { RangeSliderProps } from "./types";
/**
 * RangeSlider Component
 *
 * A vertical range slider component that allows users to select a range
 * between minimum and maximum values. Features draggable handles,
 * labeled tick marks, and visual feedback for the selected range.
 *
 * Handles cannot overlap or meet - min handle must stay at least 1 position below max handle.
 */
declare const RangeSlider: React.FC<RangeSliderProps>;
export type { RangeSliderProps, RangeSliderItem, HandleType } from "./types";
export default RangeSlider;
//# sourceMappingURL=index.d.ts.map