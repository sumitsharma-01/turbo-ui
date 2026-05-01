import React from "react";
import { Button } from "@cspl/button";
import { cn } from "@/utils/cn";
import { fixedActionBarVariants } from "./styles";
import type { FixedActionBarProps } from "./types";

const FixedActionBar: React.FC<FixedActionBarProps> = ({
  primaryCta,
  secondaryCta,
  primaryCtaClick,
  secondaryCtaClick,
}) => {
  return (
    <div className={cn(fixedActionBarVariants())}>
      {primaryCta.text && (
        <Button
          cta={{
            ...primaryCta,
            variant: primaryCta.variant || "primary",
            size: primaryCta.size || "large",
          }}
          onClick={primaryCtaClick}
          {...primaryCta}
        />
      )}
      {secondaryCta.text && (
        <Button
          cta={{
            ...secondaryCta,
            variant: secondaryCta.variant || "secondary",
            size: secondaryCta.size || "large",
          }}
          onClick={secondaryCtaClick}
          {...secondaryCta}
        />
      )}
    </div>
  );
};

export { FixedActionBar };
export type { FixedActionBarProps };
export default FixedActionBar;
