/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import {
  containerVariants,
  labelVariants,
  requiredAsteriskVariants,
  infoIconVariants,
  iconWrapperVariants,
} from "./styles";
import type { FieldLabelProps } from "./types";

const FieldLabel: React.FC<FieldLabelProps> = ({
  label,
  isRequired = false,
  isDisabled = false,
  info,
  className,
  theme = "light",
}) => {
  if (!label) {
    return null;
  }

  const mode: Mode = theme === Modes.Dark ? Modes.Dark : Modes.Light;

  const infoIconProps = info?.onClick
    ? { onClick: () => info.onClick?.() }
    : {};

  return (
    <div
      className={cn(containerVariants(), className)}
      data-testid="field-label-container"
    >
      <div className={labelVariants({ disabled: isDisabled, mode })}>
        <span title={label}>
          {label}
          {isRequired === true && (
            <span
              aria-hidden
              className={cn(requiredAsteriskVariants())}
              data-testid="field-label-required"
            >
              *
            </span>
          )}
        </span>
      </div>
      {info && (
        <div
          className={cn(iconWrapperVariants())}
          title={info.detail}
          data-testid="field-label-info"
          {...infoIconProps}
        >
          <i
            className={cn(
              info.icon?.trim() || "info-filled",
              infoIconVariants(),
            )}
          />
        </div>
      )}
    </div>
  );
};

export default FieldLabel;
export { FieldLabel };
