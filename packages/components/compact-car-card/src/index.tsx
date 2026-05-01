/// <reference types="./images.d.ts" />
import React from "react";
import { cva } from "class-variance-authority";
import CornerBadge from "@cspl/corner-badge";
import type { CornerBadgeVariant } from "@cspl/corner-badge";
import Badge from "@cspl/badge";
import type { BadgeVariant } from "@cspl/badge";
import LinkButton from "@cspl/link-button";
import { cardClass } from "./styles";
import type { CompactCarCardProps, CTAButton } from "./types";
import CompactCarCardSkeleton from "./skeleton";
/* istanbul ignore next */
import wishlistIcon from "./images/wishlist.svg";
/* istanbul ignore next */
import wishlistActiveIcon from "./images/wishlist-active.svg";
/* istanbul ignore next */
import curveImage from "./images/curve.png";
import { cn } from "@/utils/cn";

const ImageContainer: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
    containerClassName?: string;
    ImageLoader?: React.ComponentType<
      React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
    >;
  }
> = ({ ImageLoader, className, containerClassName, ...props }) => {
  if (!ImageLoader) {
    return <img className={className} {...props} />;
  }

  return (
    <div className={/* istanbul ignore next */ containerClassName || className}>
      <ImageLoader {...props} className={className} />
    </div>
  );
};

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

const CTAButtons: React.FC<{
  cta?: CTAButton[];
  onCtaClick?: (cta: CTAButton, index: number) => void;
}> = ({ cta, onCtaClick }) => {
  if (!cta || cta.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center h-[2.25rem] border-t-[0.5px] border-slate-200 text-fs-110">
      {cta.map((button, index) => (
        <React.Fragment key={index}>
          {index > 0 && <div className="w-[0.5px] h-400 bg-slate-200" />}
          <div
            className="flex items-center justify-center flex-1"
            onClick={(e) => {
              if (button.disabled) return;
              e.stopPropagation();
              onCtaClick?.(button, index);
            }}
          >
            {button.icon?.name && (
              <i
                className={cn(button.icon.name, "text-slate-900")}
                style={
                  button.icon.color ? { color: button.icon.color } : undefined
                }
                aria-hidden="true"
              />
            )}
            <LinkButton
              size="sm"
              tone="brand"
              disabled={button.disabled}
              widgetHeader={{
                cta: {
                  text: button.text,
                  redirection: button.redirection,
                },
              }}
              onLinkClick={(e) => {
                if (button.disabled) return;
                e.preventDefault();
              }}
            />
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const CompactCarCard: React.FC<CompactCarCardProps> = ({
  isLoading = false,
  appointmentId,
  title,
  subtitle,
  listingPrice,
  listingImage,
  carInfoBadges,
  carTag,
  businessTag,
  // carCategory,
  discountData,
  emiDetails,
  assurance,
  platformImage,
  cta,
  showCta = false,
  isWishlisted = false,
  showWishlistIcon = true,
  faded = false,
  deepLinkUrl,
  year,
  make,
  model,
  cdpRelativeUrl,
  cdpBaseUrl,
  businessVertical,
  onWishlistClick,
  onCardClick,
  // onEmiClick,
  // onAssuranceClick,
  // onBusinessTagClick,
  onCtaClick,
  onDiscountDataClick,
  ImageLoader,
  theme = "light",
}) => {
  // If loading, render skeleton
  /* istanbul ignore next */
  if (isLoading) {
    return <CompactCarCardSkeleton />;
  }
  /* istanbul ignore next */
  // const handleAssuranceClick = () => {
  //   if (assurance) {
  //     onAssuranceClick?.(assurance);
  //   }
  // };

  /* istanbul ignore next */
  // const handleBusinessTagClick = () => {
  //   if (businessTag) {
  //     onBusinessTagClick?.(businessTag);
  //   }
  // };

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  return (
    <Container
      className={cardClass({ theme }) + " relative"}
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        onCardClick?.(e);
      }}
      href={deepLinkUrl}
      role="article"
      aria-label={`${title} car listing`}
    >
      {/* Image section */}
      <div className="relative w-full h-[6.625rem] bg-white-500">
        {platformImage && (
          <ImageContainer
            ImageLoader={ImageLoader}
            src={platformImage?.url || ""}
            alt={platformImage?.alt || ""}
            className="absolute inset-0 w-full h-full object-cover clickBlur"
            containerClassName="relative w-full h-full"
          />
        )}

        <ImageContainer
          ImageLoader={ImageLoader}
          src={listingImage?.url || ""}
          alt={listingImage?.alt || title}
          className="absolute top-0 left-0 w-full h-full object-contain z-10 clickBlur"
          containerClassName="absolute top-0 left-0 w-full h-full object-contain z-10"
          loading="lazy"
        />

        {/* Corner badge */}
        {carTag && (
          <div className="absolute left-0 top-0 z-30">
            <CornerBadge
              variant={(carTag?.variant as CornerBadgeVariant) || "neutral"}
              title={carTag?.displayText || ""}
              leftIcon={carTag?.icon || ""}
              size="small"
            />
          </div>
        )}

        {/* Wishlist */}
        {showWishlistIcon && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onWishlistClick?.();
            }}
            className="absolute right-80 w-200 h-200 top-80 z-20 cursor-pointer clickBlur"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
          >
            <img
              src={isWishlisted ? wishlistActiveIcon : wishlistIcon}
              alt=""
              className="w-full h-full"
            />
          </div>
        )}
      </div>

      {/* Badges section */}
      <div className="relative w-full h-[1rem] bg-white">
        <img
          src={curveImage}
          alt="curve"
          className="absolute top-0 left-0 h-120 w-full object-fill -translate-y-full"
        />
        {/* Category badge */}
        {/* {carCategory && (
          <img
            src={carCategory?.url || ""}
            alt={carCategory?.alt || ""}
            className="absolute top-0 left-80 z-20 w-400 object-contain"
          />
        )} */}

        {/* Business badge */}
        {businessTag && (
          <ImageContainer
            ImageLoader={ImageLoader}
            // onClick={(e) => {
            //   e.stopPropagation();
            //   handleBusinessTagClick();
            // }}
            src={businessTag?.media?.url || ""}
            alt={businessTag?.media?.alt || ""}
            className="absolute top-0 z-20 h-180 object-contain"
            containerClassName="absolute top-0 z-20 w-full h-180 -translate-y-1/2 cursor-pointer"
            // role="button"
            // aria-label={businessTag?.media?.alt || ""}
          />
        )}
        <div className="w-full bg-white-500 h-160"></div>
      </div>

      {/* Content section */}
      <div className="flex flex-col px-80 w-full h-[6rem] justify-start">
        {/* Car name and variant */}
        <div className="flex flex-col">
          <div className="font-bold text-stone-900 text-fs-130 line-clamp-1">
            {title}
          </div>
          {subtitle && (
            <div className="font-medium text-slate-500 text-fs-110 line-clamp-1">
              {subtitle}
            </div>
          )}
        </div>

        {/* Specs */}
        {carInfoBadges && carInfoBadges.length > 0 && (
          <div className="flex items-center gap-40 pt-60">
            {carInfoBadges.slice(0, 4).map((badge, index) => (
              <Badge
                key={index}
                text={badge.text}
                variant={(badge?.variant as BadgeVariant) || "neutral"}
                appearance={badge?.stroke ? "stroke" : "subtle"}
                size="2xs"
                borderRadius="curve"
              />
            ))}
          </div>
        )}

        {/* Price section */}
        <div className="flex flex-col pt-40">
          <div className="flex items-center gap-1">
            <span className="font-bold text-stone-900 text-fs-130 whitespace-nowrap">
              {listingPrice?.display}
            </span>

            {emiDetails?.displayText && (
              <>
                <div className="w-[0.5px] h-80 bg-slate-300" />
                <div
                  // onClick={(e) => {
                  //   e.stopPropagation();
                  //   onEmiClick?.();
                  // }}
                  className="inline-flex items-center gap-40"
                  // role="button"
                  // tabIndex={0}
                >
                  <span className="font-semibold text-slate-500 text-3xs whitespace-nowrap">
                    {emiDetails?.displayText}
                  </span>
                  <i className="chevron-right-outline text-slate-500 text-fs-110" />
                </div>
              </>
            )}
          </div>

          {discountData?.items && discountData.items.length > 0 && (
            <div className="flex gap-20 items-baseline text-3xs">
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
                      onDiscountDataClick(e, {
                        ...item,
                        year,
                        make,
                        model,
                        cdpRelativeUrl,
                        cdpBaseUrl,
                        businessVertical,
                        appointmentId: appointmentId || undefined,
                      });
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
          )}
        </div>

        {/* Footer section */}
      </div>

      <div className="flex w-full h-240 gap-80 items-center justify-between py-20 px-80">
        {assurance && (
          <div
            className="flex shrink-0 h-200 items-center gap-20 rounded-40 pl-40 relative"
            // onClick={(e) => {
            //   e.stopPropagation();
            //   handleAssuranceClick();
            // }}
            // role="button"
            // tabIndex={0}
            style={{
              background: assurance?.bgColor
                ? `linear-gradient(to right, ${assurance?.bgColor?.join(", ")})`
                : undefined,
            }}
          >
            {assurance?.image && (
              <ImageContainer
                ImageLoader={ImageLoader}
                src={assurance?.image?.url || ""}
                alt={assurance?.image?.alt || ""}
                className="w-100 h-100"
                containerClassName="relative w-100 h-100"
              />
            )}
            {assurance?.items && (
              <div className="flex gap-20 items-baseline text-3xs">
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
            {/* {assurance?.separatorIcon && (
              <i
                className={
                  assurance?.separatorIcon?.name + " text-slate-400 text-xs"
                }
                style={{
                  color: assurance?.separatorIcon?.color || undefined,
                }}
              />
            )} */}
          </div>
        )}

        {assurance?.subItems?.[0]?.icon?.name && (
          <div className="inline-flex items-center gap-20">
            <i
              className={`${assurance?.subItems?.[0]?.icon?.name} text-slate-400 text-xs`}
              style={{
                color: assurance?.subItems?.[0]?.icon?.color || undefined,
              }}
            />
            <span
              className="font-normal text-slate-400 text-3xs whitespace-nowrap"
              style={{
                color:
                  assurance?.subItems?.[0]?.color ||
                  assurance?.subItems?.[0]?.icon?.color ||
                  undefined,
              }}
            >
              {assurance?.subItems?.[0]?.text || ""}
            </span>
          </div>
        )}
      </div>

      {/* CTA Buttons section */}
      {showCta && <CTAButtons cta={cta} onCtaClick={onCtaClick} />}

      {/* Faded Overlay */}
      {faded && (
        <div className="absolute bottom-0 left-0 right-0 h-full bg-white opacity-70 z-20 pointer-events-none cursor-not-allowed" />
      )}
    </Container>
  );
};

export default CompactCarCard;

export { CompactCarCardSkeleton };

export type {
  CompactCarCardProps,
  Assurance,
  AssuranceTextItem,
  AssuranceSubItem,
  BusinessTag,
  CarTag,
  CarInfoBadge,
  CTAButton,
  CTARedirection,
  DiscountData,
  DiscountTextItem,
  EmiDetails,
  IconData,
  ImageData,
  ListingImage,
  ListingPrice,
} from "./types";
