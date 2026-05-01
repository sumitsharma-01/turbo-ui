/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import {
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import Carousel from "@cspl/carousel";
import FeedbackCard from "@cspl/feedback-card";
import type { FeedbackCardProperties } from "@cspl/feedback-card";
import LineTitle from "@cspl/line-title";
import { cva } from "class-variance-authority";
import React from "react";

export interface CTA {
  text?: string;
  size?: "large" | "medium" | "small" | "xsmall";
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
  leftIcon?: string;
  rightIcon?: string;
}

export interface WidgetHeader {
  title: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: CTA;
}

export interface FeedbackSliderItem {
  id?: string;
  properties?: FeedbackCardProperties;
  aspectRatio?: string;
}

export interface FeedbackSliderConfiguration {
  theme?: Mode;
  backgroundColor?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  addExtraPadding?: boolean;
  showDivider?: boolean;
}

export interface FeedbackSliderProps {
  widgetHeader?: WidgetHeader;
  configuration?: FeedbackSliderConfiguration;
  items?: FeedbackSliderItem[];
  cta?: CTA;
  onItemClick?: (e: React.MouseEvent, item: FeedbackSliderItem) => void;
  onPrimaryCTAClick?: (e: React.MouseEvent, cta: CTA) => void;
  onView?: (item: FeedbackSliderItem, index: number) => void;
  onBodyToggle?: (isExpanded: boolean, item: FeedbackSliderItem) => void;
  className?: string;
  theme?: Mode;
}

const feedbackSliderVariants = cva(
  "w-full flex flex-col overflow-hidden py-120",
  {
    variants: {
      padding: {
        none: "",
        extra: "mt-120 mb-120",
      },
      theme: {
        light: "",
        dark: "",
      },
    },
    defaultVariants: {
      padding: "none",
      theme: "light",
    },
  },
);

/**
 * Card wrapper matching TestimonialCard exactly:
 * - Fixed height: h-1620 (162px mobile), md:h-56 (224px desktop)
 * - Styled container with border, padding, background
 * - Overflow-y-auto for scrolling long content
 */
const cardWrapperClass = cn(
  // Base styles matching TestimonialCard's cardVariants
  "w-full p-120 md:p-240 rounded-160 border bg-white shadow-sm flex flex-col border-slate-200",
  // Fixed height with scroll - exact same as TestimonialCard
  "h-1620 md:h-56 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
  // Allow only vertical pan so horizontal swipe is handled by carousel (fixes msite swipe)
  "touch-pan-y",
);

/**
 * FeedbackSliderCard - Wrapper for FeedbackCard inside carousel
 * Replicates TestimonialCard's structure exactly:
 * - Outer div with fixed height, border, padding
 * - FeedbackCard rendered inside without its own container styles
 */
export const FeedbackSliderCard: React.FC<{
  item: FeedbackSliderItem;
  theme?: Mode;
  showDivider?: boolean;
  onBodyToggle?: (isExpanded: boolean) => void;
}> = /* istanbul ignore next */ ({
  item,
  theme = "light",
  showDivider = false,
  onBodyToggle,
}) => {
  return (
    <div className={cardWrapperClass}>
      <FeedbackCard
        properties={item?.properties}
        configuration={{
          theme: theme === Modes.Dark ? Modes.Dark : Modes.Light,
          showDivider,
        }}
        onBodyToggle={onBodyToggle}
        // Remove all padding/border from FeedbackCard since wrapper provides it
        className="p-0! gap-0!"
        cardClassName="border-0! p-0! shadow-none!"
        titleClassName="line-clamp-1!"
        descriptionClassName="line-clamp-2!"
      />
    </div>
  );
};

const FeedbackSlider: React.FC<
  FeedbackSliderProps
> = /* istanbul ignore next */ ({
  widgetHeader,
  configuration,
  items,
  cta,
  onItemClick = /* istanbul ignore next */ () => {},
  onPrimaryCTAClick = /* istanbul ignore next */ () => {},
  onView = /* istanbul ignore next */ () => {},
  onBodyToggle,
  className,
  theme = "light",
}) => {
  // Use theme from configuration if provided, otherwise use prop
  const activeTheme = configuration?.theme || theme;

  if (!items || items.length === 0) return null;

  // Create carousel slides from feedback items
  const carouselSlides = items?.map(
    /* istanbul ignore next */ (item) => (
      <FeedbackSliderCard
        key={item?.id}
        item={item}
        theme={activeTheme}
        showDivider={configuration?.showDivider}
        onBodyToggle={
          onBodyToggle
            ? (isExpanded) => onBodyToggle(isExpanded, item)
            : undefined
        }
      />
    ),
  );

  const handleSlideClick = (e: React.MouseEvent, index: number) => {
    /* istanbul ignore else */
    if (items?.[index]) {
      onItemClick?.(e, items[index]);
    }
  };

  const onChange = (index: number) => {
    onView?.(items[index], index);
  };

  // Extract base configuration for carousel component
  const carouselConfig = {
    autoPlay: configuration?.autoPlay ?? false,
    autoPlayInterval: configuration?.autoPlayInterval ?? 3000,
    addExtraPadding: configuration?.addExtraPadding ?? false,
  };

  return (
    <div
      className={cn(
        feedbackSliderVariants({
          padding: configuration?.addExtraPadding ? "extra" : "none",
          theme: activeTheme,
        }),
        className,
      )}
      style={{
        backgroundColor: configuration?.backgroundColor,
      }}
    >
      {/* Header Section */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div
          className={cn(
            lineTitleWrapperClass({
              spacing: "normal",
              withPadding: true,
            }),
            "mb-0",
          )}
        >
          <LineTitle widgetHeader={widgetHeader} mode={activeTheme} />
        </div>
      )}

      {/* Feedback Carousel */}
      <div>
        <Carousel
          configuration={carouselConfig}
          aspectRatio="auto"
          onChange={onChange}
          onSlideClick={handleSlideClick}
        >
          {carouselSlides}
        </Carousel>
      </div>

      {/* CTA Button */}
      {cta && (
        <div
          className={`${buttonWrapperClass({ spacing: "top", fullWidth: true, withPadding: true })} relative z-50`}
        >
          <Button
            cta={{
              text: cta?.text || "",
              variant: activeTheme === Modes.Dark ? "white" : "primary",
              size: "medium",
              trailingIcon: cta?.rightIcon,
              leadingIcon: cta?.leftIcon,
            }}
            onClick={(e: React.MouseEvent) => onPrimaryCTAClick?.(e, cta)}
          />
        </div>
      )}
    </div>
  );
};

export default FeedbackSlider;
export { FeedbackSlider };
export type { FeedbackCardProperties };
