import React from "react";
import { cn } from "@/utils/cn";
import IconButton from "@cspl/icon-button";
import {
  outerWrapperClass,
  innerCardClass,
  headerClass,
  headerLeftClass,
  challanIdRowClass,
  challanLabelClass,
  challanValueClass,
  issuedDateClass,
  addButtonClass,
  addButtonTextClass,
  bodyClass,
  titleClass,
  dashedDividerClass,
  priceClass,
} from "./styles";
import type { ChallanCartCardProps } from "./types";

const ChallanCartCard: React.FC<ChallanCartCardProps> = ({
  item,
  onAdd,
  onCopyId,
  className,
}) => {
  const { header, title, subTitle } = item;

  return (
    <div
      className={cn(outerWrapperClass(), className)}
      data-testid="challan-cart-card"
      role="article"
      aria-label={`Challan card: ${title.text}`}
    >
      <div className={innerCardClass()}>
        {/* Header */}
        <div className={headerClass()}>
          <div className={headerLeftClass()}>
            <div className={challanIdRowClass()}>
              <span className={challanLabelClass()}>{header.label.text}</span>
              <span className={challanValueClass()} data-testid="challan-id">
                {header.value.text}
              </span>
              <IconButton
                icon="copy"
                theme="tertiary"
                showBorder={false}
                size="xs"
                iconSize="xs"
                onClick={(e) => {
                  e.stopPropagation();
                  onCopyId?.(item);
                }}
                ariaLabel="Copy challan ID"
                type="button"
              />
            </div>
            <span
              className={issuedDateClass()}
              data-testid="challan-issued-date"
            >
              {header.subTitle.text}
            </span>
          </div>

          {header.cta && (
            <button
              className={addButtonClass()}
              onClick={() => onAdd?.(item)}
              aria-label="Add challan to cart"
              type="button"
              data-testid="challan-add-button"
            >
              <span className={addButtonTextClass()}>{header.cta.text}</span>
            </button>
          )}
        </div>

        {/* Body */}
        <div className={bodyClass()}>
          <p className={titleClass()} data-testid="challan-title">
            {title.text}
          </p>
          <div className={dashedDividerClass()} />
          <p className={priceClass()} data-testid="challan-price">
            {subTitle.text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChallanCartCard;
export type {
  ChallanCartCardProps,
  ChallanCartCardItem,
  ChallanCartCardHeader,
} from "./types";
