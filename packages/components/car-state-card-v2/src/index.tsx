import React, { useMemo } from "react";
import type { CarStateCardV2Props } from "./types";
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
  infoContainerClass,
  infoItemClass,
  infoIconWrapperClass,
  infoVerticalDividerClass,
  infoTitleClass,
  infoSubtitleClass,
} from "./styles";
import Button from "@cspl/button";
import { cn } from "@/utils/cn";

const CarStateCardV2: React.FC<CarStateCardV2Props> = ({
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
      className: "w-full h-full object-contain rounded-lg",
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
      {footer?.info && footer.info.length > 0 && (
        <div className={infoContainerClass()}>
          {footer.info.map((item, index, array) => (
            <React.Fragment key={index}>
              <div
                className={cn(infoItemClass(), index === 1 && "justify-end")}
              >
                <div className="flex items-center gap-80">
                  {item.icon.name && (
                    <div
                      className={infoIconWrapperClass()}
                      style={{ backgroundColor: item.icon.background }}
                    >
                      <span
                        className={cn(item.icon.name, "icon-xl")}
                        style={{ color: item.icon.color }}
                      />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <p
                      className={infoTitleClass()}
                      style={{ color: item.title.color }}
                    >
                      {item.title.text}
                    </p>
                    <p
                      className={infoSubtitleClass()}
                      style={{ color: item.subtitle.color }}
                    >
                      {item.subtitle.text}
                    </p>
                  </div>
                </div>
              </div>
              {index === 0 && array.length > 1 && (
                <div className={infoVerticalDividerClass()} />
              )}
            </React.Fragment>
          ))}
        </div>
      )}
      {footer?.otp && footer?.otp?.value && (
        <React.Fragment>
          <div className="flex items-center justify-between">
            <div className="text-fs-130 font-semibold">
              {footer?.otp?.title}
            </div>
            <div className="flex items-center gap-1">
              {footer?.otp?.value &&
                footer?.otp?.value.split("").map((item, index) => (
                  <div
                    className="h-[32px] w-[32px] rounded-sm flex items-center justify-center bg-brand-blue-25 text-brand-blue-300 text-fs-190 font-bold"
                    key={index}
                  >
                    {item}
                  </div>
                ))}
            </div>
          </div>
        </React.Fragment>
      )}
      {footer?.amount && (
        <React.Fragment>
          <div className="grid grid-cols-2 gap-3 justify-between">
            <div className="flex flex-col">
              <span className="text-fs-130 font-medium text-slate-500">
                {footer?.amount?.title}
              </span>
              <p className="text-fs-190 font-bold">
                {footer?.amount?.subTitle}
              </p>
            </div>
            {footer.amount.cta && (
              <Button
                cta={{
                  ...footer.amount.cta,
                  variant: footer.amount.cta.variant || "primary",
                }}
                onClick={(e) => onCTAClick?.(e, footer.amount!.cta!)}
                disabled={footer.amount.cta.disabled || false}
              />
            )}
          </div>
        </React.Fragment>
      )}
    </div>
  );
};

export default CarStateCardV2;
