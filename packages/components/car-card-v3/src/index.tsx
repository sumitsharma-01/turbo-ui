/// <reference types="./images.d.ts" />
import React from "react";
import { cva } from "class-variance-authority";
import CornerBadge from "@cspl/corner-badge";
import type { CornerBadgeVariant } from "@cspl/corner-badge";
import Badge from "@cspl/badge";
import type { BadgeVariant } from "@cspl/badge";
import type { CarCardV3Props, CTAButton } from "./types";
import CarCardV3Skeleton from "./skeleton";
import CarCardV3List from "./list-layout";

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
  },
  defaultVariants: {
    bold: false,
    italic: false,
    strikeThrough: false,
  },
});

const ctaButtonVariants = cva(
  "inline-flex items-center gap-1 font-semibold transition-colors bg-transparent select-none whitespace-nowrap text-ellipsis overflow-hidden focus:outline-none clickBlur",
  {
    variants: {
      tone: {
        brand: "text-brand-blue-300 active:text-brand-blue-500",
      },
      size: {
        sm: "text-fs-130 leading-4",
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
}> = ({ cta, onCtaClick }) => {
  if (!cta || cta.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center h-8 border-t-[0.5px] border-slate-200">
      {cta.map((button, index) => (
        <React.Fragment key={index}>
          {index > 0 && <div className="w-[0.5px] h-full bg-slate-200" />}
          <div
            className="flex items-center justify-center flex-1 h-full"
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
                  className={`${button.icon.name} text-xs`}
                  style={{ color: button.icon.color || "currentColor" }}
                />
              )}
              {button.text}
            </span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

// Carousel Pagination Dots Component
const CarouselDots: React.FC<{
  total: number;
  current: number;
  onDotClick?: (index: number) => void;
}> = ({ total, current, onDotClick }) => {
  /* istanbul ignore next */
  if (total <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-20">
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onDotClick?.(index);
          }}
          className={`w-40 h-40 rounded-full transition-colors ${
            index === current
              ? "bg-slate-600"
              : "bg-slate-300 hover:bg-slate-400"
          }`}
          aria-label={`Go to image ${index + 1}`}
        />
      ))}
    </div>
  );
};

// Card dimension configurations (px → rem by dividing by 4)
// Mobile (default): small (164/102), medium (245/106), large (336/142)
// Desktop (md: breakpoint): small → 404/142, large → 302/142
const cardDimensionConfig = {
  small: {
    // Mobile: 164px width, 102px image | Desktop: 404px width, 142px image
    width: "w-41 md:w-101",
    imageHeight: "h-25.5 md:h-35.5",
    curveHeight: "h-2.75 md:h-4",
    badgeHeight: "h-3 md:h-5.5",
    contentPadding: "pl-2 pr-3 pt-1 pb-2 md:px-3 md:py-1.5",
    showBadges: false,
    showBadgesDesktop: true,
    showAssurance: false,
    showAssuranceDesktop: true,
    showCta: false,
    showCtaDesktop: true,
    showUsp: false,
    showUspDesktop: true,
    wishlistPadding: "p-2 md:p-3",
    wishlistSize: "w-5 h-5 md:w-6 md:h-6",
    categoryHeight: "h-3.25 md:h-4",
    categoryLeft: "left-2 md:left-3",
    businessTagHeight: "h-3.5 md:h-4.25",
    gapContent: "gap-0.5 md:gap-1",
  },
  medium: {
    // Mobile: 245px width, 106px image | Desktop: same as mobile (no desktop variant)
    width: "w-61.25",
    imageHeight: "h-26.5",
    curveHeight: "h-2.75",
    badgeHeight: "h-3",
    contentPadding: "px-2 py-1",
    showBadges: true,
    showBadgesDesktop: true,
    showAssurance: true,
    showAssuranceDesktop: true,
    showCta: false,
    showCtaDesktop: false,
    showUsp: false,
    showUspDesktop: false,
    wishlistPadding: "p-2",
    wishlistSize: "w-5 h-5",
    categoryHeight: "h-3.25",
    categoryLeft: "left-2",
    businessTagHeight: "h-3.5",
    gapContent: "gap-0.5",
  },
  large: {
    // Mobile: 336px width, 142px image | Desktop: 302px width, 142px image
    width: "w-84 md:w-75.5",
    imageHeight: "h-35.5",
    curveHeight: "h-4",
    badgeHeight: "h-5.5",
    contentPadding: "px-3 py-1.5",
    showBadges: true,
    showBadgesDesktop: true,
    showAssurance: true,
    showAssuranceDesktop: true,
    showCta: true,
    showCtaDesktop: true,
    showUsp: true,
    showUspDesktop: true,
    wishlistPadding: "p-3",
    wishlistSize: "w-6 h-6",
    categoryHeight: "h-4",
    categoryLeft: "left-3",
    businessTagHeight: "h-4.25",
    gapContent: "gap-1",
  },
};

const CarCardV3: React.FC<CarCardV3Props> = ({
  isLoading = false,
  layout = "card",
  cardSize = "small",
  title,
  subtitle,
  listingPrice,
  listingImage,
  carouselImages,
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
  // Get card configuration based on size
  const config = cardDimensionConfig[cardSize];
  console.log("=>cardSize", cardSize);

  // Helper flags for rendering logic
  const isSmallCard = cardSize === "small";
  const isCompactCard = cardSize === "small" || cardSize === "medium";
  // Carousel state
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const allImages =
    carouselImages && carouselImages.length > 0
      ? carouselImages
      : [listingImage];
  // If loading, render skeleton
  /* istanbul ignore next */
  if (isLoading) {
    return <CarCardV3Skeleton />;
  }

  // If list layout, render the list variant
  /* istanbul ignore next */
  if (layout === "list") {
    return (
      <CarCardV3List
        title={title}
        subtitle={subtitle}
        listingPrice={listingPrice}
        listingImage={listingImage}
        carouselImages={carouselImages}
        carInfoBadges={carInfoBadges}
        carTag={carTag}
        businessTag={businessTag}
        carCategory={carCategory}
        usp={usp}
        discountData={discountData}
        emiDetails={emiDetails}
        location={location}
        assurance={assurance}
        platformImage={platformImage}
        cta={cta}
        isWishlisted={isWishlisted}
        showWishlistIcon={showWishlistIcon}
        faded={faded}
        deepLinkUrl={deepLinkUrl}
        isEmiPrimary={isEmiPrimary}
        onWishlistClick={onWishlistClick}
        onCardClick={onCardClick}
        onEmiClick={onEmiClick}
        onAssuranceClick={onAssuranceClick}
        onBusinessTagClick={onBusinessTagClick}
        onCtaClick={onCtaClick}
        onDiscountDataClick={onDiscountDataClick}
        ImageLoader={ImageLoader}
        carImageProps={carImageProps}
      />
    );
  }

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
      className={`block bg-white border-[0.5px] relative border-slate-200 rounded-2xl cursor-pointer overflow-hidden shadow-[0_0_0.75rem_0_rgba(0,0,0,0.06)] clickBlur ${config?.width} h-auto`}
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        onCardClick?.(e);
      }}
      href={deepLinkUrl}
      role="article"
      aria-label={`${title} car listing`}
    >
      {/* Image section - height based on cardSize config */}
      <div className={`relative w-full bg-white-500 ${config?.imageHeight}`}>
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
          src={allImages[currentImageIndex]?.url || listingImage?.url || ""}
          alt={allImages[currentImageIndex]?.alt || listingImage?.alt || title}
          carImageProps={carImageProps}
          className="absolute top-0 left-0 w-full h-full object-contain z-10"
          containerClassName="absolute top-0 left-0 w-full h-full object-contain z-10"
          loading="lazy"
        />

        {/* Carousel Pagination Dots */}
        {allImages.length > 1 && (
          <div className="absolute bottom-3.5 left-0 right-0 z-30">
            <CarouselDots
              total={allImages.length}
              current={currentImageIndex}
              onDotClick={(index) => setCurrentImageIndex(index)}
            />
          </div>
        )}

        {/* Corner badge - uses small size for mobile */}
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

        {/* Wishlist - size based on cardSize config */}
        {showWishlistIcon && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onWishlistClick?.();
            }}
            className={`absolute right-0 top-0 z-20 cursor-pointer flex items-center justify-center clickBlur ${config?.wishlistPadding}`}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
          >
            <img
              src={isWishlisted ? wishlistActiveIcon : wishlistIcon}
              alt=""
              className={config?.wishlistSize}
            />
          </div>
        )}
      </div>

      {/* Badges section - height based on cardSize config */}
      <div className={`relative w-full bg-white ${config?.badgeHeight}`}>
        <img
          src={curveImage}
          alt="subtract"
          className={`absolute top-0 left-0 w-full object-fill -translate-y-full z-11 ${config?.curveHeight}`}
        />

        {/* Category badge (Elite) - Left side */}
        {carCategory && (
          <img
            src={carCategory?.url || ""}
            alt={carCategory.alt || ""}
            loading="lazy"
            className={`absolute bottom-0 z-20 object-contain ${config?.categoryLeft} ${config?.categoryHeight}`}
          />
        )}

        {/* Business badge (Cars24 Owned) - Center */}
        {businessTag && (
          <div className="absolute top-0 left-0 right-0 z-20 flex justify-center -translate-y-1/2">
            <ImageContainer
              ImageLoader={ImageLoader}
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleBusinessTagClick();
              }}
              src={businessTag?.media?.url || ""}
              alt={businessTag?.media?.alt || ""}
              className={`object-contain cursor-pointer clickBlur ${config?.businessTagHeight}`}
              containerClassName={`object-contain cursor-pointer clickBlur ${config?.businessTagHeight}`}
              role="button"
              aria-label={businessTag?.media?.alt || ""}
            />
          </div>
        )}

        {/* USP badge - Right side (only for sizes that show USP) */}
        {config?.showUsp && usp && (
          <div
            className="absolute bottom-0 right-3 z-20 flex items-center gap-0.5 px-1 py-0.5 rounded-4"
            style={{
              background: usp?.bgColor
                ? `linear-gradient(90deg, ${usp.bgColor.join(", ")})`
                : "linear-gradient(90deg, #FFF 0%, #F0FDF4 100%)",
            }}
          >
            {usp?.icon?.name && (
              <i
                className={`${usp.icon.name} text-3xs`}
                style={{ color: usp?.icon?.color || usp?.color }}
              />
            )}
            <span
              className="font-medium text-3xs leading-3.5 whitespace-nowrap"
              style={{ color: usp?.color }}
            >
              {usp?.text || ""}
            </span>
          </div>
        )}

        <div
          className={`w-full bg-white-500 ${isCompactCard ? "h-2" : "h-2.5"}`}
        ></div>
      </div>

      {/* Content section - padding based on cardSize config */}
      <div
        className={`flex flex-col w-full ${config?.contentPadding} ${config?.gapContent}`}
      >
        {/* Mobile-small layout: Title only on first line */}
        {/* Mobile-medium/compact layout: Title only on first line */}
        {/* Large layouts: Title + Price/EMI side by side */}
        {isSmallCard ? (
          /* Mobile-small: Title with 11px SemiBold, line-height 17px */
          <h3 className="font-semibold text-stone-900 text-3xs leading-4 line-clamp-1">
            {title}
          </h3>
        ) : isCompactCard ? (
          <h3 className="font-bold text-stone-900 text-fs-130 leading-4 line-clamp-1">
            {title}
          </h3>
        ) : (
          <div className="flex justify-between items-start gap-1 w-full">
            <h3 className="font-bold text-stone-900 text-fs-130 leading-1 line-clamp-1 flex-1 min-w-0">
              {title}
            </h3>
            {isEmiPrimary && emiDetails?.displayText ? (
              /* EMI as primary - bold, top position */
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onEmiClick?.();
                }}
                className="inline-flex items-center cursor-pointer shrink-0 clickBlur"
                aria-label="EMI details"
              >
                <span className="font-bold text-stone-900 text-fs-130 leading-1 whitespace-nowrap">
                  {emiDetails.displayText}
                </span>
                <i className="chevron-right-outline text-stone-900 text-2xs" />
              </div>
            ) : (
              /* Price as primary (default) */
              <span className="font-bold text-stone-900 text-fs-130 leading-1 whitespace-nowrap shrink-0">
                {listingPrice?.display}
              </span>
            )}
          </div>
        )}

        {/* Mobile-small: "Starting at" + Price on same line (9px Medium + 11px SemiBold) */}
        {/* Mobile-medium/compact: Subtitle only */}
        {/* Large layouts: Subtitle + Discount/Price side by side */}
        {isSmallCard ? (
          /* Mobile-small: "Starting at" label + Price */
          <div className="flex gap-1 items-center w-full whitespace-nowrap">
            <span className="font-medium text-slate-500 text-3xs leading-3.5">
              Starting at
            </span>
            <span className="font-semibold text-stone-900 text-fs-110 leading-4.25">
              {listingPrice?.display}
            </span>
          </div>
        ) : isCompactCard ? (
          subtitle && (
            <p className="font-medium text-slate-500 text-fs-110 leading-4.25 line-clamp-1">
              {subtitle}
            </p>
          )
        ) : (
          (subtitle ||
            (discountData?.items && discountData.items.length > 0) ||
            isEmiPrimary) && (
            <div className="flex justify-between items-start gap-1 w-full">
              {subtitle && (
                <p className="font-medium text-slate-500 text-fs-110 leading-4.25 line-clamp-1 flex-1 min-w-0">
                  {subtitle}
                </p>
              )}
              {!subtitle && <div className="flex-1" />}
              {isEmiPrimary ? (
                /* When EMI is primary, show Price + Discount on this row */
                <div className="flex items-baseline gap-1 shrink-0">
                  <span className="font-semibold text-slate-500 text-fs-110 leading-4.25 whitespace-nowrap">
                    {listingPrice?.display}
                  </span>
                  {discountData?.items &&
                    discountData.items.length > 0 &&
                    discountData.items.map((item, index) => (
                      <span
                        key={index}
                        className={`text-3xs leading-3.5 ${textItemClass({
                          bold: item?.bold,
                          strikeThrough: item?.strikeThrough,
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
              ) : (
                /* When Price is primary, show only Discount on this row */
                discountData?.items &&
                discountData.items.length > 0 && (
                  <div className="flex gap-0.5 items-baseline text-3xs leading-3.5 shrink-0">
                    {discountData?.items?.map((item, index) => (
                      <span
                        key={index}
                        className={`${textItemClass({
                          bold: item?.bold,
                          strikeThrough: item?.strikeThrough,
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
                )
              )}
            </div>
          )
        )}

        {/* Badges row - only for sizes that show badges */}
        {/* Mobile-small: No badges */}
        {/* Mobile-medium: Badges only */}
        {/* Large layouts: Badges + EMI side by side */}
        {config?.showBadges &&
          (isCompactCard ? (
            carInfoBadges &&
            carInfoBadges.length > 0 && (
              <div className="flex items-center gap-1 flex-wrap">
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
            )
          ) : (
            <div className="flex justify-between items-center gap-1 w-full">
              <div className="flex items-center gap-1 flex-1 min-w-0">
                {carInfoBadges && carInfoBadges.length > 0 && (
                  <>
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
                  </>
                )}
              </div>
              {/* When isEmiPrimary, price is shown on subtitle row, so nothing here */}
              {/* When price is primary, EMI is shown here as secondary */}
              {!isEmiPrimary && emiDetails?.displayText && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onEmiClick?.();
                  }}
                  className="inline-flex items-center cursor-pointer shrink-0 clickBlur"
                  aria-label="EMI details"
                >
                  <span className="font-medium text-slate-500 text-fs-110 leading-4.25 whitespace-nowrap">
                    {emiDetails.displayText}
                  </span>
                  <i className="chevron-right-outline text-slate-500 text-2xs" />
                </div>
              )}
            </div>
          ))}

        {/* Mobile-medium layout only: Price + EMI on same line, strikeout below */}
        {cardSize === "medium" && (
          <div className="flex flex-col gap-0.5">
            {/* Row 1: Price + EMI on same line */}
            <div className="flex items-center gap-1">
              <span className="font-bold text-stone-900 text-fs-130 leading-4 whitespace-nowrap">
                {listingPrice?.display}
              </span>
              <div className="bg-slate-300 h-2 w-[0.5px]" />
              {emiDetails?.displayText && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onEmiClick?.();
                  }}
                  className="inline-flex items-center cursor-pointer clickBlur"
                  aria-label="EMI details"
                >
                  <span className="font-semibold text-slate-500 text-3xs leading-3.5 whitespace-nowrap">
                    {emiDetails.displayText}
                  </span>
                  <i className="chevron-right-outline text-slate-500 text-2xs" />
                </div>
              )}
            </div>
            {/* Row 2: Strikeout price below */}
            {discountData?.items && discountData.items.length > 0 && (
              <div className="flex items-baseline gap-1">
                {discountData.items.map((item, index) => (
                  <span
                    key={index}
                    className={`text-3xs leading-3.5 ${textItemClass({
                      bold: item?.bold,
                      strikeThrough: item?.strikeThrough,
                    })} ${onDiscountDataClick ? "cursor-pointer clickBlur" : ""}`}
                    /* istanbul ignore next */
                    style={{ color: item?.color }}
                    onClick={(e) => {
                      /* istanbul ignore next */
                      if (onDiscountDataClick) {
                        e.stopPropagation();
                        e.preventDefault();
                        onDiscountDataClick(e, item);
                      }
                    }}
                    aria-label={
                      /* istanbul ignore next */
                      onDiscountDataClick ? `${item?.text} details` : undefined
                    }
                  >
                    {item?.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Assurance strip section - only for sizes that show assurance */}
      {/* Mobile-small: No assurance section */}
      {/* Mobile-medium/compact: assurance text with rounded-sm, distance with no bg */}
      {/* Large layouts: full assurance strip with gradient bg */}
      {config?.showAssurance &&
        assurance?.items &&
        assurance.items.length &&
        (isCompactCard ? (
          /* Compact layout - gradient background same as large layout */
          <div className="flex h-6 items-center px-2 py-0.5 w-full justify-between mb-1.5">
            {/* Assurance - with gradient background */}
            {assurance?.items && assurance.items.length > 0 && (
              <div
                className={`flex items-center gap-0.5 px-1 py-0.5 rounded-sm ${assurance?.isClickable !== false ? "cursor-pointer clickBlur" : ""}`}
                style={{
                  background: assurance?.bgColor
                    ? `linear-gradient(to right, ${assurance.bgColor.join(", ")})`
                    : "transparent",
                }}
                onClick={(e) => {
                  if (assurance?.isClickable === false) return;
                  e.stopPropagation();
                  e.preventDefault();
                  handleAssuranceClick();
                }}
              >
                {assurance.items.map((item, index) => (
                  <span
                    key={index}
                    className={`text-fs-110 leading-4.25 ${textItemClass({
                      bold: item?.bold,
                      italic: item?.italic,
                      strikeThrough: item?.strikeThrough,
                    })}`}
                    style={{ color: item?.color }}
                  >
                    {item?.text}
                  </span>
                ))}
                {assurance?.isClickable !== false && (
                  <i className="chevron-right-outline text-slate-500 text-2xs" />
                )}
              </div>
            )}
            {/* Distance - no background */}
            {location?.distance && (
              <div className="flex gap-0.5 items-center shrink-0">
                <i
                  className={`${location?.icon?.name || "map-pin-line"} text-slate-400 text-3xs`}
                  style={{ color: location?.icon?.color || undefined }}
                />
                <span className="font-normal text-slate-400 text-3xs leading-3.5 whitespace-nowrap">
                  {location.distance}
                </span>
              </div>
            )}
          </div>
        ) : (
          /* Large layout - full assurance strip with gradient bg - 28px (7) height */
          <div
            className="flex gap-2 h-7 items-center overflow-clip px-2 py-0.5 relative w-full justify-between"
            style={{
              background: assurance?.bgColor
                ? `linear-gradient(to right, ${assurance.bgColor.join(", ")})`
                : "transparent",
            }}
          >
            {assurance && (
              <div
                className={`flex min-w-fit gap-0.5 h-5 items-center justify-center px-1 py-0 rounded-1 ${assurance?.isClickable !== false ? "cursor-pointer clickBlur" : ""}`}
                onClick={(e) => {
                  if (assurance?.isClickable === false) return;
                  e.stopPropagation();
                  e.preventDefault();
                  handleAssuranceClick();
                }}
              >
                <div className="flex flex-1 shrink-0 gap-1 items-center">
                  {assurance?.image && (
                    <ImageContainer
                      ImageLoader={ImageLoader}
                      src={assurance?.image?.url || ""}
                      alt={assurance?.image?.alt || ""}
                      className="w-3 h-3"
                      containerClassName="relative w-3 h-3"
                    />
                  )}
                  {assurance?.items && (
                    <div className="flex gap-0.5 items-baseline text-fs-110 leading-4.25">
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
                {assurance?.isClickable !== false && (
                  <i className="chevron-right-outline text-black text-2xs" />
                )}
              </div>
            )}

            {/* Location info or Assurance sub-items */}
            {location ? (
              <div className="flex gap-0.5 items-center shrink-0">
                <i
                  className={`${location?.icon?.name || "map-pin-line"} text-slate-400 text-3xs`}
                  style={{ color: location?.icon?.color || undefined }}
                />
                {location?.displayText ? (
                  <span className="font-normal text-slate-400 text-3xs leading-3.5 whitespace-nowrap">
                    {location.displayText}
                  </span>
                ) : (
                  <>
                    {location?.hubName && (
                      <span className="font-normal text-slate-400 text-3xs leading-3.5 whitespace-nowrap">
                        {location.hubName}
                      </span>
                    )}
                    {location?.hubName && location?.distance && (
                      <span className="text-slate-300 text-3xs">|</span>
                    )}
                    {location?.distance && (
                      <span className="font-normal text-slate-400 text-3xs leading-3.5 whitespace-nowrap">
                        {location.distance}
                      </span>
                    )}
                  </>
                )}
              </div>
            ) : (
              assurance?.subItems &&
              assurance?.subItems?.length > 0 && (
                <div className="flex gap-1.5 items-center overflow-x-auto overflow-y-clip max-w-1/2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  {assurance?.subItems?.map((item, index) => (
                    <div key={index} className="flex gap-0.5 items-center">
                      <i
                        className={`${item?.icon?.name || ""} text-slate-400 text-3xs`}
                        style={{ color: item?.icon?.color || undefined }}
                      />
                      <span
                        className="font-normal text-slate-400 text-3xs leading-3.5 whitespace-nowrap"
                        style={{
                          color: item?.color || item?.icon?.color || undefined,
                        }}
                      >
                        {item?.text || ""}
                      </span>
                    </div>
                  ))}
                  {assurance?.subItems?.length > 1 && (
                    <div className="min-w-3"></div>
                  )}
                </div>
              )
            )}
            {!location &&
              assurance?.subItems &&
              assurance?.subItems?.length > 1 && (
                <div className="absolute bg-gradient-to-r from-white/0 h-[1.625rem] right-0 to-white to-[61.485%] top-0 w-[1.75rem]" />
              )}
          </div>
        ))}

      {/* CTA Buttons section - only for sizes that show CTA */}
      {config?.showCta && <CTAButtons cta={cta} onCtaClick={onCtaClick} />}

      {faded && (
        <div className="absolute bottom-0 left-0 right-0 h-[18.625rem] bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed" />
      )}
    </Container>
  );
};

export default CarCardV3;

export type {
  CarCardV3Props,
  CarCardV3Layout,
  CarCardV3Size,
  Assurance,
  AssuranceTextItem,
  AssuranceSubItem,
  BusinessTag,
  CarInfoBadge,
  CarouselImage,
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
  LocationData,
  USP,
} from "./types";
