import React from "react";
import { cn } from "@/utils/cn";
import Divider from "@cspl/divider";
import IconButton from "@cspl/icon-button";
import type { InvoiceDisplayCardProps, InvoiceItem } from "./types";
import {
  containerClass,
  itemRowClass,
  itemContentClass,
  itemTitleRowClass,
  itemTitleClass,
  itemDescriptionClass,
  itemValueClass,
  totalRowClass,
  totalLabelClass,
  totalValueClass,
} from "./styles";

export type { InvoiceDisplayCardProps, InvoiceItem } from "./types";

const InfoIcon: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <IconButton
    icon="info-outline"
    onClick={onClick}
    ariaLabel="More information"
    showBorder={false}
    theme="dark"
    size="lg"
  />
);

interface ItemRowProps {
  item: InvoiceItem;
}

const ItemRow: React.FC<ItemRowProps> = ({ item }) => {
  const { title, description, value, showInfoIcon = true, onInfoClick } = item;

  return (
    <div className={itemRowClass}>
      <div className={itemContentClass}>
        <div className={itemTitleRowClass}>
          <span className={itemTitleClass}>{title}</span>
          {showInfoIcon && <InfoIcon onClick={onInfoClick} />}
        </div>
        {description && (
          <span className={itemDescriptionClass}>{description}</span>
        )}
      </div>
      <span className={itemValueClass}>{value}</span>
    </div>
  );
};

const InvoiceDisplayCard: React.FC<InvoiceDisplayCardProps> = ({
  items,
  total,
  className,
  testId = "invoice-display-card",
}) => {
  return (
    <div className={cn(containerClass, className)} data-testid={testId}>
      {items.map((item, index) => (
        <div key={`item-${index}`} className="flex flex-col">
          <ItemRow item={item} />
          {(index < items.length - 1 || total) && (
            <Divider className="h-0 min-h-0 border-b-white-alpha-10" />
          )}
        </div>
      ))}

      {total && (
        <div className={totalRowClass}>
          <span className={totalLabelClass}>{total.label}</span>
          <span className={totalValueClass}>{total.value}</span>
        </div>
      )}
    </div>
  );
};

export default InvoiceDisplayCard;
