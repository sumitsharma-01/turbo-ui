/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import {
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import Carousel from "@cspl/carousel";
import LineTitle from "@cspl/line-title";
import SeoSectionStaticText from "@cspl/seo-section-static-text";
import { cva } from "class-variance-authority";
import React from "react";

const getInitialsFromName = (name = "") => {
  if (!name || typeof name !== "string") return "";

  const parts = name.split(" ").filter(Boolean).slice(0, 2);

  if (!parts.length) return "";

  return parts
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
};

/**
 * Rating type based on value ranges:
 * - Good (Green): 3.5 - 5.0 → Recommended, safe to proceed
 * - Average (Orange): 2.5 - 3.4 → Okay, but review carefully
 * - Bad (Red): 0.0 - 2.4 → Risky, not recommended
 */
type RatingType = "good" | "average" | "bad";

const getRatingType = (rating: number): RatingType => {
  if (rating >= 3.5) return "good";
  if (rating >= 2.5) return "average";
  return "bad";
};

// Star Rating Component - Stars remain orange, only the tag changes color
interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxStars = 5 }) => {
  // Memoize star generation to prevent unnecessary re-renders
  const stars = React.useMemo(() => {
    const starElements = [];

    for (let i = 1; i <= maxStars; i++) {
      let starIcon: string;

      if (rating >= i) {
        // Full star
        starIcon = "empty-full-rating";
      } else if (rating >= i - 0.5) {
        // Half star
        starIcon = "haft-rating";
      } else {
        // Empty star
        starIcon = "empty-full-rating text-slate-300";
      }

      starElements.push(
        <i
          key={i}
          className={cn("text-orange-500", starIcon)}
          aria-hidden="true"
        />,
      );
    }

    return starElements;
  }, [rating, maxStars]); // Only recalculate when rating or maxStars change

  return (
    <div
      className="flex items-center"
      role="img"
      aria-label={`${rating} out of ${maxStars} stars`}
    >
      {stars}
    </div>
  );
};

/**
 * RatingTag component with color-coded background based on rating value
 * - Green (3.5 - 5.0): Good/Trusted
 * - Orange (2.5 - 3.4): Average
 * - Red (0.0 - 2.4): Poor
 */
interface RatingTagProps {
  rating: number;
  size?: "small" | "large";
}

const RatingTag: React.FC<RatingTagProps> = ({ rating, size = "small" }) => {
  const ratingType = getRatingType(rating);

  const bgColorClass = {
    good: "bg-green-600",
    average: "bg-amber-500",
    bad: "bg-red-700",
  }[ratingType];

  const sizeClasses =
    size === "large"
      ? "px-80 py-0.5 gap-20 text-fs-140"
      : "pl-40 pr-80 py-0.5 gap-20 text-fs-110";

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full text-white font-medium",
        bgColorClass,
        sizeClasses,
      )}
    >
      <i className="py-0.5 empty-full-rating text-white" aria-hidden="true" />
      <span>{rating.toFixed(1)}</span>
    </div>
  );
};

export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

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
  redirection?: Redirection;
}

export interface WidgetHeader {
  title: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: CTA;
}

export interface Media {
  url?: string;
  type: "image";
  alt?: string;
}

export interface TestimonialItem {
  id?: string;
  text?: string;
  title?: string;
  subTitle?: {
    leftText: string;
    rightText: string;
  };
  rating?: { value: number; totalCount: number };
  media?: Media;
  via?: string;
  aspectRatio?: string;
}

export interface TestimonialConfiguration {
  theme?: Mode;
  backgroundColor?: string;
  autoPlay: boolean;
  autoPlayInterval: number;
  addExtraPadding: boolean;
}

export interface TestimonialData {
  widgetHeader: WidgetHeader;
  configuration: TestimonialConfiguration;
  items: TestimonialItem[];
  cta: CTA;
}

export interface TestimonialContract {
  key: string;
  type: "TESTIMONIALS";
  data: TestimonialData;
  ga: Record<string, unknown>;
}

export interface TestimonialProps {
  widgetHeader: WidgetHeader;
  configuration: TestimonialConfiguration;
  items: TestimonialItem[];
  cta: CTA;
  onItemClick?: (e: React.MouseEvent, item: TestimonialItem) => void;
  onPrimaryCTAClick?: (e: React.MouseEvent, cta: CTA) => void;
  onView?: (item: TestimonialItem, index: number) => void;
  className?: string;
  theme?: Mode;
  showInitials?: boolean;
}

const testimonialVariants = cva("w-full flex flex-col overflow-hidden py-120", {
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
});

const cardVariants = cva(
  "w-full p-120 md:p-240 rounded-160 border bg-white-500 shadow-sm flex flex-col border-neutral-200 text-neutral-900",
);

const testimonialTextVariants = cva("text-xs md:hidden", {
  variants: {
    hasRating: {
      true: "line-clamp-5",
      false: "line-clamp-6",
    },
  },
  defaultVariants: {
    hasRating: false,
  },
});

/*
1. card height
2. internal height
*/

export const TestimonialCard: React.FC<{
  item: TestimonialItem;
  showInitials?: boolean;
  theme?: Mode;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  aspectRatio?: string;
}> = /* istanbul ignore next */ ({
  item,
  showInitials = false,
  onClick,
  theme,
  aspectRatio,
}) => {
  return (
    <div
      className={cn(
        cardVariants(),
        "h-1620 md:h-56 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
      )} // 162px using design token
      onClick={onClick}
      style={{ aspectRatio }}
    >
      {/* User Info */}
      <div className="flex items-center gap-120">
        <div className="flex-1">
          <p className="text-xs font-medium md:text-sm">{item?.title}</p>
          {(item?.subTitle?.leftText || item?.subTitle?.rightText) && (
            <div className="flex items-center justify-between text-2xs md:text-xs text-neutral-500 pt-20">
              <span>
                {item?.subTitle?.leftText}
                {item?.subTitle?.leftText && item?.subTitle?.rightText && " · "}
                {item?.subTitle?.rightText}
              </span>
            </div>
          )}
        </div>
        {item?.media?.url && (
          <img
            src={item.media.url}
            alt={item?.media?.alt}
            className="w-320 h-320 rounded-full object-cover"
            loading="lazy"
          />
        )}
        {!item?.media?.url && showInitials && (
          <div className="w-320 h-320 rounded-full bg-slate-900 flex items-center justify-center text-2xs font-medium text-white-500 md:text-base">
            {getInitialsFromName(item?.title)}
          </div>
        )}
      </div>

      {/* Testimonial Text */}
      <div className="flex-1 mt-80">
        {/* Desktop: SeoSectionStaticText with read more/less */}
        <div className="hidden md:block">
          <SeoSectionStaticText
            configuration={{
              isCollapsable: true,
              theme: theme,
              lineClamp: 4,
              className: "prose-p:text-sm prose-p:text-slate-900",
              padding: "no",
            }}
            isInlineButton={false}
            ATF={`<p>${item?.text || ""}</p>`}
          />
        </div>

        {/* Mobile: Simple text with line clamp */}
        <p
          className={testimonialTextVariants({
            hasRating: !!item?.rating?.value,
          })}
        >
          {item?.text}
        </p>
      </div>

      {typeof item?.rating?.value === "number" && (
        <div className="flex justify-between items-center flex-wrap mt-2">
          <div className="flex items-center gap-60">
            <StarRating
              rating={item.rating.value}
              maxStars={item.rating.totalCount}
            />
            <RatingTag rating={item.rating.value} />
          </div>
          {item?.via && (
            <div className="text-xs text-slate-500">via {item?.via}</div>
          )}
        </div>
      )}
    </div>
  );
};

const Testimonial: React.FC<TestimonialProps> = /* istanbul ignore next */ ({
  widgetHeader,
  configuration,
  items,
  cta,
  onItemClick = /* istanbul ignore next */ () => {},
  onPrimaryCTAClick = /* istanbul ignore next */ () => {},
  onView = /* istanbul ignore next */ () => {},
  className,
  theme = "light",
  showInitials = false,
}) => {
  // Use theme from configuration if provided, otherwise use prop
  const activeTheme = configuration?.theme || theme;

  if (!items || items.length === 0) return null;

  // Create carousel slides from testimonial items
  const carouselSlides = items?.map(
    /* istanbul ignore next */ (item) => (
      <TestimonialCard
        key={item?.id}
        item={item}
        showInitials={showInitials}
        theme={theme}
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
    autoPlay: configuration?.autoPlay,
    autoPlayInterval: configuration?.autoPlayInterval,
    addExtraPadding: configuration?.addExtraPadding,
  };

  return (
    <div
      className={cn(
        testimonialVariants({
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

      {/* Testimonial Carousel */}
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

export default Testimonial;
