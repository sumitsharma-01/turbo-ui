import React from "react";
import { cn } from "@/utils/cn";
import Button, { type ButtonCTA } from "@cspl/button";
import type { AddressDetailCardProps } from "./types";
import {
  addressDetailCardClass,
  addressContainerClass,
  addressInfoClass,
  iconContainerClass,
  iconClass,
  textContainerClass,
  titleClass,
  addressTextClass,
  headerStripClass,
  headerStripIconClass,
  headerStripTextClass,
} from "./styles";

const AddressDetailCard: React.FC<AddressDetailCardProps> = ({
  title,
  subTitle,
  description,
  icon,
  secondaryCta,
  cta,
  strip,
  onActionButtonClick,
  onCtaButtonClick,
}) => {
  const handleActionButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation(); // Prevent card click when button is clicked
    if (onActionButtonClick) {
      onActionButtonClick(event);
    }
  };

  const handleCtaButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation(); // Prevent card click when button is clicked
    if (onCtaButtonClick) {
      onCtaButtonClick(event);
    }
  };

  const iconClasses = icon
    ? cn(
        "icon",
        icon.includes("icon-") ? icon : `icon-${icon}`,
        icon,
        iconClass,
      )
    : undefined;

  const headerStripIcon = strip?.icon;

  // Provide default CTA values for backward compatibility
  const defaultSecondaryCta: ButtonCTA = {
    text: "Change",
    variant: "secondary",
    size: "small",
  };

  const defaultCta: ButtonCTA = {
    text: "Enter complete address",
    variant: "primary",
    size: "large",
  };

  const resolvedSecondaryCta = secondaryCta || defaultSecondaryCta;
  const resolvedCta = cta || defaultCta;

  return (
    <div className={cn(addressDetailCardClass)}>
      {/* Header Strip */}
      {strip && (
        <div
          className={cn(headerStripClass, headerStripIcon && "gap-2")}
          style={{ backgroundColor: strip.backgroundColor }}
        >
          {headerStripIcon && (
            <span className={cn(headerStripIcon, headerStripIconClass)} />
          )}
          <span className={headerStripTextClass}>{strip.text}</span>
        </div>
      )}

      {/* Address Info Section */}
      <div className={addressContainerClass}>
        <div className={addressInfoClass}>
          {icon && (
            <div className={iconContainerClass}>
              <span className={iconClasses} />
            </div>
          )}

          <div className={textContainerClass}>
            <div className={titleClass}>{title}</div>
            <p className={addressTextClass}>
              <span className="line-clamp-2">{subTitle}</span>
              {description && (
                <span className="line-clamp-1">{description}</span>
              )}
            </p>
          </div>
        </div>

        <div>
          <Button
            cta={resolvedSecondaryCta}
            onClick={handleActionButtonClick}
          />
        </div>
      </div>

      {/* Primary CTA Button */}
      <div className="mt-120 w-full px-120 py-120">
        <Button cta={resolvedCta} onClick={handleCtaButtonClick} />
      </div>
    </div>
  );
};

export default AddressDetailCard;
