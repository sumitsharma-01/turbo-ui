/* istanbul ignore file - added for nwo*/

import React from "react";
import Slider from "@cspl/slider";
import Snackbar from "@cspl/snackbar";

export interface SnackbarSliderItem {
  id?: string;
  title: { text: string; color: string };
  description: string;
  carImage?: string;
  imageAlt?: string;
  themeColor?: string;
  cta?: { text?: string; title?: string };
  onAction?: () => void;
  onClose?: () => void;
  bottomBarGradient?: string;
}

export interface SnackbarSliderProps {
  items: SnackbarSliderItem[];
  onAction?: (item: SnackbarSliderItem) => void;
  onClose?: (item: SnackbarSliderItem) => void;
}

const SnackbarSlider: React.FC<SnackbarSliderProps> = ({
  items,
  onAction,
  onClose,
}) => {
  return (
    <div>
      <Slider
        cardsPerView={1.1}
        gap="0.5rem"
        showDots={false}
        centerMode={true}
        centeredSidePeek="0.5rem"
        shouldCenterSingleCard={true}
        edgeGap="2rem"
      >
        {items.map((item, index) => (
          <Snackbar
            key={item.id ?? `${item.title?.text ?? "snackbar"}-${index}`}
            {...item}
            onAction={() => onAction?.(item)}
            onClose={() => onClose?.(item)}
          />
        ))}
      </Slider>
    </div>
  );
};

export default SnackbarSlider;
