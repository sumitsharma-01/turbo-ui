/* istanbul ignore file */
import { getIconClass } from "@/packages/theme/src";
import { formatCarCardData } from "@/utils/car-card-data-formatter";
import { cn } from "@/utils/cn";
import Badge from "@cspl/badge";
import CardPill, { type CardPillProps } from "@cspl/card-pill";
import Tag from "@cspl/tag";
import { cva } from "class-variance-authority";
import React, { useEffect, useState } from "react";
import type { CarCardProps, HeartIconProps } from "./types";

const HeartIcon: React.FC<HeartIconProps> = ({ isWishlisted }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-240 h-240"
      viewBox="0 0 24 24"
      fill={isWishlisted ? "var(--color-race-flame-600)" : "none"}
      stroke={
        isWishlisted ? "var(--color-race-flame-600)" : "var(--color-slate-400)"
      }
      strokeWidth="1.5"
    >
      <path d="M12.2455 21.4358C21.1565 16.4173 23.0582 10.632 21.524 6.78821C20.7683 4.89484 19.1873 3.54902 17.3361 3.13428C15.598 2.74489 13.6635 3.18493 12.0001 4.68323C10.3367 3.18493 8.40222 2.7449 6.66418 3.13428C4.81294 3.54902 3.23197 4.89485 2.47625 6.78822C0.94204 10.6321 2.84385 16.4174 11.7548 21.4358L12.0002 21.5739L12.2455 21.4358Z" />
    </svg>
  );
};

const CarCardCurve: React.FC<{ theme?: "light" | "dark" }> = ({
  theme = "light",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-280 h-19"
      viewBox="0 0 28 19"
      fill="none"
    >
      <path
        d="M0.375 0H0.568182C6.20394 0 11.2869 3.88867 13.4545 9.09091C15.8286 14.7886 21.3957 19 27.5682 19H0.375V0Z"
        fill={
          theme === "dark"
            ? "var(--color-neutral-800)"
            : "var(--color-slate-100)"
        }
      />
    </svg>
  );
};

const carCardVariants = cva(
  "relative min-h-[19.3125rem] rounded-160 overflow-hidden border border-solid shadow-card cursor-pointer clickBlur",
  {
    variants: {
      theme: {
        light: "bg-slate-100 border-slate-200",
        dark: "bg-neutral-800 border-white-alpha-30",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const getBusinessTagColor = (
  carSubCategory: { color?: string; display?: string; parentColor?: string },
  businessTag?: { color?: string; parentColor?: string },
) => {
  if (carSubCategory?.parentColor) {
    return carSubCategory.parentColor;
  }
  if (businessTag?.color) {
    return businessTag.color;
  }
  return "";
};

const CarCard: React.FC<CarCardProps> = ({
  year,
  carName,
  variant,
  // distance,
  odometer,
  ownership,
  fuelType,
  cityRto,
  listingPrice,
  originalPrice,
  discountData,
  address,
  businessTag,
  emiDetails,
  listingImage,
  carTag,
  wishlisted = false,
  onWishlist,
  onCardClick,
  appointmentId,
  cdpRelativeUrl,
  cdpBaseUrl,
  ImageLoader,
  theme = "light",
}) => {
  // Use the utility function to format all car card data
  const formattedData = formatCarCardData({
    year,
    carName,
    variant,
    odometer,
    ownership,
    fuelType,
    cityRto,
    listingPrice,
    originalPrice,
    discountData,
    address,
    businessTag,
    emiDetails,
    listingImage,
    carTag,
  });

  const {
    displayYear,
    displayListingPrice,
    displayOriginalPrice,
    displayEmiDetails,
    displayCarName,
    displayVariant,
    displayAddress,
    imageUrl,
    specifications,
    displayBusinessTag,
  } = formattedData;

  const { emiStartingValue, tenure } = emiDetails || {};

  const isEmiAvailable = !!(emiStartingValue && tenure);

  const [isWishlisted, setIsWishlisted] = useState(wishlisted);

  useEffect(() => {
    setIsWishlisted(wishlisted);
  }, [wishlisted]);

  const handleWishlistClick = () => {
    onWishlist?.(appointmentId, !wishlisted);
  };

  const handleCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    appointmentId: string,
  ) => {
    onCardClick?.(e, appointmentId);
  };

  const carSubCategory = businessTag?.subCategory;

  return (
    <a
      className={cn(carCardVariants({ theme }), "flex")}
      data-testid="car-card"
      role="article"
      aria-label={`${displayYear} ${displayCarName} ${displayVariant} car listing`}
      onClick={(e) => handleCardClick(e, appointmentId)}
      href={`${cdpBaseUrl || ""}${cdpRelativeUrl || ""}`}
      target="_blank"
      style={{
        borderColor:
          theme === "dark"
            ? "var(--color-white-alpha-30)"
            : "var(--color-slate-200)",
      }}
    >
      {carTag && (
        <div className="absolute top-0 left-0 z-10">
          <CardPill tone={carTag.badgeVariantV2 as CardPillProps["tone"]}>
            {carTag.displayText}
          </CardPill>
        </div>
      )}

      <header className="absolute w-full h-1420 top-0 left-0">
        <div className="absolute w-full h-full top-0 left-0 bg-white" />

        {(() => {
          const commonProps = {
            src: imageUrl || "",
            alt: listingImage?.alt || `${displayYear} ${displayCarName}`,
            className: "absolute w-full h-full top-0 left-0 object-contain",
            loading: (listingImage?.loading || "lazy") as "lazy" | "eager",
            onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
              if (listingImage?.bgRemovedUri) {
                e.currentTarget.src = listingImage.bgRemovedUri;
              } else if (typeof listingImage?.url === "string") {
                e.currentTarget.src = listingImage.url;
              }
            },
          };
          return ImageLoader ? (
            <ImageLoader {...commonProps} />
          ) : (
            <img {...commonProps} />
          );
        })()}

        <div
          className={cn(
            "absolute bottom-0 flex items-center h-4.75 w-[fit-content]",
            theme === "dark" ? "bg-neutral-800" : "bg-slate-100",
          )}
        >
          <p
            className={cn(
              "relative w-fit font-normal text-transparent text-fs-110 text-center whitespace-nowrap pl-120 pr-40 pt-20",
            )}
          >
            <span
              className={cn(
                "font-semibold",
                theme === "dark" ? "text-white" : "text-slate-900",
              )}
              style={{
                color:
                  theme === "dark" && businessTag?.darkBgColor
                    ? businessTag?.darkBgColor
                    : getBusinessTagColor(carSubCategory || {}, businessTag),
              }}
            >
              {displayBusinessTag}
            </span>
            {carSubCategory?.display && (
              <span
                className={cn(
                  "font-bold",
                  theme === "dark" ? "text-white" : "text-blue-600",
                )}
                style={{
                  color:
                    theme === "dark" && businessTag?.darkBgColor
                      ? businessTag?.darkBgColor
                      : businessTag?.subCategory?.color,
                }}
              >
                &nbsp;{carSubCategory.display}
              </span>
            )}
          </p>
          <div className="h-4.75 absolute right-10 translate-x-full">
            <CarCardCurve theme={theme} />
          </div>
        </div>

        <div className="inline-flex flex-col items-start gap-2 p-3 absolute top-0 right-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              handleWishlistClick();
            }}
            className="relative w-6 h-6 cursor-pointer focus:outline-none rounded-sm"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            type="button"
            data-testid="wishlist-button"
          >
            <HeartIcon isWishlisted={isWishlisted} className="w-240 h-240" />
          </button>
        </div>
      </header>

      <main
        className={cn(
          "absolute w-full top-1420 left-0",
          theme === "dark" ? "bg-neutral-800" : "",
        )}
      >
        <div className="flex flex-col w-full items-start pt-120">
          <div className="flex flex-col relative self-stretch w-full px-3 gap-40 align-start mb-80">
            <p
              className={cn(
                "font-semibold text-fs-150 line-clamp-1",
                theme === "dark" ? "text-white" : "text-slate-900",
              )}
            >
              {displayYear} {displayCarName}{" "}
            </p>
            <p
              className={cn(
                "font-medium text-fs-130 line-clamp-1",
                theme === "dark" ? "text-neutral-300" : "text-slate-500",
              )}
            >
              {displayVariant}
            </p>
            <div
              className="flex items-center gap-1 relative self-stretch w-full flex-wrap"
              role="list"
              aria-label="Car specifications"
            >
              {specifications?.map((spec, index) => (
                <Badge
                  key={index}
                  text={spec?.label}
                  appearance={theme === "dark" ? "solid" : "stroke"}
                  size="2xs"
                  variant="neutral"
                />
              ))}
            </div>
          </div>

          <div className="flex w-full items-start px-3">
            <div className="inline-flex flex-col items-start gap-40 relative flex-[0_0_auto]">
              <div className="inline-flex items-center gap-40 relative flex-[0_0_auto]">
                <div
                  className={cn(
                    "relative w-fit font-semibold text-fs-150 whitespace-nowrap",
                    theme === "dark" ? "text-white" : "text-slate-900",
                  )}
                >
                  {displayListingPrice}
                </div>

                {displayOriginalPrice && discountData?.discountText && (
                  <span
                    className={cn(
                      "line-through font-normal text-2xs",
                      theme === "dark" ? "text-neutral-400" : "text-slate-500",
                    )}
                  >
                    {displayOriginalPrice}
                  </span>
                )}

                {discountData?.discountText && (
                  <div className="ml-40 flex items-center">
                    <Tag size="small" type="character" mode="light">
                      {discountData?.discountText}
                    </Tag>
                  </div>
                )}
              </div>

              {isEmiAvailable ? (
                <p
                  className={cn(
                    "relative w-fit text-fs-130 font-regular whitespace-nowrap pb-2",
                    theme === "dark" ? "text-white" : "text-slate-900",
                  )}
                >
                  {displayEmiDetails}
                </p>
              ) : (
                <p
                  className={cn(
                    "relative w-fit font-regular text-fs-130 whitespace-nowrap pb-2",
                    theme === "dark" ? "text-neutral-400" : "text-slate-400",
                  )}
                >
                  {emiDetails?.notAvailableText}
                </p>
              )}
            </div>
          </div>
        </div>
        {address && (
          <address
            className={cn(
              "flex w-full items-center gap-1 px-3 py-2 border-t border-solid not-italic",
              theme === "dark"
                ? "bg-white-alpha-10 border-white-alpha-30 rounded-b-16"
                : "border-white",
            )}
          >
            <div className="ml-auto shrink-0 max-w-3.5 max-h-3.5 flex items-center justify-center">
              <span
                className={cn(
                  getIconClass("map-filled"),
                  theme === "dark" ? "text-white" : "",
                )}
              />
            </div>

            <p
              className={cn(
                "relative flex-1 min-w-0 font-normal text-fs-110 line-clamp-1",
                theme === "dark" ? "text-white" : "text-slate-900",
              )}
            >
              {displayAddress}
            </p>
          </address>
        )}
      </main>
    </a>
  );
};

export default CarCard;

export type {
  Address,
  CarCardProps,
  CarSpecification,
  EmiDetails,
  ListingImage,
  Odometer,
} from "./types";
