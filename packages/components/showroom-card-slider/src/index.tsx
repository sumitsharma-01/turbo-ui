import { pxToRem } from "@/packages/theme/src";
import { Modes } from "@/utils/mode";
import LineTitle from "@cspl/line-title";
import ShowroomCard from "@cspl/showroom-card";
import Slider from "@cspl/slider";
import React from "react";
import { wrapperClass } from "./styles";
import type { ShowroomCardSliderProps } from "./types";

// Re-export types for convenience
export type {
  Configuration,
  CTA,
  CTAWithIcons,
  RedirectionAction,
  ShowroomCardItem,
  ShowroomCardSliderProps,
  ViewGA,
  WidgetHeader,
} from "./types";

const ShowroomCardSlider: React.FC<ShowroomCardSliderProps> = ({
  widgetHeader,
  configuration,
  items,
  ImageLoader,
  onItemClick = () => {},
  onPrimaryCtaClick = () => {},
  onSecondaryCtaClick = () => {},
  onTertiaryCtaClick = () => {},
  onView = () => {},
}) => {
  if (!items || items.length === 0) {
    return null;
  }
  const {
    backgroundColor,
    theme,
    addExtraPadding,
    cardsPerView = 1.2,
    showSideNavigation = false,
    gap = 12,
  } = configuration;
  const gapValue = pxToRem(gap);

  return (
    <div
      className={`${wrapperClass({ theme, addExtraPadding })} flex flex-col gap-120`}
      style={{ backgroundColor: backgroundColor }}
      data-theme={theme}
      data-testid="showroom-card-slider"
    >
      <LineTitle
        widgetHeader={widgetHeader}
        mode={theme === "dark" ? Modes.Dark : Modes.Light}
      />
      <Slider
        cardsPerView={cardsPerView}
        gap={gapValue}
        // edgeGap={gapValue}
        showDots={false}
        onView={(i) => onView?.(items[i], i)}
        controls={{
          showControls: showSideNavigation,
          showGradient: showSideNavigation,
        }}
      >
        {items.map((item, index) => (
          <ShowroomCard
            key={item.id}
            {...item}
            ImageLoader={ImageLoader}
            onItemClick={(e) => onItemClick?.(e, item, index)}
            onPrimaryCtaClick={(e) => onPrimaryCtaClick?.(e, item, index)}
            onSecondaryCtaClick={(e) => onSecondaryCtaClick?.(e, item, index)}
            onTertiaryCtaClick={(e) => onTertiaryCtaClick?.(e, item, index)}
            theme={theme}
          />
        ))}
      </Slider>
    </div>
  );
};

export type { ShowroomCardSliderRedirectionTypes } from "./types";

// Default export for convenience (still tree-shakable)
export default ShowroomCardSlider;
