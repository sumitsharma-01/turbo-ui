/// <reference types="./images.d.ts" />
import React from "react";
import { cva } from "class-variance-authority";
import Badge from "@cspl/badge";
import type { BadgeVariant } from "@cspl/badge";
import CarTagPill from "./car-tag-pill";
import type { CarCardV4Props } from "./types";
import wishlistIcon from "./images/wishlist.svg";
import wishlistActiveIcon from "./images/wishlist-active.svg";

const DEFAULT_CAR_IMAGE =
  "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png";

const textItemClass = cva("whitespace-nowrap", {
  variants: {
    bold: {
      true: "font-semibold",
      false: "font-medium",
    },
    italic: {
      true: "italic",
      false: "",
    },
    strikeThrough: {
      true: "line-through decoration-current",
      false: "",
    },
    underline: {
      true: "underline decoration-dashed underline-offset-4",
      false: "no-underline",
    },
  },
  defaultVariants: {
    bold: false,
    italic: false,
    strikeThrough: false,
    underline: false,
  },
});

const ImageContainer: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
    containerClassName?: string;
    ImageLoader?: React.ComponentType<
      React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
    >;
    carImageProps?: React.ImgHTMLAttributes<HTMLImageElement>;
    useRawImg?: boolean;
  }
> = ({
  ImageLoader,
  className,
  containerClassName,
  carImageProps,
  useRawImg,
  ...props
}) => {
  if (!ImageLoader || useRawImg) {
    return <img className={className} {...props} />;
  }

  return (
    <div className={/* istanbul ignore next */ containerClassName || className}>
      <ImageLoader {...props} className={className} {...carImageProps} />
    </div>
  );
};

const CarCardV4List: React.FC<CarCardV4Props> = ({
  title,
  subtitle,
  listingPrice,
  listingImage,
  carInfoBadges,
  carTag,
  businessTag,
  usp,
  discountData,
  emiDetails,
  isEMIPrimary = false,
  location,
  isWishlisted = false,
  showWishlistIcon = true,
  faded = false,
  deepLinkUrl,
  footerGradient,
  onWishlistClick,
  onCardClick,
  onEmiClick,
  onBusinessTagClick,
  onCarInfoBadgeClick,
  onDiscountDataClick,
  ImageLoader,
  carImageProps,
  carCategory,
  platformImage,
}) => {
  const Container: React.ElementType = deepLinkUrl ? "a" : "div";
  const emiIconClass = emiDetails?.icon?.trim();

  return (
    <Container
      className="flex flex-col items-start overflow-clip relative rounded-120 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] cursor-pointer clickBlur"
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        onCardClick?.(e);
      }}
      href={deepLinkUrl}
      role="article"
      aria-label={`${title} car listing`}
    >
      {/* Body Row — thumbnail left + content right */}
      <div className="bg-white flex items-start relative shrink-0 w-full">
        {/* Thumbnail Container */}
        <div className="flex flex-col h-880 items-start pl-80 py-80 relative shrink-0">
          {/* Thumbnail */}
          <div className="bg-[#e2e8f0] flex flex-col gap-100 h-760 items-start justify-center overflow-clip relative rounded-80 shrink-0 w-33.5">
            {/* Car Image */}
            <div className="aspect-[700/394] relative shrink-0 w-full">
              <ImageContainer
                ImageLoader={ImageLoader}
                src={listingImage?.url ?? DEFAULT_CAR_IMAGE}
                alt={listingImage?.alt || title}
                carImageProps={carImageProps}
                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                containerClassName="absolute inset-0 size-full"
                loading="lazy"
              />
            </div>

            {/* Featured Tag — absolute bottom-left of thumbnail */}
            {carTag && (
              <div className="absolute bottom-0 left-0 flex flex-col items-start">
                <CarTagPill
                  label={carTag.displayText || ""}
                  variant={carTag.variant}
                />
              </div>
            )}

            {/* Car Category badge (e.g. Elite) */}
            {carCategory && (
              <img
                src={carCategory.url}
                alt={carCategory.alt || ""}
                className="object-contain"
              />
            )}

            {/* Platform image */}
            {platformImage && (
              <ImageContainer
                ImageLoader={ImageLoader}
                useRawImg
                src={platformImage.url}
                alt={platformImage.alt || ""}
                className="object-contain"
              />
            )}
          </div>
        </div>

        {/* Top Info */}
        <div className="flex flex-[1_0_0] flex-col gap-60 items-start min-h-px min-w-px pb-40 pl-60 pr-80 pt-80 relative">
          {/* MMYV Container */}
          <div className="flex flex-col gap-0 items-start relative shrink-0 w-full">
            {/* Title Row */}
            <div className="flex gap-80 items-start relative shrink-0 w-full">
              {/* Title + Subtitle Column */}
              <div className="flex flex-[1_0_0] flex-col gap-20 items-start min-h-px min-w-px relative">
                {/* Title */}
                <h3 className="font-semibold text-fs-130 leading-[18px] text-[#020618] overflow-hidden text-ellipsis whitespace-nowrap w-full">
                  {title}
                </h3>

                {/* Subtitle */}
                {subtitle &&
                  (!Array.isArray(subtitle) || subtitle.length > 0) && (
                    <div className="flex gap-40 items-center relative shrink-0 w-full">
                      <p className="font-medium text-fs-110 leading-[17px] text-[#62748e] flex-[1_0_0] min-h-px min-w-px overflow-hidden text-ellipsis whitespace-nowrap">
                        {Array.isArray(subtitle)
                          ? subtitle.join(" \u2022 ")
                          : subtitle}
                      </p>
                    </div>
                  )}
              </div>

              {/* Wishlist Icon */}
              {showWishlistIcon && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onWishlistClick?.();
                  }}
                  className="overflow-clip relative shrink-0 size-200 cursor-pointer clickBlur"
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  <img
                    src={isWishlisted ? wishlistActiveIcon : wishlistIcon}
                    alt=""
                    className="block max-w-none size-full"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-white flex flex-col gap-20 items-start relative shrink-0 w-full">
            {/* EMI Row — shown FIRST when isEMIPrimary */}
            {isEMIPrimary && emiDetails?.displayText && (
              <div
                className={`flex gap-20 items-end relative shrink-0 ${onEmiClick ? "cursor-pointer clickBlur" : ""}`}
                aria-label="EMI details"
                onClick={(e) => {
                  if (onEmiClick) {
                    e.stopPropagation();
                    e.preventDefault();
                    onEmiClick();
                  }
                }}
              >
                {emiIconClass && (
                  <i
                    className={`${emiIconClass} overflow-clip relative shrink-0`}
                    style={{
                      width: 9,
                      height: 9,
                      fontSize: 9,
                      color: "#0f172b",
                    }}
                  />
                )}
                <div className="flex items-baseline">
                  <span className="font-bold text-fs-130 leading-[17px] text-[#0f172b] whitespace-nowrap relative shrink-0">
                    {emiDetails.displayText}
                  </span>
                  {emiDetails?.frequency && (
                    <span className="font-medium text-[9px] leading-[14px] text-[#62748e] whitespace-nowrap relative shrink-0">
                      {emiDetails.frequency}
                    </span>
                  )}
                  {emiDetails?.subText && (
                    <span className="font-medium text-[9px] leading-[14px] text-[#62748e] whitespace-nowrap relative shrink-0">
                      {` ${emiDetails.subText}`}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Price Row */}
            <div className="flex gap-40 items-center relative shrink-0 w-full">
              {/* Currency + Price */}
              <div className="flex gap-0 items-center justify-center relative shrink-0">
                {listingPrice?.icon && (
                  <i
                    className={`${listingPrice.icon} overflow-clip relative shrink-0`}
                    style={{
                      width: isEMIPrimary ? 11 : 13,
                      height: isEMIPrimary ? 11 : 13,
                      fontSize: isEMIPrimary ? 11 : 13,
                      color: "#0f172b",
                      fontWeight: 700,
                    }}
                  />
                )}
                <span
                  className={`${isEMIPrimary ? "font-semibold text-fs-110 leading-[17px]" : "font-bold text-fs-130 leading-4"} text-[#0f172b] whitespace-nowrap relative shrink-0`}
                >
                  {listingPrice?.price?.displayText}
                </span>
              </div>

              {/* Strike-through price */}
              {listingPrice?.strikeThrough?.displayText && (
                <>
                  {listingPrice?.icon && (
                    <i
                      className={`${listingPrice.icon} overflow-clip relative shrink-0`}
                      style={{
                        width: isEMIPrimary ? 11 : 13,
                        height: isEMIPrimary ? 11 : 13,
                        fontSize: isEMIPrimary ? 11 : 13,
                        color: "#62748e",
                        fontWeight: 400,
                      }}
                    />
                  )}
                  <span className="font-medium text-fs-110 leading-[17px] text-[#62748e] line-through whitespace-nowrap relative shrink-0">
                    {listingPrice.strikeThrough.displayText}
                  </span>
                </>
              )}

              {/* Discount Pill */}
              {discountData?.items && discountData.items.length > 0 && (
                <div className="bg-gradient-to-r from-[#f0fdf4] to-[rgba(240,253,244,0)] flex h-4 items-center justify-center px-1 relative rounded-160 shrink-0">
                  {discountData.items.map((item, index) => (
                    <span
                      key={index}
                      className={`text-[9px] leading-[14px] ${textItemClass({
                        bold: item?.bold ?? true,
                        strikeThrough: item?.strikeThrough,
                        underline: item?.underline,
                      })} ${onDiscountDataClick ? "cursor-pointer clickBlur" : ""}`}
                      style={{ color: item?.color || "#008236" }}
                      onClick={(e) => {
                        if (onDiscountDataClick) {
                          e.stopPropagation();
                          e.preventDefault();
                          onDiscountDataClick(e, item);
                        }
                      }}
                      aria-label={
                        onDiscountDataClick
                          ? `${item?.text} details`
                          : undefined
                      }
                    >
                      {item?.text}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Secondary EMI row — shown BELOW price when !isEMIPrimary */}
            {!isEMIPrimary && emiDetails?.displayText && (
              <div
                className={`flex gap-20 items-center relative shrink-0 ${onEmiClick ? "cursor-pointer clickBlur" : ""}`}
                aria-label="EMI details"
                onClick={(e) => {
                  if (onEmiClick) {
                    e.stopPropagation();
                    e.preventDefault();
                    onEmiClick();
                  }
                }}
              >
                {emiIconClass && (
                  <i
                    className={`${emiIconClass} overflow-clip relative shrink-0`}
                    style={{
                      width: 9,
                      height: 9,
                      fontSize: 9,
                      color: "#0f172b",
                    }}
                  />
                )}
                <span className="font-semibold text-fs-130 leading-[17px] text-[#0f172b] whitespace-nowrap relative shrink-0 mr-0.5">
                  {emiDetails.displayText}
                  {emiDetails?.frequency && emiDetails.frequency}
                </span>
                {emiDetails?.subText && (
                  <span className="font-medium text-[9px] leading-[14px] text-[#62748e] whitespace-nowrap relative shrink-0">
                    {emiDetails.subText}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Badges Container */}
      {carInfoBadges && carInfoBadges.length > 0 && (
        <div className="bg-white flex flex-col items-start px-120 py-40 relative shrink-0 w-full">
          <div className="flex gap-40 items-center overflow-clip relative shrink-0 w-full">
            {carInfoBadges.slice(0, 4).map((badge, index) => (
              <div
                key={index}
                onClick={(e) => {
                  if (onCarInfoBadgeClick) {
                    e.stopPropagation();
                    e.preventDefault();
                    onCarInfoBadgeClick(badge, index);
                  }
                }}
                className={
                  onCarInfoBadgeClick ? "cursor-pointer clickBlur" : ""
                }
              >
                <Badge
                  text={badge?.text || ""}
                  variant={(badge?.variant as BadgeVariant) || "neutral"}
                  appearance={badge?.stroke ? "stroke" : "subtle"}
                  size="2xs"
                  borderRadius="curve"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* USP badge */}
      {usp && (
        <div
          className="flex items-center gap-40 px-120 py-40 relative shrink-0 w-full"
          style={{
            background:
              usp.bgColor && usp.bgColor.length > 0
                ? `linear-gradient(90deg, ${usp.bgColor.join(", ")})`
                : "linear-gradient(90deg, #FFF 0%, #F0FDF4 100%)",
          }}
        >
          {usp.icon?.name && (
            <i
              className={`${usp.icon.name} text-xs`}
              style={{ color: usp.icon.color || usp.color || undefined }}
            />
          )}
          <span
            className="text-fs-110 leading-[17px] font-semibold whitespace-nowrap"
            style={{ color: usp.color || undefined }}
          >
            {usp.text}
          </span>
        </div>
      )}

      {/* Assurance Section */}
      {/* {assurance && (
        <div
          className="bg-white flex items-center gap-40 px-120 py-40 relative shrink-0 w-full cursor-pointer"
          style={{
            background:
              assurance.bgColor && assurance.bgColor.length > 0
                ? `linear-gradient(to right, ${assurance.bgColor.join(", ")})`
                : undefined,
          }}
          onClick={(e) => {
            if (assurance.isClickable === false) return;
            e.stopPropagation();
            e.preventDefault();
            onAssuranceClick?.(assurance);
          }}
        >
          {assurance.image && (
            <ImageContainer
              ImageLoader={ImageLoader}
              useRawImg
              src={assurance.image.url}
              alt={assurance.image.alt || ""}
              className="h-140 object-contain"
            />
          )}
          {assurance.items && assurance.items.length > 0 && (
            <div className="flex items-center gap-20">
              {assurance.items.map((item, index) => (
                <span
                  key={index}
                  className={`text-fs-110 leading-[17px] whitespace-nowrap ${
                    item.bold ? "font-semibold" : "font-medium"
                  } ${item.italic ? "italic" : ""} ${
                    item.strikeThrough ? "line-through decoration-current" : ""
                  }`}
                  style={{ color: item.color || undefined }}
                >
                  {item.text}
                </span>
              ))}
            </div>
          )}
        </div>
      )} */}

      {/* Footer — Seller Type / Location */}
      {(location || businessTag) && (
        <div
          className="border-[#e2e8f0] border-solid border-t flex gap-80 items-center p-80 relative shrink-0 w-full"
          style={{
            background:
              footerGradient && footerGradient.length >= 2
                ? `linear-gradient(to right, ${footerGradient[0]}, ${footerGradient[1]})`
                : businessTag?.bgColor && businessTag.bgColor.length > 0
                  ? `linear-gradient(to right, ${businessTag.bgColor.join(", ")})`
                  : undefined,
          }}
        >
          {/* Location */}
          {location && (
            <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
              <div className="flex flex-[1_0_0] gap-40 h-full items-center min-h-px min-w-px relative">
                {location?.icon?.name && (
                  <i
                    className={`${location.icon.name} text-sm shrink-0`}
                    style={{ color: location.icon.color || "#62748e" }}
                  />
                )}
                {location?.text || location?.displayText ? (
                  <p className="flex-[1_0_0] font-medium leading-[17px] min-h-px min-w-px overflow-hidden relative text-fs-110 text-[#62748e] text-ellipsis whitespace-nowrap">
                    {location.text || location.displayText}
                  </p>
                ) : (
                  <>
                    {location.hubName && (
                      <p className="font-medium leading-[17px] min-h-px min-w-px overflow-hidden relative text-fs-110 text-[#62748e] text-ellipsis whitespace-nowrap">
                        {location.hubName}
                      </p>
                    )}
                    {location.distance && (
                      <p className="font-medium leading-[17px] min-h-px min-w-px overflow-hidden relative text-fs-110 text-[#62748e] text-ellipsis whitespace-nowrap">
                        {location.distance}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Business Tag (Cars24 Prime image) */}
          {businessTag && (
            <div
              className="flex gap-[3px] items-center relative shrink-0 cursor-pointer clickBlur"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onBusinessTagClick?.(businessTag);
              }}
            >
              <ImageContainer
                ImageLoader={ImageLoader}
                useRawImg
                src={businessTag?.media?.url || ""}
                alt={businessTag?.media?.alt || ""}
                className="w-auto object-contain"
              />
            </div>
          )}
        </div>
      )}

      {/* Faded overlay for SOLD/UPCOMING */}
      {faded && (
        <div className="absolute inset-0 bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed" />
      )}
    </Container>
  );
};

export default CarCardV4List;
