import React from "react";
import { cn } from "@/utils/cn";
import ChallanCartCard from "@cspl/challan-cart-card";
import Slider from "@cspl/slider";
import { wrapperClass, sliderSectionClass } from "./styles";
import type { ChallanCardSliderProps, ChallanCardSliderItem } from "./types";

const ChallanCardSlider: React.FC<ChallanCardSliderProps> = ({
  items,
  onAdd,
  onCopyId,
  className,
}) => {
  return (
    <div
      className={cn(wrapperClass(), className)}
      data-testid="challan-card-slider"
    >
      <div className={sliderSectionClass()}>
        <Slider
          cardsPerView={1.15}
          gap="0.75rem"
          showDots
          dotPlacement="outside"
          mode="dark"
          centerMode={true}
        >
          {items.map((item: ChallanCardSliderItem) => (
            <ChallanCartCard
              key={item.id}
              item={item}
              onAdd={onAdd}
              onCopyId={onCopyId}
            />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ChallanCardSlider;
export type { ChallanCardSliderProps, ChallanCardSliderItem } from "./types";
