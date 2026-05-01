/* istanbul ignore file */
import React, { useMemo } from "react";
import { cn } from "@/utils/cn";
import Badge, { type BadgeProps } from "@cspl/badge";
import {
  containerClass,
  leftSlotClass,
  contentAreaClass,
  topRowClass,
  textBlockClass,
  titleClass,
  subTitleClass,
  descriptionClass,
  pointerListClass,
  pointerRowClass,
  pointerIconClass,
  pointerTextClass,
  statusCornerClass,
  highlightRowClass,
  rightIconClass,
  statusCornerBadgeClass,
  offerTagClass,
  pointerOfferTextClass,
} from "./styles";
import LineTitle from "@cspl/line-title";
import type { WidgetHeader } from "@/utils/widget-header";
import type { IconButtonProps } from "@cspl/icon-button";
import IconButton from "@cspl/icon-button";

type PointerItem = {
  tag?: BadgeProps;
  title?: string;
  icon?: string;
  iconUrl?: string;
  meta?: {
    titleStrike?: boolean;
  };
};

export interface MediaProps {
  url: string;
  alt?: string;
  lazy?: boolean;
}

export interface CornerBadgeProps {
  aspectRatio?: number;
  badgeUrl?: string;
  width?: number;
}

export interface OfferTagProps {
  text: string;
}

export interface OfferProps {
  price: string;
  strikeThroughPrice?: boolean;
  tag?: OfferTagProps;
}

export interface ServiceCardProps {
  variant?: "default" | "pointer";
  title: string;
  subTitle?: string;
  description?: string;
  strip?: {
    media: MediaProps;
    text: string;
    icon?: string;
    color?: string;
    button?: {
      icon?: string;
      theme?: IconButtonProps["theme"];
    };
  };
  bullets?: PointerItem[];
  leftBadge?: BadgeProps;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  media?: MediaProps;
  bgMedia?: MediaProps;
  widgetHeader?: WidgetHeader;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  cornerBadge?: CornerBadgeProps;
  overlayImage?: MediaProps;
  offer?: OfferProps;
  shadow?: boolean;
  borderColor?: string;
}
const ServiceCard: React.FC<ServiceCardProps> = ({
  variant = "default",
  title,
  subTitle,
  description,
  strip,
  bullets = [],
  leftBadge,
  onClick,
  media,
  widgetHeader,
  // bgMedia,
  ImageLoader,
  cornerBadge,
  overlayImage,
  offer,
  shadow = true,
  borderColor = "",
}) => {
  const imageElement = useMemo(() => {
    if (!media?.url) return null;

    const commonProps = {
      src: media.url,
      alt: media.alt || "Image",
      className: "relative w-full h-full object-fill rounded-l-2xl",
      loading: (media.lazy ? "lazy" : "eager") as "lazy" | "eager",
      "data-testid": "service-card-media",
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, media]);

  const isWidgetHeaderPresent = !!(
    widgetHeader && Object.keys(widgetHeader || {})?.length
  );

  return (
    <>
      {isWidgetHeaderPresent && (
        <div className={"mb-160"}>
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}
      <div
        className={cn(containerClass({ shadow }))}
        style={{ borderColor: borderColor || "var(--color-slate-200)" }}
        onClick={onClick}
        data-testid="service-card"
      >
        {media?.url && (
          <div className={leftSlotClass()}>
            {/* <span className="text-slate-600">↳place image</span> */}
            {imageElement}
            {overlayImage?.url && (
              <img
                src={overlayImage.url}
                alt={overlayImage.alt || "Overlay"}
                className="absolute bottom-[0.8rem] left-0 right-0 mx-auto overflow-hidden"
                loading={
                  (overlayImage.lazy ? "lazy" : "eager") as "lazy" | "eager"
                }
                data-testid="service-card-overlay-image"
              />
            )}
            {leftBadge && (
              <div className={statusCornerClass()} data-testid="status-corner">
                <Badge
                  text={leftBadge.text}
                  variant={leftBadge.variant || "success"}
                  size="2xs"
                  borderRadius="none"
                />
              </div>
            )}
            {cornerBadge?.badgeUrl && (
              <img
                src={`${cornerBadge.badgeUrl}`}
                alt="Corner badge"
                style={{
                  maxWidth: 95,
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                  maxHeight: 30,
                }}
                className={statusCornerBadgeClass()}
                data-testid="status-corner-badge"
                loading="lazy"
              />
            )}
          </div>
        )}

        <div
          className={contentAreaClass()}
          style={{ ...(!!media?.url && { borderLeft: "0.5px solid #E2E8F0" }) }}
        >
          <div className={topRowClass()}>
            <div className={textBlockClass()}>
              {title && (
                <h3 className={titleClass()} data-testid="service-card-title">
                  {title}
                </h3>
              )}

              {variant === "default" && (
                <div className="flex flex-col">
                  {subTitle && (
                    <p
                      className={subTitleClass()}
                      data-testid="service-card-subtitle"
                    >
                      {subTitle}
                    </p>
                  )}
                  {description && (
                    <p
                      className={descriptionClass()}
                      data-testid="service-card-description"
                    >
                      {description}
                    </p>
                  )}
                </div>
              )}

              {variant === "pointer" && (
                <div className={pointerListClass()} data-testid="pointer-list">
                  {bullets?.map((item, index) => (
                    <div
                      className={pointerRowClass()}
                      key={`${item.title}-${index}`}
                    >
                      {item?.title && (
                        <React.Fragment>
                          {item?.iconUrl ? (
                            <img
                              src={item.iconUrl}
                              alt="icon"
                              className={pointerIconClass()}
                            />
                          ) : (
                            item.icon && (
                              <span
                                className={cn(pointerIconClass(), item.icon)}
                                aria-hidden
                              />
                            )
                          )}

                          <span
                            className={pointerTextClass()}
                            style={
                              item.meta?.titleStrike
                                ? { textDecoration: "line-through" }
                                : {}
                            }
                          >
                            {item.title}
                          </span>
                        </React.Fragment>
                      )}
                      {item.tag && (
                        <Badge
                          text={item.tag.text}
                          variant={item.tag.variant || "success"}
                          appearance={item.tag.appearance || "subtle"}
                          size={item.tag.size || "2xs"}
                        />
                      )}
                    </div>
                  ))}

                  {offer && offer?.price && (
                    <div className={pointerRowClass()}>
                      <span
                        className={pointerOfferTextClass()}
                        style={
                          offer?.strikeThroughPrice
                            ? { textDecoration: "line-through" }
                            : {}
                        }
                      >
                        {offer?.price}
                      </span>

                      {offer?.tag && (
                        <span
                          className={offerTagClass()}
                          style={{
                            backgroundColor: "var(--color-green-600)",
                          }}
                        >
                          {offer?.tag?.text}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {!strip?.button?.icon && (
              <div className={rightIconClass()}>
                <span
                  className="chevron-right-outline text-fs-200"
                  aria-hidden
                  data-testid="chevron-right"
                />
              </div>
            )}
          </div>
          {strip?.text && (
            <div
              className={highlightRowClass({
                hasLeftImage: !!media?.url,
              })}
              data-testid="highlight-row"
            >
              {strip?.media?.url && (
                <div
                  className="absolute inset-0 z-0"
                  style={{
                    background: `url(${strip.media.url}) no-repeat center/cover`,
                  }}
                />
              )}
              <div className="relative z-10 flex items-center gap-40 w-full">
                {strip?.icon && (
                  <span
                    className={`${strip?.icon} icon-${strip?.icon} text-fs-100 ${strip?.color || "text-brand-blue-300"}`}
                    aria-hidden
                  />
                )}
                <span
                  className={`${strip?.color || "text-brand-blue-300"} font-medium text-fs-110 leading-snug line-clamp-1 flex-1`}
                >
                  {strip?.text}
                </span>
                {strip?.button?.icon && (
                  <IconButton
                    icon={strip?.button?.icon}
                    theme={strip?.button?.theme || "brand"}
                    size={"xs"}
                    style={"rounded"}
                    iconSize={"xs"}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ServiceCard;
