import React, { useMemo } from "react";
import type { CarStateCardProps } from "./types";
import {
  containerClass,
  cardBodyClass,
  cardContentClass,
  badgeClass,
  titleClass,
  subtitleClass,
  separatorClass,
  mediaWrapperClass,
  ctaWrapperClass,
} from "./styles";
import Button from "@cspl/button";

const CarStateCard: React.FC<CarStateCardProps> = ({
  primaryTitle,
  secondaryTitle,
  subTitle,
  media,
  cornerBadge,
  footer,
  ImageLoader,
  onCTAClick = () => {},
  borderColor,
}) => {
  const imageElement = useMemo(() => {
    if (!media?.url) return null;

    if (media?.type === "video") {
      return (
        <video
          src={media?.url}
          controls={false}
          muted={true}
          playsInline
          className="w-full h-full object-cover rounded-lg"
        />
      );
    }

    const commonProps = {
      src: media.url,
      alt: media.alt || "Image",
      className: "w-full h-full object-cover rounded-lg",
      "data-testid": "card-media-image",
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, media]);

  return (
    <div
      className={containerClass()}
      style={{ borderColor: borderColor || "var(--color-slate-200)" }}
    >
      <div className={cardBodyClass()}>
        <div className={cardContentClass()}>
          {cornerBadge?.url && (
            <div className={badgeClass()}>
              <img
                src={cornerBadge?.url}
                alt="badge"
                className="block h-full object-contain"
              />
            </div>
          )}

          {primaryTitle?.text && (
            <div
              className={titleClass()}
              style={{ color: primaryTitle?.color }}
            >
              {primaryTitle?.text}
            </div>
          )}

          {secondaryTitle?.text && (
            <div
              className={titleClass()}
              style={{ color: secondaryTitle?.color }}
            >
              {secondaryTitle?.text}
            </div>
          )}

          {subTitle?.text && (
            <div className={subtitleClass()} style={{ color: subTitle?.color }}>
              {subTitle?.text}
            </div>
          )}
        </div>

        {media?.url && (
          <div className={mediaWrapperClass()}>{imageElement}</div>
        )}
      </div>

      <div className={separatorClass()} />

      {footer?.cta && !!footer?.cta?.length && (
        <div className={ctaWrapperClass()}>
          {footer?.cta?.map((item, index) => (
            <Button
              key={index}
              cta={item}
              onClick={(e) => onCTAClick?.(e, item)}
              disabled={item?.disabled || false}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CarStateCard;
