import React from "react";
import { cn } from "@/utils/cn";
import { getIconClass } from "@cspl/theme";
import LinkButton from "@cspl/link-button";
export type {
  ChallanCartListExtraItem,
  ChallanCartListItemCta,
  ChallanCartListItemHeader,
  ChallanCartListItem,
  ChallanCartListInfoStrip,
  ChallanCartListProps,
} from "./types";
import type {
  ChallanCartListItem,
  ChallanCartListProps,
  ChallanCartListExtraItem,
} from "./types";
import {
  wrapperClass,
  itemsContainerClass,
  itemDividerClass,
  infoStripClass,
  infoStripTextClass,
  itemClass,
  headerRowClass,
  challanRefClass,
  challanLabelClass,
  challanNumberClass,
  bodyClass,
  titleWrapperClass,
  titleClass,
  totalAmountClass,
  feeRowClass,
  feeItemClass,
  feeLabelClass,
  feeAmountClass,
  separatorDotClass,
  infoIconClass,
  skeletonBaseClass,
} from "./styles";

interface ChallanCartItemProps {
  item: ChallanCartListItem;
  isLoading?: boolean;
  onRemoveChallan?: (id: string, item: ChallanCartListItem) => void;
  onIconClick?: (
    action: string,
    sheetDetails: ChallanCartListExtraItem["sheetDetails"],
  ) => void;
}

const ChallanCartItemSkeleton: React.FC = () => (
  <div
    className={itemClass()}
    data-testid="challan-cart-item-skeleton"
    aria-busy="true"
    aria-label="Loading challan"
  >
    <div className={headerRowClass()}>
      <div className={challanRefClass()}>
        <div className={cn(skeletonBaseClass(), "h-160 w-920")} />
        <div className={cn(skeletonBaseClass(), "h-160 w-920")} />
      </div>
      <div className={cn(skeletonBaseClass(), "h-160 w-320")} />
    </div>

    <div className={bodyClass()}>
      <div className={cn(titleWrapperClass(), "flex flex-col gap-40")}>
        <div className={cn(skeletonBaseClass(), "h-160 w-full")} />
        <div className={cn(skeletonBaseClass(), "h-160 w-full")} />
      </div>
      <div className={cn(skeletonBaseClass(), "h-200 w-440")} />
    </div>

    <div className={feeRowClass()}>
      <div className={cn(skeletonBaseClass(), "h-160 w-720")} />
      <div className={cn(skeletonBaseClass(), "h-160 w-1200")} />
      <div
        className={cn(skeletonBaseClass(), "size-160")}
        data-testid="challan-cart-extra-item-icon-skeleton"
      />
    </div>
  </div>
);

const ChallanCartItem: React.FC<ChallanCartItemProps> = ({
  item,
  onRemoveChallan,
  onIconClick,
  isLoading,
}) => {
  if (isLoading) {
    return <ChallanCartItemSkeleton />;
  }

  return (
    <div
      className={itemClass()}
      data-testid="challan-cart-item"
      role="article"
      aria-label={`Challan: ${item.header.value}`}
    >
      {/* Header row: challan ref + remove CTA */}
      <div className={headerRowClass()} data-testid="challan-cart-header">
        <div className={challanRefClass()}>
          <span
            className={challanLabelClass()}
            data-testid="challan-cart-label"
          >
            {item.header.label}
          </span>
          <span
            className={challanNumberClass()}
            data-testid="challan-cart-number"
          >
            {item.header.value}
          </span>
        </div>
        {item.header.cta && (
          <LinkButton
            size="sm"
            tone="brand"
            widgetHeader={{
              cta: {
                text: item.header.cta.text,
              },
            }}
            onLinkClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onRemoveChallan?.(item.id, item);
            }}
          />
        )}
      </div>

      {/* Body: violation title + total amount */}
      <div className={bodyClass()} data-testid="challan-cart-body">
        <div className={titleWrapperClass()}>
          <p className={titleClass()} data-testid="challan-cart-title">
            {item.title.text}
          </p>
        </div>
        <span
          className={totalAmountClass()}
          data-testid="challan-cart-total-amount"
        >
          {item.amount.text}
        </span>
      </div>

      {/* Fee breakdown row */}
      {item.extraItems && item.extraItems.length > 0 && (
        <div className={feeRowClass()} data-testid="challan-cart-fee-row">
          {item.extraItems.map((extraItem, extraIndex) => (
            <React.Fragment key={extraIndex}>
              {extraIndex > 0 && <div className={separatorDotClass()} />}
              <span className={feeItemClass()}>
                <span className={feeLabelClass()}>{extraItem.label.text}</span>
                <span
                  className={feeAmountClass()}
                  style={
                    extraItem.value.color
                      ? { color: extraItem.value.color }
                      : undefined
                  }
                  data-testid={`challan-cart-extra-item-value-${extraIndex}`}
                >
                  {extraItem.value.text}
                </span>
                {extraItem.icon && (
                  <i
                    className={cn(
                      getIconClass(
                        extraItem.icon.name as Parameters<
                          typeof getIconClass
                        >[0],
                        "base",
                      ),
                      infoIconClass(),
                    )}
                    role="button"
                    aria-label={extraItem.icon.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      onIconClick?.(
                        extraItem.icon!.action,
                        extraItem.sheetDetails,
                      );
                    }}
                    data-testid={`challan-cart-extra-item-icon-${extraIndex}`}
                  />
                )}
              </span>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

const ChallanCartList: React.FC<ChallanCartListProps> = ({
  items,
  infoStrip,
  className,
  onRemoveChallan,
  onIconClick,
  pendingRemovalIds,
  sheetDetails,
  challanType,
}) => {
  const hasInfoStrip = Boolean(infoStrip?.label?.text?.trim());

  return (
    <div
      data-testid="challan-cart-list"
      className={cn(wrapperClass(), className)}
    >
      <div
        className={itemsContainerClass({ hasInfoStrip })}
        data-testid="challan-cart-items-container"
      >
        {items.map((item, index) => (
          <React.Fragment key={item.id}>
            {index > 0 && (
              <div
                className={itemDividerClass()}
                data-testid="challan-cart-divider"
              />
            )}
            <ChallanCartItem
              item={item}
              onRemoveChallan={(id, selectedItem) =>
                onRemoveChallan?.(id, sheetDetails, selectedItem, challanType)
              }
              onIconClick={(action, sheetDetails) =>
                onIconClick?.(action, sheetDetails, challanType)
              }
              isLoading={pendingRemovalIds?.includes(item.id)}
            />
          </React.Fragment>
        ))}
      </div>

      {hasInfoStrip && (
        <div className={infoStripClass()} data-testid="challan-cart-infostrip">
          <span className={infoStripTextClass()}>{infoStrip!.label.text}</span>
        </div>
      )}
    </div>
  );
};

export default ChallanCartList;
