/// <reference types="./images.d.ts" />
import React, { useCallback, useMemo } from "react";
import { cva } from "class-variance-authority";
import CornerBadge from "@cspl/corner-badge";
import type { CornerBadgeVariant } from "@cspl/corner-badge";
import Badge from "@cspl/badge";
import CarCardChip from "@cspl/car-card-chip";
import type { BadgeVariant } from "@cspl/badge";
import type { CarCardV2Props, CTAButton, DiscountTextItem } from "./types";
import CarCardV2Skeleton from "./skeleton";
import { cn } from "@/utils/cn";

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
      true: "line-through",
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

const ctaButtonVariants = cva(
  "inline-flex items-center gap-40 font-semibold transition-colors bg-transparent select-none whitespace-nowrap text-ellipsis overflow-hidden focus:outline-none clickBlur",
  {
    variants: {
      tone: {
        brand: "text-brand-blue-300 active:text-brand-blue-500",
      },
      size: {
        sm: "text-fs-130",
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
/* istanbul ignore next */
import wishlistIcon from "./images/wishlist.svg";
/* istanbul ignore next */
import wishlistActiveIcon from "./images/wishlist-active.svg";
/* istanbul ignore next */
import curveImage from "./images/curve.png";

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

const CTAButtons: React.FC<{
  cta?: CTAButton[];
  onCtaClick?: (cta: CTAButton, index: number) => void;
}> = React.memo(({ cta, onCtaClick }) => {
  const handleCtaClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, button: CTAButton, index: number) => {
      if (button.disabled) return;
      e.stopPropagation();
      e.preventDefault();
      onCtaClick?.(button, index);
    },
    [onCtaClick],
  );

  if (!cta || cta.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center h-[2.25rem] border-t-[0.5px] border-slate-200">
      {cta.map((button, index) => (
        <React.Fragment key={index}>
          {index > 0 && <div className="w-[0.5px] h-400 bg-slate-200" />}
          <div
            className={cn(
              "flex items-center justify-center flex-1",
              ctaButtonVariants({
                tone: "brand",
                size: "sm",
                disabled: button.disabled,
              }),
            )}
            onClick={(e) => handleCtaClick(e, button, index)}
          >
            {button.text}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
});

const CarCardV2: React.FC<CarCardV2Props> = React.memo(
  ({
    isLoading = false,
    showOverlay = false,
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
    assuranceDetails,
    onAssuranceDetailsClick,
  }) => {
    // Memoize event handlers to prevent recreation on every render (INP optimization)
    // All hooks must be called before any early returns

    /* istanbul ignore next */
    const handleAssuranceClick = useCallback(() => {
      if (assuranceDetails) {
        onAssuranceDetailsClick?.(assuranceDetails);
      } else if (assurance) {
        onAssuranceClick?.(assurance);
      }
    }, [
      assuranceDetails,
      onAssuranceDetailsClick,
      assurance,
      onAssuranceClick,
    ]);

    // Memoize card click handler
    const handleCardClick = useCallback(
      (e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        onCardClick?.(e);
      },
      [onCardClick],
    );

    // Memoize wishlist click handler
    const handleWishlistClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        e.preventDefault();
        onWishlistClick?.();
      },
      [onWishlistClick],
    );

    // Memoize EMI click handler
    const handleEmiClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        e.preventDefault();
        onEmiClick?.();
      },
      [onEmiClick],
    );

    // Memoize discount data click handler
    const handleDiscountDataClick = useCallback(
      (e: React.MouseEvent<HTMLSpanElement>, item: DiscountTextItem) => {
        if (onDiscountDataClick) {
          e.stopPropagation();
          e.preventDefault();
          onDiscountDataClick(e, item);
        }
      },
      [onDiscountDataClick],
    );

    // Memoize business tag image click handler
    const handleBusinessTagImageClick = useCallback(
      (e: React.MouseEvent<HTMLElement>) => {
        e.stopPropagation();
        e.preventDefault();
        /* istanbul ignore next */
        if (businessTag) {
          onBusinessTagClick?.(businessTag);
        }
      },
      [onBusinessTagClick, businessTag],
    );

    // Memoize assurance details item click handler
    const handleAssuranceDetailsItemClick = useCallback(
      (e: React.MouseEvent<HTMLSpanElement>) => {
        e.stopPropagation();
        e.preventDefault();
        handleAssuranceClick();
      },
      [handleAssuranceClick],
    );

    // Memoize assurance click handler
    const handleAssuranceStripClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        e.preventDefault();
        handleAssuranceClick();
      },
      [handleAssuranceClick],
    );

    const handleOverlayClick = useCallback((e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
    }, []);

    // Memoize inline style calculations (INP optimization)
    const uspBackgroundStyle = useMemo(() => {
      if (!usp) return undefined;
      return {
        background: usp?.bgColor
          ? `linear-gradient(to right, ${usp.bgColor.join(", ")})`
          : `linear-gradient(to right, #ffffff, ${usp?.color || "#000"}1A)`,
      };
    }, [usp]);

    const uspIconColor = usp?.icon?.color || usp?.color;

    const assuranceBackgroundStyle = useMemo(() => {
      if (!assurance?.bgColor) return undefined;
      return {
        background: `linear-gradient(to right, ${assurance.bgColor.join(", ")})`,
      };
    }, [assurance?.bgColor]);

    // Determine container element type
    const Container: React.ElementType = deepLinkUrl ? "a" : "div";

    // Memoize card height class
    const cardHeightClass = assuranceDetails ? "h-[20.25rem]" : "h-[18.625rem]";

    // If loading, render skeleton (after all hooks)
    /* istanbul ignore next */
    if (isLoading) {
      return <CarCardV2Skeleton />;
    }

    return (
      <Container
        className={`block bg-white border-[0.5px] relative border-slate-200 rounded-2xl cursor-pointer overflow-hidden shadow-[0_0_0.75rem_0_rgba(0,0,0,0.06)] clickBlur ${cardHeightClass}`}
        onClick={handleCardClick}
        href={deepLinkUrl}
        role="article"
        aria-label={`${title} car listing`}
      >
        {/* Image section - 162px = 10.125rem */}
        <div className="relative w-full h-[8.625rem] bg-white-500 pointer-events-none">
          {platformImage && (
            <ImageContainer
              ImageLoader={ImageLoader}
              src={platformImage?.url || ""}
              alt={platformImage?.alt || ""}
              className="absolute inset-0 w-full h-full object-cover"
              containerClassName="relative w-full h-full"
            />
          )}

          <ImageContainer
            ImageLoader={ImageLoader}
            src={listingImage?.url || ""}
            alt={listingImage?.alt || title}
            carImageProps={carImageProps}
            className="absolute top-0 left-0 w-full h-full object-contain z-10"
            containerClassName="absolute top-0 left-0 w-full h-full object-contain z-10"
            loading="lazy"
          />

          {/* Corner badge */}
          {carTag && (
            <div className="absolute left-0 top-0 z-30">
              <CornerBadge
                variant={(carTag?.variant as CornerBadgeVariant) || "primary"}
                title={carTag?.displayText || ""}
                leftIcon={carTag?.icon || ""}
              />
            </div>
          )}

          {/* Wishlist */}
          {showWishlistIcon && (
            <div
              onClick={handleWishlistClick}
              className="absolute right-0 top-0 z-20 cursor-pointer p-80 flex items-center justify-center clickBlur pointer-events-auto"
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
            >
              <img
                src={isWishlisted ? wishlistActiveIcon : wishlistIcon}
                alt=""
                className="w-240 h-240"
              />
            </div>
          )}
        </div>

        {/* Badges section - 22px = 1.375rem */}
        <div className="relative w-full h-[1.375rem] bg-white">
          <img
            src={curveImage}
            alt="subtract"
            className="absolute top-0 left-0 w-full h-160 object-fill -translate-y-full z-11"
          />

          {/* Category badge (Elite) - Left side */}
          {carCategory && (
            <img
              src={carCategory?.url || ""}
              alt={carCategory.alt || ""}
              loading="lazy"
              className="absolute bottom-0 left-120 z-20 h-160 object-contain"
            />
          )}

          {/* Business badge (Cars24 Owned) - Center */}
          {businessTag && (
            <ImageContainer
              ImageLoader={ImageLoader}
              onClick={handleBusinessTagImageClick}
              src={businessTag?.media?.url || ""}
              alt={businessTag?.media?.alt || ""}
              className="absolute top-0 z-20 h-[1.325rem] object-contain cursor-pointer clickBlur"
              containerClassName="absolute top-0 z-20 w-full h-[1.325rem] object-contain -translate-y-1/2 cursor-pointer clickBlur"
              role="button"
              aria-label={businessTag?.media?.alt || ""}
            />
          )}

          {/* USP badge - Right side */}
          {usp && (
            <div
              className="absolute bottom-0 right-120 z-20 flex items-center gap-20 px-40 py-20 rounded-160"
              style={uspBackgroundStyle}
            >
              <i
                className={`${usp?.icon?.name || ""} text-xs`}
                style={{ color: uspIconColor }}
              />
              <span
                className="font-semibold text-3xs whitespace-nowrap"
                style={{ color: usp?.color }}
              >
                {usp?.text || ""}
              </span>
            </div>
          )}

          <div className="w-full bg-white-500 h-100"></div>
        </div>

        {/* Content section - Name, specs, and price */}
        <div className="flex flex-col gap-20 w-full px-120 py-40">
          {/* Row 1 - Title Row */}
          <div className="flex justify-between items-start gap-40 w-full">
            {/* Title */}
            <h3 className="font-bold text-stone-900 text-fs-130 line-clamp-1 flex-1 min-w-0">
              {title}
            </h3>
            {/* Price */}
            <span className="font-bold text-stone-900 text-fs-130 whitespace-nowrap flex-shrink-0">
              {listingPrice?.display}
            </span>
          </div>

          {/* Row 2 - Subtitle and Discount */}
          {(subtitle ||
            (discountData?.items && discountData.items.length > 0)) && (
            <div className="flex justify-between items-start gap-40 w-full">
              {/* Subtitle */}
              {subtitle && (
                <p className="font-medium text-slate-500 text-fs-110 line-clamp-1 flex-1 min-w-0">
                  {subtitle}
                </p>
              )}
              {/* Discount */}
              {discountData?.items && discountData.items.length > 0 && (
                <div
                  className={cn(
                    "flex gap-20 items-baseline text-3xs flex-shrink-0",
                    !subtitle && "ml-auto",
                  )}
                >
                  {discountData?.items?.map((item, index) => (
                    <span
                      key={index}
                      className={`${textItemClass({
                        bold: item?.bold,
                        strikeThrough: item?.strikeThrough,
                        underline: item?.underline,
                      })} ${onDiscountDataClick ? "cursor-pointer clickBlur" : ""}`}
                      style={{ color: item?.color }}
                      onClick={(e) => handleDiscountDataClick(e, item)}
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
          )}

          {/* Row 3 - Specifications (left) and EMI Details (right) */}
          <div className="flex justify-between items-center gap-40 w-full mt-40">
            {/* Left: Specifications */}
            <div className="flex items-center gap-40 flex-1 min-w-0">
              {carInfoBadges &&
                carInfoBadges.length > 0 &&
                carInfoBadges
                  .slice(0, 4)
                  .map((badge, index) => (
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

            {/* Right: EMI Details */}
            {emiDetails?.displayText && (
              <div
                onClick={handleEmiClick}
                className="inline-flex items-center cursor-pointer flex-shrink-0 clickBlur"
                aria-label="EMI details"
              >
                <span className="font-semibold text-slate-500 text-fs-110 whitespace-nowrap clickBlur">
                  {emiDetails.displayText}
                </span>
                <i className="chevron-right-outline text-slate-500 text-xs" />
              </div>
            )}
          </div>
        </div>

        {assuranceDetails ? (
          <div className="flex flex-col gap-80 mt-40">
            <div className="flex items-center justify-between gap-40 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] px-120 clickBlur">
              <div className="flex items-center justify-between gap-20 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {assuranceDetails?.items?.map((item, index) => (
                  <span
                    key={index}
                    className={cn(
                      textItemClass({
                        bold: item?.bold,
                        italic: item?.italic,
                        strikeThrough: item?.strikeThrough,
                      }),
                      "text-3xs",
                      "clickBlur",
                    )}
                    onClick={handleAssuranceDetailsItemClick}
                    style={{ color: item?.color }}
                  >
                    {item?.text}
                  </span>
                ))}
                {assuranceDetails?.separatorIcon?.name && (
                  <i
                    className={cn(
                      assuranceDetails?.separatorIcon?.name,
                      "text-4xs",
                    )}
                    style={{
                      color: assuranceDetails?.separatorIcon?.color,
                    }}
                  />
                )}
                {assuranceDetails?.dashedLine && (
                  <div className="flex-1 w-[6rem] border-t border-dashed border-slate-200 [mask-image:linear-gradient(to_right,black_0%,black_70%,rgba(255,255,255,0)_100%)] [-webkit-mask-image:linear-gradient(to_right,black_0%,black_70%,rgba(255,255,255,0)_100%)]" />
                )}
              </div>

              <div className="flex items-center gap-20 flex-shrink-0">
                {assuranceDetails?.subItems?.map((item, index) => (
                  <span
                    key={index}
                    className={cn(textItemClass(), "text-3xs")}
                    style={{ color: item?.color }}
                  >
                    {item?.text}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="pointer-events-none absolute top-0 left-0 w-[12px] h-full z-10"
                style={{
                  background:
                    "linear-gradient(90deg, #FFF 0%, rgba(255, 255, 255, 0) 100%)",
                }}
              />
              <div
                className="pointer-events-none absolute top-0 right-0 w-[12px] h-full z-10"
                style={{
                  background:
                    "linear-gradient(270deg, #FFF 0%, rgba(255, 255, 255, 0) 100%)",
                }}
              />
              <div className="flex gap-40 items-center px-120 pb-120 overflow-x-auto overflow-y-clip [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {assuranceDetails?.pills
                  ?.filter((pill) => Boolean(pill?.content?.text))
                  .map((pill, index) => (
                    <CarCardChip
                      key={index}
                      bgColor={pill?.bgColor}
                      borderColor={pill?.borderColor}
                      icon={pill?.icon?.url}
                      content={{
                        text: pill?.content!.text,
                        color: pill?.content?.color,
                      }}
                      showBorder={pill?.showBorder}
                      onClick={handleAssuranceClick}
                    />
                  ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            className="flex gap-80 h-[1.75rem] items-center overflow-clip px-80 py-20 relative w-full justify-between"
            style={assuranceBackgroundStyle || { background: "transparent" }}
          >
            {assurance && (
              <div
                className="flex min-w-fit gap-20 h-200 items-center justify-center px-40 py-0 rounded-40 cursor-pointer clickBlur"
                onClick={handleAssuranceStripClick}
              >
                <div className="flex flex-1 shrink-0 gap-40 items-center">
                  {assurance?.image && (
                    <ImageContainer
                      ImageLoader={ImageLoader}
                      src={assurance?.image?.url || ""}
                      alt={assurance?.image?.alt || ""}
                      className="w-120 h-120"
                      containerClassName="relative w-120 h-120"
                    />
                  )}
                  {assurance?.items && (
                    <div className="flex gap-20 items-baseline text-fs-110">
                      {assurance?.items?.map((item, index) => (
                        <span
                          key={index}
                          className={textItemClass({
                            bold: item?.bold,
                            italic: item?.italic,
                            strikeThrough: item?.strikeThrough,
                          })}
                          style={{ color: item?.color }}
                        >
                          {item?.text}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <i className="chevron-right-outline text-black text-xs" />
              </div>
            )}

            {assurance?.subItems && assurance?.subItems?.length > 0 && (
              <div className="flex gap-60 items-center overflow-x-auto overflow-y-clip max-w-1/2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {assurance?.subItems?.map((item, index) => (
                  <div key={index} className="flex gap-20 items-center">
                    <i
                      className={`${item?.icon?.name || ""} text-slate-400 text-xs`}
                      style={{ color: item?.icon?.color || undefined }}
                    />
                    <span
                      className="font-normal text-slate-400 text-3xs whitespace-nowrap"
                      style={{
                        color: item?.color || item?.icon?.color || undefined,
                      }}
                    >
                      {item?.text || ""}
                    </span>
                  </div>
                ))}
                {assurance?.subItems?.length > 1 && (
                  <div className="min-w-120"></div>
                )}
              </div>
            )}
            {assurance?.subItems && assurance?.subItems?.length > 1 && (
              <div className="absolute bg-gradient-to-r from-white/0 h-[1.625rem] right-0 to-white to-[61.485%] top-0 w-[1.75rem]" />
            )}
          </div>
        )}

        {/* CTA Buttons section - 36px = 2.25rem */}
        <CTAButtons cta={cta} onCtaClick={onCtaClick} />

        {faded && (
          <div
            className={`absolute bottom-0 left-0 right-0 bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed ${cardHeightClass}`}
          />
        )}

        {showOverlay && (
          <div className="absolute inset-0 z-40 pointer-events-none cursor-not-allowed">
            <CarCardV2Skeleton
              className="h-full shadow-none"
              onClick={handleOverlayClick}
            />
          </div>
        )}
      </Container>
    );
  },
);

CarCardV2.displayName = "CarCardV2";

export default CarCardV2;

export type {
  CarCardV2Props,
  Assurance,
  AssuranceTextItem,
  AssuranceSubItem,
  BusinessTag,
  CarInfoBadge,
  CarTag,
  CTAButton,
  CTARedirection,
  DiscountData,
  DiscountTextItem,
  EmiDetails,
  IconData,
  ImageData,
  ListingImage,
  ListingPrice,
  USP,
} from "./types";
