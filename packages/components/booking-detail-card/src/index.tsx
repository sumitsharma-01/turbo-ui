import React from "react";
import LineTitle from "@cspl/line-title";
import Button from "@cspl/button";
import { cn } from "@/utils/cn";
import type {
  BookingDetailCardProps,
  DetailItemProps,
  ImageLoaderProps,
} from "./types";
import {
  cardClass,
  detailItemWrapperClass,
  mediaWrapperClass,
  iconWrapperClass,
  iconClass,
  contentWrapperClass,
  titleClass,
  subtitleClass,
  dividerClass,
  ctaWrapperClass,
  nativeImageClass,
} from "./styles";

interface DetailItemComponentProps {
  item: DetailItemProps;
  ImageLoader?: React.ComponentType<ImageLoaderProps>;
}

const DetailItem = ({ item, ImageLoader }: DetailItemComponentProps) => {
  const { media, title, subTitle } = item || {};
  const isIcon = media?.type === "icon" && media?.icon?.name;
  const isImage = media?.type === "image" && media?.url;

  const imageElement = () => {
    // media.url is guaranteed to exist since imageElement is only called when isImage is true
    const commonProps = {
      src: media!.url as string,
      alt: media?.alt || "",
      fill: true,
      className: "object-cover",
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img
        src={commonProps.src}
        alt={commonProps.alt}
        className={nativeImageClass()}
      />
    );
  };

  return (
    <div className={detailItemWrapperClass()}>
      {(isIcon || isImage) && (
        <div className={mediaWrapperClass()}>
          {isIcon ? (
            <div className={iconWrapperClass()}>
              <span
                className={cn(iconClass(), media.icon?.name)}
                style={media.icon?.color ? { color: media.icon.color } : {}}
              />
            </div>
          ) : (
            imageElement()
          )}
        </div>
      )}
      <div className={contentWrapperClass()}>
        {title?.text && (
          <p
            className={titleClass()}
            style={title.color ? { color: title.color } : {}}
          >
            {title.text}
          </p>
        )}
        {subTitle?.text && (
          <p
            className={subtitleClass()}
            style={subTitle.color ? { color: subTitle.color } : {}}
          >
            {subTitle.text}
          </p>
        )}
      </div>
    </div>
  );
};

const BookingDetailCard: React.FC<BookingDetailCardProps> = ({
  data,
  widgetHeader,
  ImageLoader,
  handleCtaClick = () => {},
}) => {
  const items = data?.items || [];
  const ctas = data?.ctas || [];

  return (
    <>
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-160">
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}
      <div className={cardClass()}>
        {Array.isArray(items) &&
          items.length > 0 &&
          items.map((item, index) => (
            <div key={index}>
              <DetailItem item={item} ImageLoader={ImageLoader} />
              {index < items.length - 1 && <div className={dividerClass()} />}
            </div>
          ))}
        {Array.isArray(ctas) && ctas.length > 0 && (
          <div className={ctaWrapperClass()}>
            {ctas.map((ctaItem, index) => {
              const buttonProps = {
                text: ctaItem?.text || ctaItem?.title || "",
                variant: (
                  ctaItem?.type ||
                  ctaItem?.variant ||
                  "primary"
                ).toLowerCase() as
                  | "primary"
                  | "secondary"
                  | "tertiary"
                  | "descriptive"
                  | "black"
                  | "translucent"
                  | "white",
              };

              return (
                <div key={index}>
                  <Button
                    cta={buttonProps}
                    onClick={() => handleCtaClick(ctaItem)}
                    disabled={ctaItem?.disabled || false}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default BookingDetailCard;
export type {
  BookingDetailCardProps,
  DetailItemProps,
  CTAProps,
  ImageLoaderProps,
} from "./types";
