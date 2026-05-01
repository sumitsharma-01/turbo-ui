import React from "react";
import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import Button from "@cspl/button";
import Observer from "@cspl/observer";
import type { IntersectionObserverEntry } from "@cspl/observer";
import { Slotmain } from "./Slotmain";
import type { StylizedPageBannerProps } from "./types";

const imageSectionVariants = cva("w-full h-[12.5rem] relative", {
  variants: {
    theme: {
      light: "bg-gray-100",
      dark: "bg-slate-800",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

const contentSectionVariants = cva(
  "flex flex-col items-center gap-1 px-6 py-8 pb-3",
  {
    variants: {
      theme: {
        light: "bg-white",
        dark: "bg-black",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const headingVariants = cva("text-center font-bold leading-tight", {
  variants: {
    theme: {
      light: "text-slate-900",
      dark: "text-white",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

const subHeadingVariants = cva("text-center font-normal", {
  variants: {
    theme: {
      light: "text-slate-600",
      dark: "text-white",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

export const StylizedPageBanner = ({
  heading = "",
  subHeading = "",
  theme = "light",
  imageSrc,
  buttonText = "",
  onButtonClick,
  className,
  backgroundColor,
  onView,
}: StylizedPageBannerProps): JSX.Element => {
  const isDarkTheme = theme === "dark";

  // Visibility tracking for onView callback
  const hasBeenViewed = React.useRef(false);

  // Handle visibility changes
  const handleVisibilityChange = React.useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const isNowVisible = entry.isIntersecting;

        // Trigger onView when banner comes INTO view (visibility changed from false to true)
        if (onView && isNowVisible && !hasBeenViewed.current) {
          onView();
          hasBeenViewed.current = true;
        }
      });
    },
    [onView],
  );

  // Determine background color - use prop if provided, otherwise use theme default
  const finalBackgroundColor =
    backgroundColor || (isDarkTheme ? "black" : "white");

  const bannerContent = (
    <div
      className={cn(
        "w-full flex flex-col relative overflow-hidden",
        // Only apply theme-based background if no custom backgroundColor is provided
        !backgroundColor && (theme === "dark" ? "bg-black" : "bg-white"),
        className,
      )}
      style={{ backgroundColor: finalBackgroundColor }}
    >
      {/* Image Section - Fixed height at top */}
      <div className={cn(imageSectionVariants({ theme }))}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt="Banner image"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <Slotmain
            className="w-full h-full"
            theme={theme}
            imageSrc={imageSrc}
          />
        )}
      </div>

      {/* Content Section */}
      <div className={cn(contentSectionVariants({ theme }))}>
        {/* Main Title */}
        <h2 className={cn(headingVariants({ theme }), "text-2xl md:text-3xl")}>
          {heading}
        </h2>

        {/* Subtitle */}
        <p
          className={cn(subHeadingVariants({ theme }), "text-sm md:text-base")}
        >
          {subHeading}
        </p>
      </div>

      {/* Button */}
      {buttonText && (
        <div className={"w-full px-120 pt-1 pb-2 mt-2 mb-6"}>
          <Button
            cta={{
              size: "medium",
              variant: isDarkTheme ? "white" : "primary",
              text: buttonText,
            }}
            onClick={onButtonClick}
          />
        </div>
      )}
    </div>
  );

  // Wrap with Observer if onView is provided
  if (onView) {
    return (
      <Observer
        callback={handleVisibilityChange}
        options={{
          threshold: 0.5,
        }}
      >
        {bannerContent}
      </Observer>
    );
  }

  return bannerContent;
};

// Export types for external use
export type { StylizedPageBannerProps } from "./types";

// Default export for convenience (still tree-shakable)
export default StylizedPageBanner;
