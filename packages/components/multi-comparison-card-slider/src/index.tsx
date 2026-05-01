import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import {
  widgetContainerClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import Carousel from "@cspl/carousel";
import LineTitle from "@cspl/line-title";
import React from "react";
import MultiComparisonCard, {
  type CardContentItem,
  type Savings,
} from "@cspl/multi-comparision-card";

export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export interface CTA {
  text: string;
  size?: "large" | "medium" | "small" | "xsmall";
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
  redirection: Redirection;
}

export interface CardItem {
  id: string;
  cardContent: CardContentItem[];
  savings: Savings;
  backgroundGradientColors?: string[];
}

export interface WidgetHeader {
  title: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: CTA;
}

export interface MultiComparisonCardSliderConfiguration {
  aspectRatioValue: string | number | "auto";
  aspectRatio: string | number | "auto";
  theme: Mode;
  backgroundColor: string;
  autoPlay: boolean;
  autoPlayInterval: number;
  addExtraPadding: boolean;
}

export interface MultiComparisonCardSliderProps {
  cardList: CardItem[];
  configuration: MultiComparisonCardSliderConfiguration;
  cta?: CTA;
  widgetHeader?: WidgetHeader;
  slideWidth?: string;
  onView?: (card: CardItem, index: number) => void;
  onItemClick?: (e: React.MouseEvent, card: CardItem, index: number) => void;
  onPrimaryCTAClick?: () => void;
  className?: string;
}

/* istanbul ignore next */
const MultiComparisonCardSlider: React.FC<MultiComparisonCardSliderProps> = ({
  cardList,
  configuration,
  cta,
  widgetHeader,
  slideWidth = "75%",
  /* istanbul ignore next */
  onView = () => {},
  /* istanbul ignore next */
  onItemClick = () => {},
  /* istanbul ignore next */
  onPrimaryCTAClick = () => {},
  /* istanbul ignore next */
  className,
}) => {
  const count = cardList.length;

  // Create carousel slides from card items
  const carouselSlides = cardList.map((cardItem) => {
    const commonProps = {
      cardContent: cardItem.cardContent,
      savings: cardItem.savings,
      backgroundGradientColors: cardItem.backgroundGradientColors || [],
      className: cn("clickBlur !left-0 !top-0 !mr-0"), // Remove left-5, top-5 offsets and mr-200 margin to center the card
    };

    return <MultiComparisonCard key={cardItem.id} {...commonProps} />;
  });

  if (count === 0) return null;

  // Theme-based styling
  const themeClasses =
    configuration.theme === "dark" ? "text-white-500" : "text-neutral-900";

  const handleSlideClick = (e: React.MouseEvent, index: number) => {
    /* istanbul ignore else */
    if (cardList[index]) {
      onItemClick?.(e, cardList[index], index);
    }
  };

  // Extract base configuration for carousel component
  const carouselConfig = {
    autoPlay: configuration.autoPlay,
    autoPlayInterval: configuration.autoPlayInterval,
    addExtraPadding: configuration.addExtraPadding,
  };

  const onChange = (index: number) => {
    onView?.(cardList[index], index);
  };

  return (
    <div
      className={cn(
        widgetContainerClass({
          theme: configuration.theme,
          addExtraPadding: configuration.addExtraPadding,
          padding: "custom",
        }),
        "flex flex-col py-120 overflow-x-hidden", // overflow-x-hidden prevents horizontal scroll, allows vertical overflow for full card height
        themeClasses,
      )}
      style={{
        backgroundColor: configuration.backgroundColor,
      }}
    >
      {/* Header Section */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="px-120 py-6">
          <LineTitle widgetHeader={widgetHeader} mode={configuration.theme} />
        </div>
      )}

      {/* Carousel */}
      <div
        className={cn(
          "px-120",
          cta?.text ? "mb-120" : "mb-40", // Reduced margin when no CTA (from mb-120 to mb-40)
        )}
      >
        {/* Match header padding for alignment */}
        <Carousel
          configuration={carouselConfig}
          slideWidth={slideWidth || "100%"}
          aspectRatio="auto" // Use "auto" to show full card height (h-72) without aspect ratio constraints
          onChange={onChange}
          onSlideClick={handleSlideClick}
          className={cn("!h-auto min-h-[288px] -translate-x-[2%]", className)} // Override Carousel's h-45 constraint and shift slightly left to center cards
          marginBottom="none" // Always use "none" since we handle margin in wrapper div
        >
          {carouselSlides}
        </Carousel>
      </div>

      {cta && cta.text && (
        <div
          className={buttonWrapperClass({
            spacing: "top",
            fullWidth: true,
            withPadding: true,
          })}
        >
          <Button
            cta={{
              text: cta.text,
              variant:
                cta.variant ||
                (configuration.theme === Modes.Dark ? "white" : "primary"),
              size: cta.size || "medium",
            }}
            onClick={onPrimaryCTAClick}
          />
        </div>
      )}
    </div>
  );
};

export default MultiComparisonCardSlider;
