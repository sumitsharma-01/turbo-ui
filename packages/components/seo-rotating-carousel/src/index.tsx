import React, { useState } from "react";
import { cn } from "@/utils/cn";
import type { WidgetHeader } from "@/utils/widget-header";
import { Modes, type Mode } from "@/utils/mode";
import Carousel from "@cspl/carousel";
import LineTitle from "@cspl/line-title";
import Button from "@cspl/button";
import {
  lineTitleWrapperClass,
  buttonWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";

export interface Media {
  url: string;
  alt: string;
  type?: string;
  lazy?: boolean;
  fallbackUrl?: string;
}

export interface MediaListItem {
  media: Media;
  heading: string;
  subHeading: string;
  contentPosition?: "top" | "bottom";
}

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

export interface SeoRotatingCarouselConfiguration {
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

export interface SeoRotatingCarouselProps {
  mediaList: MediaListItem[];
  configuration: SeoRotatingCarouselConfiguration;
  cta?: CTA;
  widgetHeader?: WidgetHeader;
  slideWidth?: string;
  onView?: (media: MediaListItem, index: number) => void;
  onItemClick?: (
    e: React.MouseEvent,
    media: MediaListItem,
    index: number,
  ) => void;
  onPrimaryCTAClick?: () => void;
  className?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const SeoRotatingCarousel: React.FC<SeoRotatingCarouselProps> = ({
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

  const handleSlideClick = (event: React.MouseEvent, index: number) => {
    const item = mediaList[index];
    /* istanbul ignore else */
    if (item) {
      onItemClick?.(event, item, index);
    }
  };

  const renderSlide = (item: MediaListItem, index: number) => {
    const contentPosition = item.contentPosition || "top";

    const imageProps = {
      src: item.media.url,
      alt: item.media.alt || "",
      className:
        "absolute inset-0 w-full h-full object-cover object-center z-0",
      draggable: false,
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (item.media.fallbackUrl) {
          e.currentTarget.src = item.media.fallbackUrl;
        }
      },
    };

    const imageElement = ImageLoader ? (
      <ImageLoader {...imageProps} />
    ) : (
      <img {...imageProps} aria-hidden="true" />
    );

    const slideStyle =
      configuration.aspectRatioValue !== "auto"
        ? { aspectRatio: configuration.aspectRatioValue }
        : undefined;

    return (
      <div
        key={index}
        className="relative w-full rounded-200 overflow-hidden cursor-pointer"
        style={slideStyle}
      >
        {/* Background Image */}
        {imageElement}

        {/* Overlay Content */}
        <div
          className={cn(
            "absolute left-0 right-0 z-10 p-200 flex flex-col gap-20",
            contentPosition === "top" ? "top-0" : "bottom-0",
          )}
        >
          <h4 className="text-fs-170 font-semibold line-clamp-2 text-slate-900">
            {item.heading}
          </h4>
          <p className="text-fs-130 font-normal line-clamp-2 text-slate-600">
            {item.subHeading}
          </p>
        </div>
      </div>
    );
  };

  if (count === 0) return null;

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

  const responsiveSlideWidth =
    typeof slideWidth === "string" && slideWidth.includes("%")
      ? slideWidth
      : "60%";

  const themeClasses =
    configuration.theme === Modes.Dark ? "text-white-500" : "text-neutral-900";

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
      {/* Widget Header */}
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
      <Carousel
        configuration={carouselConfig}
        aspectRatio={configuration.aspectRatioValue}
        slideWidth={responsiveSlideWidth}
        onChange={onChange}
        onSlideClick={handleSlideClick}
        hideOverflow={true}
        className={className}
        marginBottom={cta?.text ? "none" : "bottom"}
      >
        {mediaList.map((item, index) => renderSlide(item, index))}
      </Carousel>

      {/* CTA Button */}
      {cta?.text && (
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
    </section>
  );
};

export default SeoRotatingCarousel;
