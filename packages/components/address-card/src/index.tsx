import React from "react";
import { cn } from "@/utils/cn";
import type { AddressCardProps, IconProps } from "./types";
import {
  addressCardClass,
  addressCardContentClass,
  addressCardMainClass,
  addressCardIconContainerClass,
  addressCardTextContainerClass,
  addressCardTitleClass,
  addressCardSubtitleClass,
  addressCardAddressClass,
  addressCardRightIconClass,
  leftIconClass,
  rightIconClass,
} from "./styles";

const Icon: React.FC<IconProps> = ({ icon, iconType = "left" }) => {
  /* istanbul ignore next */
  if (!icon) return null;

  const iconClass = iconType === "left" ? leftIconClass : rightIconClass;

  const iconClasses = cn(
    "icon",
    icon.includes("icon-") ? icon : `icon-${icon}`,
    icon,
    iconClass,
  );

  return <span className={iconClasses} />;
};

const AddressCard: React.FC<AddressCardProps> = ({
  id,
  title,
  leftIconText,
  subTitle,
  onClick,
  leftIcon = "map-outline",
  rightIcon = "chevron-right-outline",
}) => {
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    //istanbul ignore next
    if (onClick) {
      const item: AddressCardProps = {
        id,
        title,
        leftIconText,
        subTitle,
        leftIcon,
        rightIcon,
      };
      onClick(event, item);
    }
  };
  const content = (
    <div className={addressCardContentClass}>
      <div className={addressCardMainClass}>
        <div className={addressCardIconContainerClass}>
          {leftIcon && <Icon icon={leftIcon} iconType="left" />}
          {leftIconText && (
            <p className={addressCardSubtitleClass}>{leftIconText}</p>
          )}
        </div>

        <div className={addressCardTextContainerClass}>
          <h3 className={addressCardTitleClass}>{title}</h3>
          {subTitle && <p className={addressCardAddressClass}>{subTitle}</p>}
        </div>
      </div>

      {rightIcon && (
        <div className={addressCardRightIconClass}>
          <Icon icon={rightIcon} iconType="right" />
        </div>
      )}
    </div>
  );

  return (
    <div className={addressCardClass} onClick={handleClick}>
      {content}
    </div>
  );
};

export { Icon };
export default AddressCard;

// Export types for external use
export type { AddressCardProps, IconProps } from "./types";
