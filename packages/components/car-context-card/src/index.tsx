import React, { useMemo } from "react";
import type { CarContextCardProps } from "./types";
import {
  cardWrapperClass,
  cardContentClass,
  cardMediaClass,
  TitleClass,
  SubTitleClass,
  stripClass,
  containerClass,
  mediaTagClass,
  mediaBaseImageClass,
} from "./styles";
import LinkButton from "../../link-button/src";

const CarContextCard: React.FC<CarContextCardProps> = ({
  title,
  subTitle,
  background,
  borderColor,
  media,
  strip,
  cta,
  ImageLoader,
  onClick,
  tone,
}) => {
  const hasStrip = useMemo(() => {
    return strip?.text;
  }, [strip?.text]);

  const imageElement = useMemo(() => {
    if (!media?.overlayImage) return null;

    const commonProps = {
      src: media.overlayImage,
      alt: media.alt || "Image",
      className: mediaBaseImageClass(),
      "data-testid": "car-context-card-media",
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
      style={{
        background: strip?.background || background || "bg-slate-100",
        borderColor: strip?.borderColor || borderColor || "border-slate-200",
      }}
    >
      {strip?.text && (
        <div
          className={stripClass()}
          style={{
            color: strip?.color || "text-slate-900",
          }}
        >
          {strip?.text}
        </div>
      )}

      <div
        className={cardWrapperClass({ hasStrip: Boolean(hasStrip) })}
        style={{
          background: background || "bg-white-100",
          borderColor: borderColor || "border-slate-200",
        }}
      >
        <div className={cardContentClass()}>
          {title?.text && (
            <p
              className={TitleClass()}
              style={{ color: title?.color || "text-slate-900" }}
            >
              {title.text}
            </p>
          )}
          {subTitle?.text && (
            <p
              className={SubTitleClass()}
              style={{
                color: subTitle?.color || "text-slate-500",
                opacity: !hasStrip ? 0.5 : 1,
              }}
            >
              {subTitle.text}
            </p>
          )}

          {cta && cta?.text && (
            <span className="mt-20">
              <LinkButton
                size="xs"
                className={"pt-80 pr-160"}
                tone={tone ?? (hasStrip ? "neutral" : "inverse")}
                widgetHeader={{ cta }}
                onLinkClick={onClick}
              />
            </span>
          )}
        </div>

        {media?.overlayImage && (
          <div className={cardMediaClass()}>
            {media?.url && (
              <img src={media?.url} alt={"tag"} className={mediaTagClass()} />
            )}
            {imageElement}
          </div>
        )}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default CarContextCard;
