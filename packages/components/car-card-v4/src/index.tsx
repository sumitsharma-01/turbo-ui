/// <reference types="./images.d.ts" />
import React from "react";
import CornerBadge from "@cspl/corner-badge";
import type { CornerBadgeVariant } from "@cspl/corner-badge";
import Badge from "@cspl/badge";
import type { BadgeVariant } from "@cspl/badge";
import type { CarCardV4Props } from "./types";
import {
  CarCardV4SmallSkeleton,
  CarCardV4MediumLargeSkeleton,
  CarCardV4ListSkeleton,
} from "./skeleton";
import CarCardV4List from "./list-layout";

/* istanbul ignore next */
import wishlistIcon from "./images/wishlist.svg";
/* istanbul ignore next */
import wishlistActiveIcon from "./images/wishlist-active.svg";

const DEFAULT_CAR_IMAGE =
  "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png";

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

// Card dimension configurations for v4 Desktop Tags variant
// All sizes use the same layout, just different dimensions
const cardDimensionConfig = {
  small: {
    width: "w-[10rem]",
    imageHeight: "h-22.5",
    contentPadding: "px-2 py-1.5 md:px-3 md:py-2",
    wishlistPadding: "p-2 md:p-3",
    wishlistSize: "w-5 h-5 md:w-6 md:h-6",
    gapContent: "gap-1 md:gap-1.5",
  },
  medium: {
    width: "w-61.25",
    imageHeight: "h-26.5",
    contentPadding: "px-3 py-2",
    wishlistPadding: "p-2",
    wishlistSize: "w-5 h-5",
    gapContent: "gap-1.5",
  },
  large: {
    width: "w-75.5",
    imageHeight: "h-42.5",
    contentPadding: "px-3 py-2",
    wishlistPadding: "p-3",
    wishlistSize: "w-6 h-6",
    gapContent: "gap-1.5",
  },
};

const CarCardV4: React.FC<CarCardV4Props> = ({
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
  isEMIPrimary = false,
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
  onCarInfoBadgeClick,
  onDiscountDataClick,
  ImageLoader,
  carImageProps,
  footerGradient,
}) => {
  const config = cardDimensionConfig[cardSize];
  const emiIconClass = emiDetails?.icon?.trim();

  // Carousel state
  const [currentImageIndex] = React.useState(0);
  const defaultImage = {
    url: listingImage?.url || DEFAULT_CAR_IMAGE,
    alt: listingImage?.alt || title,
  };
  const allImages =
    carouselImages && carouselImages.length > 0
      ? carouselImages
      : [defaultImage];

  // If loading, render skeleton
  /* istanbul ignore next */
  if (isLoading) {
    if (layout === "list") return <CarCardV4ListSkeleton />;
    if (cardSize === "small") return <CarCardV4SmallSkeleton />;
    return <CarCardV4MediumLargeSkeleton cardSize={cardSize} />;
  }

  // If list layout, render the list variant (already built — variant #1)
  /* istanbul ignore next */
  if (layout === "list") {
    return (
      <CarCardV4List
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
        isEMIPrimary={isEMIPrimary}
        onWishlistClick={onWishlistClick}
        onCardClick={onCardClick}
        onEmiClick={onEmiClick}
        onAssuranceClick={onAssuranceClick}
        onBusinessTagClick={onBusinessTagClick}
        onCtaClick={onCtaClick}
        onDiscountDataClick={onDiscountDataClick}
        ImageLoader={ImageLoader}
        carImageProps={carImageProps}
        footerGradient={footerGradient}
      />
    );
  }

  /* istanbul ignore next */
  const handleBusinessTagClick = () => {
    if (businessTag) {
      onBusinessTagClick?.(businessTag);
    }
  };

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  // ── Small Card (Slider / Grid-small) ──
  /* istanbul ignore next */
  if (cardSize === "small") {
    return (
      <Container
        className={`block bg-white border-[0.5px] relative border-slate-300 rounded-xl cursor-pointer overflow-hidden shadow-[0_1px_3px_0_rgba(0,0,0,0.10),0_1px_2px_-1px_rgba(0,0,0,0.10)] clickBlur ${config?.width} h-auto`}
        onClick={(e: React.MouseEvent<HTMLElement>) => {
          e.preventDefault();
          onCardClick?.(e);
        }}
        href={deepLinkUrl}
        role="article"
        aria-label={`${title} car listing`}
      >
        {/* ── Image Section ── */}
        <div
          className={`relative w-full bg-white overflow-hidden ${config?.imageHeight}`}
        >
          <ImageContainer
            ImageLoader={ImageLoader}
            src={allImages[currentImageIndex]?.url || listingImage?.url || ""}
            alt={
              allImages[currentImageIndex]?.alt || listingImage?.alt || title
            }
            carImageProps={carImageProps}
            className="absolute inset-0 w-full h-full object-cover"
            containerClassName="absolute inset-0 w-full h-full"
            loading="lazy"
          />

          {/* Corner badge */}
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

          {/* Wishlist icon */}
          {showWishlistIcon && (
            <div
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onWishlistClick?.();
              }}
              className="absolute right-0 top-0 z-20 cursor-pointer flex items-center justify-center clickBlur p-2"
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
            >
              <img
                src={isWishlisted ? wishlistActiveIcon : wishlistIcon}
                alt=""
                className="w-5 h-5"
              />
            </div>
          )}
        </div>

        {/* ── Body Section ── */}
        <div className="flex flex-col w-full px-2 pt-1 pb-2 gap-1.5">
          {/* Title + Pricing */}
          <div className="flex flex-col gap-1 w-full">
            <p className="font-semibold text-slate-900 text-fs-130 leading-4 line-clamp-1 overflow-hidden whitespace-nowrap text-ellipsis">
              {title}
            </p>

            {/* Pricing row: price · emi/m* (inline) */}
            <div className="flex items-center gap-1 min-h-4">
              {listingPrice?.price?.displayText && (
                <div className="flex items-center gap-0">
                  {listingPrice?.icon && (
                    <i
                      className={`${listingPrice.icon} text-fs-130`}
                      style={{ fontWeight: 700, marginRight: 3 }}
                    />
                  )}
                  <span
                    className="font-semibold text-slate-900 text-fs-130 leading-4 whitespace-nowrap"
                    style={{ marginLeft: listingPrice?.icon ? -2 : 0 }}
                  >
                    {listingPrice?.price?.displayText}
                  </span>
                </div>
              )}
              {emiDetails?.displayText && listingPrice?.price?.displayText && (
                <>
                  <span className="text-slate-400 text-fs-130 leading-4">
                    {"\u2022"}
                  </span>
                  <div
                    className={`flex items-center ${onEmiClick ? "cursor-pointer clickBlur" : ""}`}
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
                        className={`${emiIconClass} text-fs-130`}
                        style={{ fontWeight: 600, marginRight: 1 }}
                      />
                    )}
                    <span className="font-medium text-slate-500 text-fs-130 leading-4.5 whitespace-nowrap">
                      {emiDetails.displayText}
                    </span>
                    <span className="font-medium text-slate-500 text-3xs leading-3.5 whitespace-nowrap">
                      {emiDetails.frequency}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Business tag: logo + label pill */}
          {businessTag && (
            <div
              className="flex items-center gap-0.75"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleBusinessTagClick();
              }}
              role="button"
              aria-label={businessTag?.media?.alt || "Business tag"}
            >
              {businessTag?.media?.url && (
                <ImageContainer
                  ImageLoader={ImageLoader}
                  useRawImg
                  src={businessTag.media.url}
                  alt={businessTag.media.alt || ""}
                  className="object-contain"
                />
              )}
              {/* {businessTag?.label && (
                <span
                  className="font-bold text-[10px] leading-none px-1 py-1 rounded-full whitespace-nowrap border-[0.5px] border-[#4736fe]"
                  style={{
                    background:
                      businessTag.labelBgColor ||
                      "linear-gradient(180deg, #a39aff, #4736fe)",
                    color: businessTag.labelTextColor || "#ffffff",
                  }}
                >
                  {businessTag.label}
                </span>
              )} */}
            </div>
          )}
        </div>

        {faded && (
          <div className="absolute bottom-0 left-0 right-0 h-[18.625rem] bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed" />
        )}
      </Container>
    );
  }

  // ── Medium/Large Card (Desktop Tags) ──
  const hasFooter = location || businessTag;

  return (
    <Container
      className={`flex flex-col bg-white border-[0.5px] relative border-slate-200 rounded-2xl cursor-pointer overflow-hidden shadow-[0_0_0.75rem_0_rgba(0,0,0,0.06)] clickBlur ${config?.width} h-auto`}
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        onCardClick?.(e);
      }}
      href={deepLinkUrl}
      role="article"
      aria-label={`${title} car listing`}
    >
      {/* ── Image Section ── */}
      <div
        className={`relative w-full bg-white overflow-hidden ${config?.imageHeight}`}
      >
        <ImageContainer
          ImageLoader={ImageLoader}
          src={allImages[currentImageIndex]?.url ?? listingImage?.url ?? ""}
          alt={allImages[currentImageIndex]?.alt || listingImage?.alt || title}
          carImageProps={carImageProps}
          className="absolute inset-0 w-full h-full object-cover"
          containerClassName="absolute inset-0 w-full h-full"
          loading="lazy"
        />

        {/* Corner badge */}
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

        {/* Wishlist icon */}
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

      {/* ── Body Section ── */}
      <div
        className={`flex flex-col w-full ${config?.contentPadding} ${config?.gapContent}`}
      >
        {/* Title + Subtitle */}
        <div className="flex flex-col gap-0.5 w-full">
          <p className="font-semibold text-slate-900 text-base leading-5 line-clamp-1 overflow-hidden whitespace-nowrap text-ellipsis">
            {title}
          </p>
          {subtitle && (!Array.isArray(subtitle) || subtitle.length > 0) && (
            <p className="font-medium text-slate-500 text-sm leading-5.25 line-clamp-1 overflow-hidden whitespace-nowrap text-ellipsis">
              {Array.isArray(subtitle) ? subtitle.join(" \u2022 ") : subtitle}
            </p>
          )}
        </div>

        {/* Badges row */}
        {carInfoBadges && carInfoBadges.length > 0 && (
          <div className="flex items-center gap-1 flex-wrap">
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
        )}

        {/* USP badge */}
        {usp && (
          <div
            className="flex items-center gap-0.5 px-1 rounded-full"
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
              className="text-xs font-semibold whitespace-nowrap"
              style={{ color: usp.color || undefined }}
            >
              {usp.text}
            </span>
          </div>
        )}

        {/* Pricing */}
        <div className="flex flex-col gap-0.5 w-full min-h-13">
          {/* EMI row — shown FIRST when isEMIPrimary */}
          {isEMIPrimary && emiDetails?.displayText && (
            <div
              className={`flex items-center ${onEmiClick ? "cursor-pointer clickBlur" : ""}`}
              onClick={(e) => {
                if (onEmiClick) {
                  e.stopPropagation();
                  e.preventDefault();
                  onEmiClick();
                }
              }}
              aria-label="EMI details"
            >
              <div className="flex items-center">
                {emiIconClass && (
                  <i
                    className={`${emiIconClass} text-base`}
                    style={{ fontWeight: 700 }}
                  />
                )}
                <span className="font-bold text-slate-900 text-base leading-5 whitespace-nowrap">
                  {emiDetails.displayText}
                </span>
                {emiDetails?.frequency && (
                  <span className="font-normal text-slate-500 text-xs leading-4.5 whitespace-nowrap">
                    {emiDetails.frequency}
                  </span>
                )}
                {emiDetails?.subText && (
                  <span className="font-normal text-slate-500 text-xs leading-4.5 whitespace-nowrap">
                    {` ${emiDetails.subText}`}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Price row */}
          <div className="flex items-center gap-1 w-full">
            <div className="flex items-center gap-0">
              {listingPrice?.icon && (
                <i
                  className={`${listingPrice.icon} ${isEMIPrimary ? "text-sm" : "text-base"}`}
                  style={{ fontWeight: isEMIPrimary ? 600 : 700 }}
                />
              )}
              <span
                className={
                  isEMIPrimary
                    ? "font-semibold text-slate-900 text-sm leading-5.25 whitespace-nowrap"
                    : "font-bold text-slate-900 text-base leading-5 whitespace-nowrap"
                }
              >
                {listingPrice?.price?.displayText}
              </span>
            </div>
            {listingPrice?.strikeThrough?.displayText && (
              <span className="font-normal text-slate-500 text-sm leading-5.25 line-through whitespace-nowrap flex items-center">
                {listingPrice?.icon && (
                  <i
                    className={`${listingPrice.icon} ${isEMIPrimary ? "text-sm" : "text-base"}`}
                    style={{ fontWeight: 400 }}
                  />
                )}
                {listingPrice.strikeThrough.displayText}
              </span>
            )}
            {discountData?.items &&
              discountData.items.length > 0 &&
              discountData.items.map((item, index) => (
                <span
                  key={index}
                  className={`font-semibold text-3xs leading-3.5 whitespace-nowrap px-1 rounded-2xl ${
                    onDiscountDataClick ? "cursor-pointer clickBlur" : ""
                  } ${
                    item?.strikeThrough ? "line-through decoration-current" : ""
                  }`}
                  style={{
                    color: item?.color,
                    background:
                      item?.bgColor && item.bgColor.length > 0
                        ? `linear-gradient(to right, ${item.bgColor.join(", ")})`
                        : undefined,
                  }}
                  onClick={(e) => {
                    if (onDiscountDataClick) {
                      e.stopPropagation();
                      e.preventDefault();
                      onDiscountDataClick(e, item);
                    }
                  }}
                  aria-label={
                    onDiscountDataClick ? `${item?.text} details` : undefined
                  }
                >
                  {item?.text}
                </span>
              ))}
          </div>

          {/* Secondary EMI row — shown BELOW price when !isEMIPrimary */}
          {!isEMIPrimary && emiDetails?.displayText && (
            <div
              className={`flex items-center gap-0.5 ${onEmiClick ? "cursor-pointer clickBlur" : ""}`}
              onClick={(e) => {
                if (onEmiClick) {
                  e.stopPropagation();
                  e.preventDefault();
                  onEmiClick();
                }
              }}
              aria-label="EMI details"
            >
              {emiIconClass && (
                <i
                  className={`${emiIconClass} text-xs`}
                  style={{ color: "#0f172b" }}
                />
              )}
              <div className="flex items-center gap-0.5">
                <span className="font-semibold text-slate-900 text-sm leading-5.25 whitespace-nowrap mr-0.5">
                  {emiDetails.displayText}
                  {emiDetails?.frequency && emiDetails.frequency}
                </span>
                {emiDetails?.subText && (
                  <span className="font-normal text-slate-500 text-xs leading-4.5 whitespace-nowrap">
                    {emiDetails.subText}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Assurance Section ── */}
      {/* {assurance && (
        <div
          className={`flex items-center gap-1 px-2 overflow-hidden ${
            cardSize === "large" ? "rounded-40" : "rounded-sm"
          } cursor-pointer`}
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
              src={assurance.image.url}
              alt={assurance.image.alt || ""}
              className="h-4 w-4 object-contain"
              containerClassName="relative overflow-hidden h-4 w-4 flex items-center"
            />
          )}
          {assurance.items && assurance.items.length > 0 && (
            <div className="flex items-center gap-0.5">
              {assurance.items.map((item, index) => (
                <span
                  key={index}
                  className={`text-xs whitespace-nowrap ${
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
          {assurance.subItems && assurance.subItems.length > 0 && (
            <div className="flex items-center gap-1">
              {assurance.subItems.map((subItem, index) => (
                <div key={index} className="flex items-center gap-0.5">
                  {subItem.icon?.name && (
                    <i
                      className={`${subItem.icon.name} text-xs`}
                      style={{ color: subItem.icon.color || undefined }}
                    />
                  )}
                  <span
                    className="text-xs whitespace-nowrap"
                    style={{ color: subItem.color || undefined }}
                  >
                    {subItem.text}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )} */}

      {/* ── Footer Section ── */}
      {hasFooter && (
        <div
          className="flex items-center justify-between border-t border-slate-200 px-2 py-2 w-full mt-auto"
          style={{
            background: footerGradient
              ? `linear-gradient(to right, ${footerGradient.join(", ")})`
              : businessTag?.bgColor && businessTag.bgColor.length > 0
                ? `linear-gradient(to right, ${businessTag.bgColor.join(", ")})`
                : undefined,
          }}
        >
          {/* Location */}
          {location && (
            <div className="flex items-center gap-1 flex-1 min-w-0 overflow-hidden">
              {location?.icon?.name && (
                <i
                  className={`${location.icon.name} text-sm shrink-0`}
                  style={{ color: location.icon.color || "#90a1b9" }}
                />
              )}
              {location?.text || location?.displayText ? (
                <span className="font-normal text-slate-500 text-xs leading-4.5 whitespace-nowrap overflow-hidden text-ellipsis">
                  {location.text || location.displayText}
                </span>
              ) : (
                <>
                  {location?.hubName && (
                    <span className="font-normal text-slate-500 text-xs leading-4.5 whitespace-nowrap overflow-hidden text-ellipsis">
                      {location.hubName}
                    </span>
                  )}
                  {location?.distance && (
                    <span className="font-normal text-slate-500 text-xs leading-4.5 whitespace-nowrap overflow-hidden text-ellipsis">
                      {location.distance}
                    </span>
                  )}
                </>
              )}
            </div>
          )}

          {/* Business tag: logo + label pill */}
          {businessTag && (
            <div
              className="flex items-center gap-1 shrink-0 cursor-pointer clickBlur w-22"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleBusinessTagClick();
              }}
            >
              {businessTag?.media && (
                <ImageContainer
                  ImageLoader={ImageLoader}
                  useRawImg
                  src={businessTag.media.url}
                  alt={businessTag.media.alt || ""}
                  aria-label={businessTag.media.alt ?? ""}
                  className="object-contain w-full"
                />
              )}
              {/* {businessTag?.label && (
                <span
                  className="font-bold text-[10px] leading-none px-1 py-1 rounded-full whitespace-nowrap"
                  style={{
                    background:
                      businessTag.labelBgColor ||
                      "linear-gradient(180deg, #a39aff, #4736fe)",
                    color: businessTag.labelTextColor || "#ffffff",
                  }}
                >
                  {businessTag.label}
                </span>
              )} */}
            </div>
          )}
        </div>
      )}

      {faded && (
        <div className="absolute bottom-0 left-0 right-0 h-[18.625rem] bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed" />
      )}
    </Container>
  );
};

export default CarCardV4;

export type {
  CarCardV4Props,
  CarCardV4Layout,
  CarCardV4Size,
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
