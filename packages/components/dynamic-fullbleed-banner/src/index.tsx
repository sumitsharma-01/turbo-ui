/* istanbul ignore file */
import React, { useMemo } from "react";
import Button from "@cspl/button";
import type { DynamicFullbleedBannerProps } from "./types";

const DynamicFullbleedBanner: React.FC<DynamicFullbleedBannerProps> = ({
  title,
  subTitle,
  subTitleIcon,
  cta,
  media,
  bgMedia,
  onCtaClick,
  ImageLoader,
}) => {
  const containerStyle = bgMedia?.url
    ? { backgroundImage: `url(${bgMedia.url})` }
    : {};

  const imageElement = useMemo(() => {
    if (!media?.url) return null;

    const commonProps = {
      src: media.url,
      alt: media.alt || "Image",
      className: "w-520 object-contain",
      loading: (media.lazy ? "lazy" : "eager") as "lazy" | "eager",
      "data-testid": "dynamic-fullbleed-banner-media",
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, media]);

  return (
    <div
      className="w-full relative px-120 py-40 pt-120 sm:px-400 lg:px-880 md:py-240 overflow-hidden bg-cover bg-center"
      style={{
        ...containerStyle,
      }}
      data-testid="dynamic-fullbleed-banner-container"
    >
      <div className="flex gap-80 h-full">
        <div className="flex items-center justify-between flex-1 gap-80">
          <div className="flex flex-col justify-center flex-1">
            {title && (
              <h2
                className="text-fs-170 md:text-3xl font-semibold text-slate-900 line-clamp-1"
                data-testid="dynamic-fullbleed-banner-title"
              >
                {title}
              </h2>
            )}

            {subTitle && (
              <p
                className="text-fs-130 md:text-sm font-normal text-slate-500 line-clamp-1 flex items-center gap-20"
                data-testid="dynamic-fullbleed-banner-subtitle"
              >
                {subTitleIcon && (
                  <i
                    className={`${subTitleIcon} text-base`}
                    data-testid="dynamic-fullbleed-banner-subtitle-icon"
                  />
                )}
                <span>{subTitle}</span>
              </p>
            )}
          </div>

          {/* Show media only if no CTA is present */}
          {media?.url && !cta?.text && (
            <div className="flex-shrink-0 flex items-center justify-center relative w-480 h-480">
              {imageElement}
            </div>
          )}
        </div>

        {/* Show CTA only if present (takes priority over media) */}
        {cta && (
          <div className="flex items-center justify-between">
            <Button
              cta={{
                size: "small",
                text: cta.text || "",
                leadingIcon: cta.leftIcon,
                trailingIcon: cta.rightIcon,
                variant: cta.variant || "black",
              }}
              onClick={(e) => onCtaClick?.(e, cta)}
              data-testid="dynamic-fullbleed-banner-cta"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DynamicFullbleedBanner;
