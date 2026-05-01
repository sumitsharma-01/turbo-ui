import React from "react";
import { type SliderGridProps } from "@cspl/slider-grid";
interface StorySliderProps extends SliderGridProps {
    onPrevious?: (e: React.SyntheticEvent, item: any, index: number) => void;
    onNext?: (e: React.SyntheticEvent, item: any, index: number) => void;
}
declare const StorySlider: React.FC<StorySliderProps>;
export default StorySlider;
//# sourceMappingURL=index.d.ts.map