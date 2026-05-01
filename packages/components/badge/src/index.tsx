import React from "react";
import { cn } from "@/utils/cn";
import type { BadgeProps } from "./types";
import {
  badgeClass,
  iconClass,
  textClass,
  getToneAppearanceClasses,
} from "./styles";

const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "information",
  appearance = "subtle",
  size = "xs",
  borderRadius = "curve",
  leadingIcon,
  trailingIcon,
}) => {
  return (
    <div
      className={cn(
        badgeClass({ size, borderRadius }),
        getToneAppearanceClasses(variant, appearance),
      )}
    >
      {leadingIcon && (
        <div className={iconClass({ size })}>
          {React.cloneElement(leadingIcon as React.ReactElement, {
            className: cn(
              "w-full h-full",
              (leadingIcon as React.ReactElement)?.props?.className,
            ),
          })}
        </div>
      )}
      <span className={textClass({ size })}>{text}</span>
      {trailingIcon && (
        <div className={iconClass({ size })}>
          {React.cloneElement(trailingIcon as React.ReactElement, {
            className: cn(
              "w-full h-full",
              (trailingIcon as React.ReactElement)?.props?.className,
            ),
          })}
        </div>
      )}
    </div>
  );
};

export default Badge;

export type {
  BadgeVariant,
  BadgeAppearance,
  BadgeSize,
  BadgeBorderRadius,
  BadgeProps,
} from "./types";
