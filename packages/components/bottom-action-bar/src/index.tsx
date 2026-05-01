/* istanbul ignore file */
import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { Button } from "@cspl/button";
import Badge, { type BadgeAppearance, type BadgeVariant } from "@cspl/badge";

export interface Tag {
  text: string;
  properties?: {
    characterLimit?: number;
    variant?: BadgeVariant;
    appearance?: BadgeAppearance;
  };
}

export interface CTA {
  text: string;
  disabled?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  leadingIcon?: string;
  trailingIcon?: string;
}

export interface WidgetHeader {
  title: string;
}

export interface InfoStrip {
  icon?: string;
  iconColor?: string;
  alignment?: "left" | "center" | "right";
  title: {
    text: string;
    color?: string;
    variant?: string;
  };
}

export interface BottomActionBarProps {
  /** Discounted/final price amount (takes priority over label) */
  discountedPrice?: string | number;
  /** Original price (shown with strikethrough) */
  originalPrice?: string | number;
  /** Label text to display (shown only if discountedPrice is not present) */
  label?: string;
  /** Tag configuration */
  tag?: Tag;
  /** Widget header for the price section - defaults to { title: "Total amount" } */
  widgetHeader?: WidgetHeader;
  /** CTA button configuration */
  cta: CTA;
  /** Info strip shown above the action bar */
  infoStrip?: InfoStrip;
  /** Layout variant for different scenarios */
  layout?: "price-and-action" | "action-only";
  /** Sticky positioning */
  sticky?: boolean;
  /** Event handler for primary CTA click event*/
  onPrimaryCtaClick?: (
    e: React.MouseEvent<HTMLButtonElement>,
    item: BottomActionBarProps,
  ) => void;
}

const containerVariants = cva(
  "flex flex-col bg-white text-slate-900 w-full shadow-[0_-4px_10px_0_rgba(0,0,0,0.05)]",
  {
    variants: {
      sticky: {
        true: "fixed bottom-0 left-0 right-0 z-50",
        false: "",
      },
    },
    defaultVariants: {
      sticky: false,
    },
  },
);

const barRowVariants = cva("flex items-center p-120 w-full h-680", {
  variants: {
    layout: {
      "price-and-action": "justify-between",
      "action-only": "justify-center",
    },
  },
  defaultVariants: {
    layout: "price-and-action",
  },
});

const priceContainerVariants = cva("flex flex-col items-start");

const priceLabelVariants = cva("text-fs-130 text-slate-900 mb-1");

const priceRowVariants = cva("flex items-center gap-2");

const priceAmountVariants = cva("text-fs-170 font-semibold text-slate-900");

const labelTextVariants = cva("text-base font-semibold text-[#0f172b]");

const originalPriceVariants = cva("text-fs-110 text-slate-500 line-through");

const actionButtonWrapperVariants = cva("", {
  variants: {
    fullWidth: {
      true: "flex-1 min-w-0",
      false: "min-w-50",
    },
  },
  defaultVariants: {
    fullWidth: false,
  },
});

const PriceSection: React.FC<{
  discountedPrice?: string | number;
  originalPrice?: string | number;
  label?: string;
  tag?: Tag;
  widgetHeader?: WidgetHeader;
}> = ({ discountedPrice, originalPrice, label, tag, widgetHeader }) => {
  const currency = "₹";
  const hasDiscountedPrice =
    discountedPrice !== undefined && Number(discountedPrice) > 0;

  return (
    <div className={cn(priceContainerVariants())}>
      <div className={cn(priceLabelVariants())}>
        <span>{widgetHeader?.title}</span>
      </div>
      <div className={cn(priceRowVariants())}>
        {tag && (
          <Badge
            text={tag.text}
            variant={tag.properties?.variant || "success"}
            appearance={tag.properties?.appearance || "solid"}
            size="2xs"
            borderRadius="full"
          />
        )}
        {hasDiscountedPrice ? (
          <>
            <span className={cn(priceAmountVariants())}>
              {currency}
              {discountedPrice}
            </span>
            {Number(originalPrice) > 0 && (
              <span className={cn(originalPriceVariants())}>
                {currency}
                {originalPrice}
              </span>
            )}
          </>
        ) : (
          label && <span className={cn(labelTextVariants())}>{label}</span>
        )}
      </div>
    </div>
  );
};

/* istanbul ignore next */
const ActionButtonComponent: React.FC<{
  cta: CTA;
  onPrimaryCtaClick?: (
    e: React.MouseEvent<HTMLButtonElement>,
    item: BottomActionBarProps,
  ) => void;
  fullWidth?: boolean;
  item: BottomActionBarProps;
}> = ({ cta, onPrimaryCtaClick, fullWidth = false, item }) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onPrimaryCtaClick?.(e, item);
  };

  return (
    <div className={cn(actionButtonWrapperVariants({ fullWidth }))}>
      <Button
        cta={{
          text: cta.text,
          variant: "primary",
          size: "large",
          leadingIcon: cta.leadingIcon,
          trailingIcon: cta.trailingIcon,
        }}
        disabled={cta.disabled}
        isLoading={cta.isLoading}
        loadingText={cta.loadingText}
        onClick={handleClick}
      />
    </div>
  );
};

const BottomActionBar: React.FC<BottomActionBarProps> = (props) => {
  const {
    discountedPrice,
    originalPrice,
    label,
    tag,
    widgetHeader,
    cta,
    infoStrip,
    layout = discountedPrice !== undefined || label !== undefined
      ? "price-and-action"
      : "action-only",
    sticky = false,
    onPrimaryCtaClick,
  } = props;

  const hasContentData = discountedPrice !== undefined || label !== undefined;

  return (
    <div
      className={cn(containerVariants({ sticky }))}
      role="complementary"
      aria-label="Bottom action bar"
    >
      <div className={cn(barRowVariants({ layout }))}>
        {hasContentData && layout === "price-and-action" && (
          <PriceSection
            discountedPrice={discountedPrice}
            originalPrice={originalPrice}
            label={label}
            tag={tag}
            widgetHeader={widgetHeader}
          />
        )}

        <ActionButtonComponent
          cta={cta}
          onPrimaryCtaClick={onPrimaryCtaClick}
          fullWidth={layout === "action-only"}
          item={props}
        />
      </div>

      {infoStrip && (
        <div
          className={cn(
            "flex items-center gap-60 px-120 pt-80 pb-60 w-full",
            infoStrip.alignment === "center" && "justify-center",
            infoStrip.alignment === "right" && "justify-end",
          )}
          data-testid="bottom-action-bar-info-strip"
        >
          {infoStrip.icon && (
            <span
              className={cn(
                "icon",
                `icon-${infoStrip.icon}`,
                infoStrip.icon,
                "shrink-0 text-base leading-none",
              )}
              style={
                infoStrip.iconColor ? { color: infoStrip.iconColor } : undefined
              }
              data-testid="bottom-action-bar-info-strip-icon"
            />
          )}
          <span
            className="text-fs-110 font-normal"
            style={
              infoStrip.title.color
                ? { color: infoStrip.title.color }
                : undefined
            }
            data-testid="bottom-action-bar-info-strip-text"
          >
            {infoStrip.title.text}
          </span>
        </div>
      )}
    </div>
  );
};

export default BottomActionBar;
