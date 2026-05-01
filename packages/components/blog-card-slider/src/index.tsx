import { Modes } from "@/utils/mode";
import BlogCard from "@cspl/blog-card";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import React, { useState } from "react";
import { wrapperClass } from "./styles";
import type { BlogCardSliderProps } from "./types";

// Re-export types for convenience
export type {
  BadgeConfig,
  BlogCardItem,
  BlogCardSliderProps,
  Configuration,
  ViewGA,
  WidgetHeader,
} from "./types";

const BlogCardSlider: React.FC<BlogCardSliderProps> = ({
  widgetHeader,
  configuration,
  items,
  badge,
  onItemClick = () => {},
  onView = () => {},
  ImageLoader,
}) => {
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(
    null,
  );

  if (!items || items.length === 0) {
    return null;
  }
  const {
    backgroundColor,
    theme,
    addExtraPadding,
    size = "large",
    cardsPerView = 1.2,
  } = configuration;

  return (
    <div
      className={`${wrapperClass({ theme, addExtraPadding })} flex flex-col gap-120`}
      style={{ backgroundColor: backgroundColor }}
      data-theme={theme}
      data-testid="blog-card-slider"
    >
      <LineTitle
        widgetHeader={widgetHeader}
        mode={theme === "dark" ? Modes.Dark : Modes.Light}
      />
      <Slider
        cardsPerView={cardsPerView}
        gap="0.75rem"
        edgeGap="0.75rem"
        showDots={false}
        onView={(i) => onView?.(items[i], i)}
      >
        {items.map((item, index) => (
          <BlogCard
            key={index}
            {...item}
            size={size}
            badge={badge}
            ImageLoader={ImageLoader}
            onClick={(e) => onItemClick?.(e, item, index)}
            onVideoPlay={() => setPlayingVideoIndex(index)}
            shouldPauseVideo={
              playingVideoIndex !== null && playingVideoIndex !== index
            }
          />
        ))}
      </Slider>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default BlogCardSlider;
