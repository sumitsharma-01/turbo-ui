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
import React, { useState } from "react";
import { imageVariants } from "./variants";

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

export interface Media {
  url: string;
  type: "image" | "video";
  alt: string;
  fallbackUrl: string;
  id: string;
}

export interface MediaItem {
  id: string;
  media: Media;
  redirection: Redirection;
}

export interface WidgetHeader {
  title: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: CTA;
}

export interface RotatingCarouselConfiguration {
  aspectRatioValue: string | number | "auto";
  aspectRatio: string | number | "auto";
  theme: Mode;
  backgroundColor: string;
  autoPlay: boolean;
  autoPlayInterval: number;
  addExtraPadding: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  showEdgeGradients?: boolean;
  disableScaling?: boolean;
}

export interface RotatingCarouselProps {
  mediaList: MediaItem[];
  configuration: RotatingCarouselConfiguration;
  cta?: CTA;
  widgetHeader?: WidgetHeader;
  slideWidth?: string;
  onView?: (media: MediaItem, index: number) => void;
  onItemClick?: (e: React.MouseEvent, media: MediaItem, index: number) => void;
  onPrimaryCTAClick?: () => void;
  className?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

/* istanbul ignore next */
const RotatingCarousel: React.FC<RotatingCarouselProps> = ({
  mediaList,
  configuration,
  cta,
  widgetHeader,
  slideWidth = "60%",
  /* istanbul ignore next */
  onView = () => {},
  /* istanbul ignore next */
  onItemClick = () => {},
  /* istanbul ignore next */
  onPrimaryCTAClick = () => {},
  /* istanbul ignore next */
  className,
  ImageLoader,
}) => {
  const count = mediaList.length;
  const [, setCurrentIndex] = useState(0);

  // Create carousel slides from media items
  const carouselSlides = mediaList.map((mediaItem) => {
    const commonProps = {
      src: mediaItem.media.url,
      alt: mediaItem.media.alt,
      className: cn(
        imageVariants({
          rounded: "none",
          hover: "none",
        }),
        "clickBlur",
        "md:rounded-3xl",
      ),
      loading: "lazy" as const,
      draggable: false,
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        /* istanbul ignore else */
        if (mediaItem.media.fallbackUrl) {
          e.currentTarget.src = mediaItem.media.fallbackUrl;
        }
      },
    };

    return ImageLoader ? (
      <ImageLoader key={mediaItem.id} {...commonProps} />
    ) : (
      <img key={mediaItem.id} {...commonProps} draggable={false} />
    );
  });

  if (count === 0) return null;

  // Theme-based styling
  const themeClasses =
    configuration.theme === Modes.Dark ? "text-white-500" : "text-neutral-900";

  const handleSlideClick = (e: React.MouseEvent, index: number) => {
    /* istanbul ignore else */
    if (mediaList[index]) {
      onItemClick?.(e, mediaList[index], index);
    }
  };

  // Configuration for carousel component (now includes dots/arrows/theme)
  const carouselConfig = {
    autoPlay: configuration.autoPlay,
    autoPlayInterval: configuration.autoPlayInterval,
    addExtraPadding: configuration.addExtraPadding,
    disableScaling: configuration.disableScaling,
    showDots: configuration.showDots ?? false,
    showArrows: configuration.showArrows ?? false,
    theme: configuration.theme,
  };

  const onChange = (index: number) => {
    setCurrentIndex(index);
    onView?.(mediaList[index], index);
  };

  // Responsive slide width
  const responsiveSlideWidth =
    typeof slideWidth === "string" && slideWidth.includes("%")
      ? slideWidth
      : "60%";

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: configuration.theme,
          addExtraPadding: configuration.addExtraPadding,
          padding: "custom",
        }),
        "flex flex-col overflow-hidden py-120",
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

      <Carousel
        configuration={carouselConfig}
        slideWidth={responsiveSlideWidth}
        aspectRatio={configuration.aspectRatioValue}
        onChange={onChange}
        onSlideClick={handleSlideClick}
        className={className}
        marginBottom={cta?.text ? "none" : "bottom"}
        hideOverflow={true}
      >
        {carouselSlides}
      </Carousel>

      {/* CTA Button - mobile only */}
      {cta && cta.text && (
        <div
          className={cn(
            buttonWrapperClass({
              spacing: "top",
              fullWidth: true,
              withPadding: true,
            }),
            "md:hidden",
          )}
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
    </section>
  );
};

export default RotatingCarousel;
