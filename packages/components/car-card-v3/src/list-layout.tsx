/// <reference types="./images.d.ts" />
import React from "react";
import { cva } from "class-variance-authority";
import CornerBadge from "@cspl/corner-badge";
import type { CornerBadgeVariant } from "@cspl/corner-badge";
import Badge from "@cspl/badge";
import type { BadgeVariant } from "@cspl/badge";
import type { CarCardV3Props } from "./types";
import wishlistIcon from "./images/wishlist.svg";
import wishlistActiveIcon from "./images/wishlist-active.svg";

const ctaButtonVariants = cva(
  "inline-flex items-center gap-[4px] font-semibold transition-colors bg-transparent select-none whitespace-nowrap text-ellipsis overflow-hidden focus:outline-none clickBlur",
  {
    variants: {
      tone: {
        brand: "text-brand-blue-300 active:text-brand-blue-500",
      },
      size: {
        sm: "text-[13px] leading-[16px]",
      },
      disabled: {
        true: "cursor-not-allowed text-slate-300 pointer-events-none",
        false: "cursor-pointer",
      },
    },
    defaultVariants: {
      tone: "brand",
      size: "sm",
      disabled: false,
    },
  },
);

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
  }
> = ({
  ImageLoader,
  className,
  containerClassName,
  carImageProps,
  ...props
}) => {
  if (!ImageLoader) {
    return <img className={className} {...props} />;
  }

  return (
    <div className={/* istanbul ignore next */ containerClassName || className}>
      <ImageLoader {...props} className={className} {...carImageProps} />
    </div>
  );
};

const CarCardV3List: React.FC<CarCardV3Props> = ({
  title,
  subtitle,
  listingPrice,
  listingImage,
  carInfoBadges,
  carTag,
  businessTag,
  carCategory,
  usp,
  discountData,
  emiDetails,
  isEmiPrimary = false,
  location,
  assurance,
  platformImage,
  cta,
  isWishlisted = false,
  showWishlistIcon = true,
  faded = false,
  deepLinkUrl,
  onWishlistClick,
  onCardClick,
  onEmiClick,
  onAssuranceClick,
  onBusinessTagClick,
  onCtaClick,
  onDiscountDataClick,
  ImageLoader,
  carImageProps,
}) => {
  /* istanbul ignore next */
  const handleBusinessTagClick = () => {
    if (businessTag) {
      onBusinessTagClick?.(businessTag);
    }
  };

  /* istanbul ignore next */
  const handleAssuranceClick = () => {
    if (assurance) {
      onAssuranceClick?.(assurance);
    }
  };

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  return (
    <Container
      className="bg-white border-[0.5px] relative border-slate-200 rounded-2xl cursor-pointer overflow-hidden shadow-[0_0_0.75rem_0_rgba(0,0,0,0.06)] flex items-start clickBlur"
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        onCardClick?.(e);
      }}
      href={deepLinkUrl}
      role="article"
      aria-label={`${title} car listing`}
    >
      {/* Thumbnail Section - Left side - 112px width for mobile */}
      <div className="relative shrink-0 w-[112px] self-stretch border-r-[0.5px] border-slate-100 flex flex-col items-center justify-center overflow-hidden">
        {/* Background gradient/platform */}
        {platformImage && (
          <div className="absolute inset-0 z-0">
            <ImageContainer
              ImageLoader={ImageLoader}
              src={platformImage?.url || ""}
              alt={platformImage?.alt || ""}
              className="w-full h-full object-cover opacity-50"
              containerClassName="w-full h-full"
            />
          </div>
        )}

        {/* Car Image - mobile optimized */}
        <div className="relative z-10 w-full flex-1 flex items-center justify-center p-[10px]">
          <ImageContainer
            ImageLoader={ImageLoader}
            src={listingImage?.url || ""}
            alt={listingImage?.alt || title}
            carImageProps={carImageProps}
            className="w-full h-auto object-contain"
            containerClassName="w-full h-auto object-contain"
            loading="lazy"
          />
        </div>

        {/* Business Tag (CARS24 Owned Stock) - Bottom of thumbnail */}
        {businessTag && (
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center h-[49px] p-[10px] z-20">
            <div
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleBusinessTagClick();
              }}
              className="flex items-center justify-center cursor-pointer clickBlur shrink-0"
            >
              <ImageContainer
                ImageLoader={ImageLoader}
                src={businessTag?.media?.url || ""}
                alt={businessTag?.media?.alt || ""}
                className="object-contain w-[86px] h-[18px]"
                containerClassName="w-[86px] h-[18px]"
                width={86}
                height={18}
              />
            </div>
          </div>
        )}
      </div>

      {/* Detail Body - Right side - flexible width for mobile */}
      <div className="flex flex-col flex-1 min-w-0 w-[224px]">
        {/* Top Info Section - mobile padding */}
        <div className="flex flex-col gap-[6px] pl-[8px] pr-[12px] pt-[12px] pb-[4px]">
          {/* Title Row with Wishlist */}
          <div className="flex gap-[8px] items-start">
            <div className="flex flex-col gap-[2px] flex-1 min-w-0">
              {/* Title - 13px Bold, line-height 16px */}
              <h3 className="font-bold text-stone-900 text-[13px] leading-[16px] line-clamp-1">
                {title}
              </h3>
              {/* Subtitle - 11px Medium, line-height 17px */}
              {subtitle && (
                <p className="font-medium text-slate-500 text-[11px] leading-[17px] line-clamp-1">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Wishlist Icon - 20px x 20px for mobile */}
            {showWishlistIcon && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onWishlistClick?.();
                }}
                className="shrink-0 cursor-pointer clickBlur"
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <img
                  src={isWishlisted ? wishlistActiveIcon : wishlistIcon}
                  alt=""
                  className="w-[20px] h-[20px]"
                />
              </div>
            )}
          </div>

          {/* Category + USP Row - only render if either exists */}
          {(carCategory || usp) && (
            <div className="flex items-center gap-[6px] self-stretch">
              {/* Category badge (Elite) - 6px horizontal, 4px vertical padding */}
              {carCategory && (
                <div
                  className="flex items-start overflow-hidden px-[6px] py-[4px] rounded-full"
                  style={{
                    background:
                      "linear-gradient(91deg, #F1F1F1 5%, #FFF 79.37%)",
                  }}
                >
                  <img
                    src={carCategory?.url || ""}
                    alt={carCategory.alt || ""}
                    loading="lazy"
                    className="h-[8px] object-contain"
                  />
                </div>
              )}

              {/* USP badge (Top model) - 9px SemiBold */}
              {usp && (
                <div
                  className="flex items-center gap-[2px] pr-[4px] py-[2px] rounded-[16px]"
                  style={{
                    background: usp?.bgColor
                      ? `linear-gradient(90deg, ${usp.bgColor.join(", ")})`
                      : "linear-gradient(90deg, rgba(240,253,244,0) 0%, #F0FDF4 100%)",
                  }}
                >
                  {usp?.icon?.name && (
                    <i
                      className={`${usp.icon.name} text-[6px]`}
                      style={{ color: usp?.icon?.color || usp?.color }}
                    />
                  )}
                  <span
                    className="font-semibold text-[9px] leading-[14px] whitespace-nowrap"
                    style={{ color: usp?.color }}
                  >
                    {usp?.text || ""}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Feature Badges - 11px Medium, 2px gap */}
          {carInfoBadges && carInfoBadges.length > 0 && (
            <div className="flex items-center gap-[2px] overflow-hidden">
              {carInfoBadges.slice(0, 4).map((badge, index) => (
                <Badge
                  key={index}
                  text={badge?.text || ""}
                  variant={(badge?.variant as BadgeVariant) || "neutral"}
                  appearance={badge?.stroke ? "stroke" : "subtle"}
                  size="2xs"
                  borderRadius="curve"
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Info Section - Assurance + Location - only render if content exists */}
        {(assurance || location) && (
          <div className="flex items-center h-[26px] gap-[8px] bg-white w-full">
            {/* Assurance/Offers (ZERO Worry) - 9px SemiBold */}
            {assurance && (
              <div
                className={`flex flex-1 items-center min-w-0 pl-[8px] pr-[2px] py-[6px] ${assurance?.isClickable !== false ? "cursor-pointer clickBlur" : ""}`}
                style={{
                  background:
                    "linear-gradient(to right, #ecf3fe, rgba(237, 243, 251, 0))",
                }}
                onClick={(e) => {
                  if (assurance?.isClickable === false) return;
                  e.stopPropagation();
                  e.preventDefault();
                  handleAssuranceClick();
                }}
              >
                <div className="flex items-center gap-[3px]">
                  {assurance?.image && (
                    <ImageContainer
                      ImageLoader={ImageLoader}
                      src={assurance?.image?.url || ""}
                      alt={assurance?.image?.alt || ""}
                      className="w-[10px] h-[10px] shrink-0 object-contain"
                      containerClassName="w-[10px] h-[10px] shrink-0"
                    />
                  )}
                  {assurance?.items && assurance.items.length > 0 && (
                    <div className="flex items-baseline gap-[2px]">
                      {assurance.items.map((item, index) => (
                        <span
                          key={index}
                          className={`text-[9px] leading-[14px] whitespace-nowrap ${item?.bold ? "font-semibold" : "font-normal"}`}
                          style={{ color: item?.color || "#0f172b" }}
                        >
                          {item?.text}
                        </span>
                      ))}
                    </div>
                  )}
                  {assurance?.isClickable !== false && (
                    <div className="shrink-0 w-[8px] h-[10px] flex items-center justify-center">
                      <i className="chevron-right-outline text-[#45556c] text-[6px]" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Location - 11px Regular - uses location prop or falls back to assurance.subItems[0] */}
            {(location ||
              (assurance?.subItems && assurance.subItems.length > 0)) && (
              <div className="flex items-center gap-[2px] h-full justify-end pl-[8px] pr-[12px] shrink-0">
                <i
                  className={`${
                    location?.icon?.name ||
                    assurance?.subItems?.[0]?.icon?.name ||
                    "map-pin-line"
                  } text-[12px]`}
                  style={{
                    color:
                      location?.icon?.color ||
                      assurance?.subItems?.[0]?.icon?.color ||
                      "#90a1b9",
                  }}
                />
                {location?.displayText ? (
                  <span
                    className="font-normal text-[11px] leading-[17px] whitespace-nowrap"
                    style={{ color: "#90a1b9" }}
                  >
                    {location.displayText}
                  </span>
                ) : location?.hubName || location?.distance ? (
                  <>
                    {location?.hubName && (
                      <span
                        className="font-normal text-[11px] leading-[17px] whitespace-nowrap"
                        style={{ color: "#90a1b9" }}
                      >
                        {location.hubName}
                      </span>
                    )}
                    {location?.hubName && location?.distance && (
                      <span className="text-slate-300 text-[11px]">|</span>
                    )}
                    {location?.distance && (
                      <span
                        className="font-normal text-[11px] leading-[17px] whitespace-nowrap"
                        style={{ color: "#90a1b9" }}
                      >
                        {location.distance}
                      </span>
                    )}
                  </>
                ) : (
                  <span
                    className="font-normal text-[11px] leading-[17px] whitespace-nowrap"
                    style={{ color: "#90a1b9" }}
                  >
                    {assurance?.subItems?.[0]?.text || ""}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Pricing Section - mobile styles - dashed border on top always */}
        <div
          className="flex flex-col gap-[2px] px-[8px] pt-[6px] pb-[8px]"
          style={{
            borderTop: "0.5px dashed #cad5e2",
          }}
        >
          {isEmiPrimary && emiDetails?.displayText ? (
            /* EMI as primary - EMI bold on first row, Price + Discount on second row */
            <>
              {/* EMI row - 13px Bold */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onEmiClick?.();
                }}
                className="inline-flex items-center cursor-pointer clickBlur w-fit"
                aria-label="EMI details"
              >
                <span className="font-bold text-stone-900 text-[13px] leading-[16px] whitespace-nowrap">
                  {emiDetails.displayText}
                </span>
                <i className="chevron-right-outline text-stone-900 text-[10px]" />
              </div>
              {/* Price + Discount row - 11px */}
              <div className="flex items-baseline gap-[6px]">
                <span className="font-semibold text-slate-500 text-[11px] leading-[17px] whitespace-nowrap">
                  {listingPrice?.display}
                </span>
                {discountData?.items &&
                  discountData.items.length > 0 &&
                  discountData.items.map((item, index) => (
                    <span
                      key={index}
                      className={`text-[9px] leading-[14px] ${textItemClass({
                        bold: item?.bold,
                        strikeThrough: item?.strikeThrough,
                        underline: item?.underline,
                      })} ${onDiscountDataClick ? "cursor-pointer clickBlur" : ""}`}
                      style={{ color: item?.color }}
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
            </>
          ) : (
            /* Price as primary (default) - Price + Discount on first row, EMI on second row */
            <>
              {/* Price Row - 13px Bold */}
              <div className="flex items-center gap-[6px]">
                <span className="font-bold text-stone-900 text-[13px] leading-[16px] whitespace-nowrap">
                  {listingPrice?.display}
                </span>

                {/* Discount/Savings - 9px Medium */}
                {discountData?.items && discountData.items.length > 0 && (
                  <div className="flex items-center gap-[6px]">
                    <div className="w-[0.5px] h-[8px] bg-[#d9d9d9]" />
                    <div className="flex gap-[2px] items-baseline text-[9px] leading-[14px]">
                      {discountData?.items?.map((item, index) => (
                        <span
                          key={index}
                          className={`${textItemClass({
                            bold: item?.bold,
                            strikeThrough: item?.strikeThrough,
                            underline: item?.underline,
                          })} ${onDiscountDataClick ? "cursor-pointer clickBlur" : ""}`}
                          style={{ color: item?.color }}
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
                  </div>
                )}
              </div>

              {/* EMI Details - 11px Regular */}
              {emiDetails?.displayText && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onEmiClick?.();
                  }}
                  className="inline-flex items-center cursor-pointer clickBlur w-fit"
                  aria-label="EMI details"
                >
                  <span className="font-normal text-slate-500 text-[11px] leading-[17px] whitespace-nowrap">
                    {emiDetails.displayText}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* CTA Buttons - mobile height */}
        {cta && cta.length > 0 && (
          <div className="flex items-center h-[28px] border-t-[0.5px] border-slate-200">
            {cta.map((button, index) => (
              <React.Fragment key={index}>
                {index > 0 && (
                  <div className="w-[0.5px] h-[16px] bg-slate-200" />
                )}
                <div
                  className="flex items-center justify-center flex-1"
                  onClick={(e) => {
                    if (button.disabled) return;
                    e.stopPropagation();
                    e.preventDefault();
                    onCtaClick?.(button, index);
                  }}
                >
                  <span
                    className={ctaButtonVariants({
                      tone: "brand",
                      size: "sm",
                      disabled: button.disabled,
                    })}
                  >
                    {button.icon && (
                      <i
                        className={`${button.icon.name} text-[12px]`}
                        style={{ color: button.icon.color || "currentColor" }}
                      />
                    )}
                    {button.text}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      {/* Corner Badge */}
      {carTag && (
        <div className="absolute left-0 top-0 z-30">
          <CornerBadge
            variant={(carTag?.variant as CornerBadgeVariant) || "primary"}
            title={carTag?.displayText || ""}
            leftIcon={carTag?.icon || ""}
            size="small"
          />
        </div>
      )}

      {/* Faded overlay for SOLD/UPCOMING */}
      {faded && (
        <div className="absolute inset-0 bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed" />
      )}
    </Container>
  );
};

export default CarCardV3List;
