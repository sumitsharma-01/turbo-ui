import React from "react";
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import { popoverFooterVariants } from "./styles";
import type { PopoverFooterProps } from "./types";

/**
 * PopoverFooter - Footer section of the Popover component
 *
 * Features:
 * - One or two buttons (primary and optional secondary)
 * - Horizontal or vertical button stack
 * - Single button takes 100% width
 */
export const PopoverFooter: React.FC<PopoverFooterProps> = ({
  primaryButton,
  secondaryButton,
  buttonStack = "horizontal",
  className,
}) => {
  const hasBothButtons = !!(primaryButton && secondaryButton);
  const singleButton = !hasBothButtons;

  // Don't render if no buttons provided
  if (!primaryButton && !secondaryButton) {
    return null;
  }

  return (
    <div
      className={cn(
        popoverFooterVariants({ buttonStack, singleButton }),
        className,
      )}
      data-testid="popover-footer"
    >
      {primaryButton && (
        <div className={singleButton ? "w-full" : "flex-1"}>
          <Button
            onClick={primaryButton.onClick}
            cta={{
              text: primaryButton.text,
              variant: "primary",
              size: "large",
            }}
            data-testid={primaryButton.testId || "popover-primary-button"}
          />
        </div>
      )}
      {secondaryButton && (
        <div className="flex-1">
          <Button
            onClick={secondaryButton.onClick}
            cta={{
              text: secondaryButton.text,
              variant: "secondary",
              size: "large",
            }}
            data-testid={secondaryButton.testId || "popover-secondary-button"}
          />
        </div>
      )}
    </div>
  );
};

export default PopoverFooter;
