import { cn } from "@/utils/cn";
import { Button } from "@cspl/button";
import LinkButton from "@cspl/link-button";
import React from "react";
import {
  buttonGroupVariants,
  buttonSlotVariants,
  contextualLabelVariants,
  primaryLinkStackVariants,
} from "./styles";
import type { ButtonGroupProps, ButtonGroupSize } from "./types";

const buttonSizeByGroupSize: Record<
  ButtonGroupSize,
  "small" | "medium" | "large"
> = {
  small: "small",
  medium: "medium",
  large: "large",
};

const linkSizeByGroupSize: Record<ButtonGroupSize, "sm"> = {
  small: "sm",
  medium: "sm",
  large: "sm",
};

const ButtonGroup: React.FC<ButtonGroupProps> = ({
  primaryCta,
  secondaryCta,
  linkCta,
  contextualLabel,
  direction = "vertical",
  size = "large",
  combination = "primary-secondary",
  className,
  primaryCtaClick,
  secondaryCtaClick,
  linkCtaClick,
}) => {
  const buttonSize = buttonSizeByGroupSize[size];

  if (!primaryCta?.text) {
    return null;
  }

  const renderPrimaryButton = () => (
    <div className={cn(buttonSlotVariants({ direction }))}>
      <Button
        cta={{
          ...primaryCta,
          variant: primaryCta.variant || "primary",
          size: primaryCta.size || buttonSize,
        }}
        onClick={primaryCtaClick}
      />
    </div>
  );

  const renderSecondaryButton = () =>
    secondaryCta?.text ? (
      <div className={cn(buttonSlotVariants({ direction }))}>
        <Button
          cta={{
            ...secondaryCta,
            variant: secondaryCta.variant || "secondary",
            size: secondaryCta.size || buttonSize,
          }}
          onClick={secondaryCtaClick}
        />
      </div>
    ) : null;

  const renderLinkButton = () =>
    linkCta?.text ? (
      <LinkButton
        size={linkSizeByGroupSize[size]}
        tone="brand"
        widgetHeader={{ cta: linkCta }}
        onLinkClick={linkCtaClick}
        className="justify-center"
      />
    ) : null;

  if (combination === "primary-link") {
    return (
      <div
        className={cn(
          primaryLinkStackVariants({ size }),
          direction === "horizontal" && "flex-row items-center gap-8",
          className,
        )}
      >
        {renderPrimaryButton()}
        {contextualLabel && (
          <p className={cn(contextualLabelVariants())}>{contextualLabel}</p>
        )}
        {renderLinkButton()}
      </div>
    );
  }

  return (
    <div className={cn(buttonGroupVariants({ direction }), className)}>
      {renderPrimaryButton()}
      {renderSecondaryButton()}
    </div>
  );
};

export { ButtonGroup };
export type {
  ButtonGroupCombination,
  ButtonGroupDirection,
  ButtonGroupLinkCta,
  ButtonGroupProps,
  ButtonGroupSize,
} from "./types";
export default ButtonGroup;
