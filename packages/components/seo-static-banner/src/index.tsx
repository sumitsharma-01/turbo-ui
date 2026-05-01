/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import SliderCarousel from "@cspl/slider-carousel";
import type { SeoStaticBannerProps, TextAlignment } from "./types";
import {
  bannerContainerVariants,
  bannerImageVariants,
  textOverlayVariants,
  headingVariants,
  subtitleWrapperVariants,
  subtitleVariants,
} from "./styles";

/**
 * Shared text overlay — renders heading + subtitle + optional CTA.
 * The overlay container has pointer-events-none so dots beneath remain clickable;
 * the CTA button re-enables pointer-events with pointer-events-auto on its wrapper.
 */
const renderTextOverlay = (
  displayHeading?: string,
  displaySubtitle?: string,
  ctaText?: string,
  textAlignment: TextAlignment = "center",
  onCtaClick?: (e: React.MouseEvent<HTMLButtonElement>) => void,
) => (
  <div className={cn(textOverlayVariants({ textAlignment }))}>
    <h1 className={cn(headingVariants({ textAlignment }))}>{displayHeading}</h1>

    <div className={cn(subtitleWrapperVariants())}>
      <p className={cn(subtitleVariants({ textAlignment }))}>
        {displaySubtitle}
      </p>
    </div>

    {ctaText && (
      <div className="w-fit mt-[8px] pointer-events-auto">
        <Button
          cta={{ text: ctaText, variant: "white", size: "xsmall" }}
          onClick={onCtaClick}
        />
      </div>
    )}
  </div>
);

const SeoStaticBanner: React.FC<SeoStaticBannerProps> = ({
  images,
  backgroundColor,
  heading = "View Challan Details",
  subtitle = "Enter your Vehicle Number",
  textAlignment = "center",
  className,
  aspectRatioValue,
  onView,
  onItemClick,
  ImageLoader,
}) => {
  const handleMediaView = React.useCallback(
    (_item: React.ReactNode, index: number) => {
      if (images[index]) {
        onView?.(images[index], index);
      }
    },
    [images, onView],
  );

  if (!images.length) return null;

  return (
    <div
      className={cn(bannerContainerVariants(), className)}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <SliderCarousel
        items={images.map((image, index) => {
          const isEager = index === 0;
          const commonProps = {
            src: image.url,
            alt: image.alt,
            className: cn(bannerImageVariants()),
            loading: (isEager ? "eager" : "lazy") as "eager" | "lazy",
            fetchPriority: (isEager ? "high" : "low") as
              | "high"
              | "low"
              | "auto",
          };
          return (
            <div
              key={image.id}
              className="relative w-full h-full"
              data-testid={`banner-slide-${image.id}`}
            >
              {ImageLoader ? (
                <ImageLoader {...commonProps} />
              ) : (
                <img {...commonProps} />
              )}
              {renderTextOverlay(
                image.title || heading,
                image.subtitle || subtitle,
                image.text,
                image.textAlignment || textAlignment,
                (e) => {
                  onItemClick?.(e, image);
                },
              )}
            </div>
          );
        })}
        onView={handleMediaView}
        onItemClick={(e, _item, index) => {
          if (images[index]) {
            onItemClick?.(e as React.MouseEvent, images[index]);
          }
        }}
        showDots={images.length > 1}
        aspectRatioValue={aspectRatioValue}
        dotsConfiguration={{
          active:
            "border-0 border-transparent bg-white rounded-full w-[8px] h-[8px] opacity-100",
          inactive:
            "border-0 border-transparent bg-white rounded-full w-[4px] h-[4px] opacity-70",
          bottom: "bottom-[90px] z-20",
          gap: "gap-20",
        }}
      />
    </div>
  );
};

export type { SeoStaticBannerProps, BannerImageItem } from "./types";
export default SeoStaticBanner;
