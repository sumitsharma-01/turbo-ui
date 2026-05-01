import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import {
  widgetContainerClass,
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import Carousel from "@cspl/carousel";
import LineTitle from "@cspl/line-title";
import React from "react";
import SingleCarComparisonCard from "@cspl/single-car-comparison-card";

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
  title: string;
  description: string;
  image: {
    aspectRatio?: number;
    aspectRatioValue?: string;
    imageUrl?: string;
    altText?: string;
  };
  comparison: {
    title: string;
    price: string;
  };
  cardContent: Array<{
    title: string;
    finalPrice: {
      icon?: string;
      color?: string;
      value: string;
    };
    values: Array<{
      title: string;
      value: string;
    }>;
    type?: "bad" | "good";
  }>;
  backgroundGradientColors?: string[];
  redirection: Redirection;
}

export interface WidgetHeader {
  title: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: CTA;
}

export interface SingleCarComparisonCardSliderConfiguration {
  aspectRatioValue: string | number | "auto";
  aspectRatio: string | number | "auto";
  theme: Mode;
  backgroundColor: string;
  autoPlay: boolean;
  autoPlayInterval: number;
  addExtraPadding: boolean;
}

export interface SingleCarComparisonCardSliderProps {
  cardList: CardItem[];
  configuration: SingleCarComparisonCardSliderConfiguration;
  cta?: CTA;
  widgetHeader?: WidgetHeader;
  slideWidth?: string;
  onView?: (card: CardItem, index: number) => void;
  onItemClick?: (e: React.MouseEvent, card: CardItem, index: number) => void;
  onPrimaryCTAClick?: () => void;
  className?: string;
}

/* istanbul ignore next */
const SingleCarComparisonCardSlider: React.FC<
  SingleCarComparisonCardSliderProps
> = ({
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
      title: cardItem.title,
      description: cardItem.description,
      image: cardItem.image,
      comparison: cardItem.comparison,
      cardContent: cardItem.cardContent,
      backgroundGradientColors: cardItem.backgroundGradientColors || [],
      className: cn("clickBlur"),
    };

    return <SingleCarComparisonCard key={cardItem.id} {...commonProps} />;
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
        <div
          className={lineTitleWrapperClass({
            spacing: "normal",
            withPadding: true,
          })}
        >
          <LineTitle widgetHeader={widgetHeader} mode={configuration.theme} />
        </div>
      )}

      {/* Carousel */}
      <div>
        {" "}
        {/* Add margin bottom to prevent overlap with CTA */}
        <Carousel
          configuration={carouselConfig}
          slideWidth={slideWidth}
          aspectRatio="auto" // Use "auto" to show full card height (454px) without aspect ratio constraints
          onChange={onChange}
          onSlideClick={handleSlideClick}
          className={cn("!h-auto min-h-[380px]", className)} // Override Carousel's h-45 constraint to allow full card height
          marginBottom={cta?.text ? "none" : "bottom"}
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

export default SingleCarComparisonCardSlider;
