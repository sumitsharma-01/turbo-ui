import React from "react";
import { cn } from "@/utils/cn";
import { getIconClass } from "@cspl/theme";
import Badge from "@cspl/badge";
import type { BadgeVariant } from "@cspl/badge";
import RadioButton from "@cspl/radio-button";
import {
  cardClass,
  lineItemClass,
  lineItemLeftClass,
  lineItemLabelRowClass,
  lineItemLabelClass,
  lineItemPriceClass,
  dividerClass,
} from "./styles";
import type { AddonCardProps } from "./types";

const AddonCard: React.FC<AddonCardProps> = ({
  items,
  onSelect,
  className,
  type,
}) => {
  return (
    <div className={cn(cardClass(), className)} data-testid="addon-card">
      {items.map((item, index) => (
        <React.Fragment key={item.settlementType}>
          {index > 0 && <div className={dividerClass()} />}
          <div
            className={lineItemClass()}
            data-testid={`addon-line-item-${index}`}
          >
            <div className={lineItemLeftClass()}>
              <RadioButton
                checked={item.isSelected}
                size="sm"
                id={`addon-${item.settlementType}`}
                onChange={() => onSelect?.(item, type)}
              />
              <div className={lineItemLabelRowClass()}>
                <label
                  htmlFor={`addon-${item.settlementType}`}
                  className={lineItemLabelClass({ selected: item.isSelected })}
                  data-testid={`addon-label-${index}`}
                >
                  {item.label.text}
                </label>
                {item.badge && (
                  <Badge
                    text={item.badge.text}
                    variant={item.badge.variant?.toLowerCase() as BadgeVariant}
                    appearance="subtle"
                    size="xs"
                    borderRadius="full"
                    leadingIcon={
                      item.badge.icon ? (
                        <i
                          className={getIconClass(
                            item.badge.icon as Parameters<
                              typeof getIconClass
                            >[0],
                            "xs",
                          )}
                        />
                      ) : undefined
                    }
                  />
                )}
              </div>
            </div>
            <span
              className={lineItemPriceClass({ selected: item.isSelected })}
              data-testid={`addon-price-${index}`}
            >
              {item.amount.text}
            </span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default AddonCard;
export type { AddonCardProps, AddonLineItem, AddonBadgeConfig } from "./types";
