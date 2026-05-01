import React from "react";
import { cn } from "@/utils/cn";
import type { SmallCarCardProps, CarDetailsProps } from "./types";
import {
  containerClass,
  containerDisabledClass,
  containerEnabledClass,
  cornerBadgeClass,
  imageWrapperClass,
  imageDisabledClass,
  imageClass,
  nativeImageClass,
  deleteButtonClass,
  contentClass,
  titleClass,
  subtitleClass,
  priceWrapperClass,
  currentPriceClass,
  originalPriceClass,
} from "./styles";

const DeleteIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 10 10"
    fill="none"
  >
    <g clipPath="url(#clip0_small_car_card)">
      <path
        d="M1.97852 2.70866L2.35565 8.07953C2.3863 8.51604 2.74935 8.85449 3.18693 8.85449H6.81176C7.24935 8.85449 7.6124 8.51604 7.64305 8.07953L8.02018 2.70866M4.16602 4.37533V6.77116M5.83268 4.37533V6.77116M1.35352 2.39616H8.64518M3.55126 2.32653C3.63718 1.60304 4.25274 1.04199 4.99935 1.04199C5.74595 1.04199 6.36152 1.60304 6.44743 2.32653"
        stroke="#0F172B"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_small_car_card">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const SmallCarCard: React.FC<SmallCarCardProps> = ({
  data = {},
  ImageLoader,
  onDelete,
  onClick,
}) => {
  const { media, title, subTitle, price, cornerBadge } = data || {};

  const badgeUrl = cornerBadge?.badgeUrl;
  const deleteIcon = data?.rightIcon?.icon;
  const isDisabled = data?.isDisabled === true;

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onDelete?.(data as CarDetailsProps);
  };

  const handleClick = () => {
    if (!isDisabled) {
      onClick?.();
    }
  };

  const renderImage = () => {
    if (!media?.url) return null;

    const commonProps = {
      src: media.url,
      alt: media.alt || title?.text || "Car",
      fill: true,
      className: imageClass(),
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img
        src={commonProps.src}
        alt={commonProps.alt}
        className={nativeImageClass()}
        data-testid="car-image"
      />
    );
  };

  return (
    <div
      className={cn(
        containerClass(),
        isDisabled ? containerDisabledClass() : containerEnabledClass(),
      )}
      onClick={handleClick}
      data-testid="small-car-card"
    >
      {/* Corner Badge */}
      {badgeUrl && (
        <img
          src={badgeUrl}
          alt="badge"
          className={cornerBadgeClass()}
          style={{ height: "22px" }}
          data-testid="corner-badge"
        />
      )}

      {/* Delete Icon */}
      {deleteIcon && onDelete && (
        <button
          className={deleteButtonClass()}
          onClick={handleDelete}
          data-testid="delete-button"
          aria-label="Delete car"
        >
          <DeleteIcon />
        </button>
      )}

      {/* Car Image */}
      <div
        className={cn(imageWrapperClass(), isDisabled && imageDisabledClass())}
      >
        {renderImage()}
      </div>

      {/* Car Details */}
      <div className={contentClass()}>
        {/* Car Name */}
        {title?.text && (
          <h3 className={titleClass()} data-testid="car-title">
            {title.text}
          </h3>
        )}

        {/* Variant */}
        {subTitle?.text && (
          <p className={subtitleClass()} data-testid="car-subtitle">
            {subTitle.text}
          </p>
        )}

        {/* Price */}
        {price && (
          <div className={priceWrapperClass()}>
            {price?.current?.text && (
              <span className={currentPriceClass()} data-testid="current-price">
                {price.current.text}
              </span>
            )}
            {price.original && (
              <span
                className={originalPriceClass()}
                data-testid="original-price"
              >
                {price.original}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SmallCarCard;
export type {
  SmallCarCardProps,
  CarDetailsProps,
  ImageLoaderProps,
  MediaProps,
  TextContentProps,
  PriceProps,
  CornerBadgeProps,
  RightIconProps,
} from "./types";
