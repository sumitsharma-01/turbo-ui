import React from "react";
import { cn } from "@/utils/cn";
import Badge from "@cspl/badge";
import Button from "@cspl/button";
import {
  cardVariants,
  headerVariants,
  contentVariants,
  contentStyle,
  categoryTagVariants,
  carDetailsSectionVariants,
  carDetailsBorderStyle,
  carTextColumnVariants,
  carImageWrapperVariants,
  carImageVariants,
  lowerContentVariants,
  itemRowVariants,
  dashedDividerVariants,
  amountRowVariants,
} from "./styles";
import type { OrderCardProps } from "./types";

const OrderCard: React.FC<OrderCardProps> = ({
  orderId,
  category,
  carDetails,
  carDetailsVisible,
  itemText,
  status,
  amountLabel,
  amount,
  cta,
  onCtaClick,
  onClick,
  className,
  ImageLoader,
}) => {
  const showCarDetails =
    carDetailsVisible !== undefined ? carDetailsVisible : Boolean(carDetails);

  return (
    <div
      className={cn(cardVariants({ clickable: Boolean(onClick) }), className)}
      onClick={onClick}
      data-testid="order-card"
    >
      {/* Header bar: Order ID + Category Tag */}
      <div className={headerVariants()} data-testid="order-card-header">
        <span
          className="text-fs-110 font-medium leading-160 text-lego-color-text-secondary-rest"
          data-testid="order-card-order-id"
        >
          {orderId}
        </span>
        {category && (
          <span
            className={categoryTagVariants()}
            data-testid="order-card-category"
          >
            {category.leadingIcon && (
              <span className="flex items-center text-lego-color-icon-secondary-rest">
                {category.leadingIcon}
              </span>
            )}
            {category.text}
          </span>
        )}
      </div>

      {/* Lower content area */}
      <div className={contentVariants()} style={contentStyle}>
        {/* Car Details */}
        {showCarDetails && carDetails && (
          <div
            className={carDetailsSectionVariants()}
            style={carDetailsBorderStyle}
            data-testid="order-card-car-details"
          >
            <div className={carTextColumnVariants()}>
              <span className="text-fs-150 font-semibold leading-160 text-lego-color-text-primary-rest">
                {carDetails.name}
              </span>
              {carDetails.registrationNumber && (
                <span className="text-fs-130 font-medium leading-160 text-lego-color-text-tertiary-rest">
                  {carDetails.registrationNumber}
                </span>
              )}
            </div>
            {carDetails.image && (
              <div
                className={cn(
                  carImageWrapperVariants(),
                  "w-[44px] h-[44px] pt-[11px] pr-[4px] pb-[13px] pl-[4px]",
                )}
              >
                {ImageLoader ? (
                  <ImageLoader
                    src={carDetails.image.url}
                    alt={carDetails.image.alt ?? carDetails.name}
                    className={cn(carImageVariants(), "w-[36px] h-[20px]")}
                  />
                ) : (
                  <img
                    src={carDetails.image.url}
                    alt={carDetails.image.alt ?? carDetails.name}
                    className={cn(carImageVariants(), "w-[36px] h-[20px]")}
                  />
                )}
              </div>
            )}
          </div>
        )}

        {/* Items + Amount + CTA section */}
        <div className={lowerContentVariants()}>
          {/* Item Count + Status */}
          {(itemText || status) && (
            <div
              className={itemRowVariants()}
              data-testid="order-card-item-row"
            >
              {itemText && (
                <span className="flex-1 min-w-0 text-fs-130 font-medium leading-160 text-lego-color-text-primary-rest truncate">
                  {itemText}
                </span>
              )}
              {status && (
                <Badge
                  text={status.text}
                  variant={status.variant ?? "warning"}
                  appearance={status.appearance ?? "subtle"}
                  size="2xs"
                />
              )}
            </div>
          )}

          {/* Dashed Divider */}
          {(amountLabel || amount) && (
            <div
              className={dashedDividerVariants()}
              data-testid="order-card-divider"
            />
          )}

          {/* Amount Row */}
          {(amountLabel || amount) && (
            <div className={amountRowVariants()}>
              {amountLabel && (
                <span className="text-fs-130 font-semibold leading-160 text-lego-color-text-tertiary-rest">
                  {amountLabel}
                </span>
              )}
              {amount && (
                <span
                  className="text-fs-150 font-bold leading-160 text-lego-color-text-primary-rest"
                  data-testid="order-card-amount"
                >
                  {amount}
                </span>
              )}
            </div>
          )}

          {/* CTA Button */}
          {cta && (
            <Button
              cta={{
                ...cta,
                variant: cta.variant ?? "secondary",
                size: cta.size ?? "small",
              }}
              onClick={onCtaClick}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
export type { OrderCardProps } from "./types";
