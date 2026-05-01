import React from "react";
import { cn } from "@/utils/cn";
import LinkButton from "@cspl/link-button";
import { Actions } from "@/utils/action";
import type { FilterHeaderProps } from "./types";
import {
  containerVariants,
  headerRowVariants,
  headingVariants,
  subheadingVariants,
  linkButtonWrapperVariants,
} from "./styles";

const FilterHeader: React.FC<FilterHeaderProps> = ({
  title,
  subTitle,
  cta,
  className,
}) => {
  return (
    <div
      className={cn(containerVariants(), className)}
      data-testid="filter-header"
    >
      <div className={cn(headerRowVariants())}>
        <h5
          className={cn(headingVariants())}
          data-testid="filter-header-heading"
        >
          {title.text}
        </h5>
        {cta && (
          <div className={cn(linkButtonWrapperVariants())}>
            <LinkButton
              {...cta}
              onLinkClick={cta.onClick}
              widgetHeader={{
                cta: {
                  text: cta.text,
                  leadingIcon: cta.leadingIcon,
                  trailingIcon: cta.trailingIcon,
                  redirection: cta.url
                    ? {
                        action: Actions.DEEP_LINK,
                        data: { url: cta.url, target: cta.target },
                      }
                    : undefined,
                },
              }}
            />
          </div>
        )}
      </div>
      {subTitle && (
        <p
          className={cn(subheadingVariants())}
          data-testid="filter-header-subheading"
        >
          {subTitle.text}
        </p>
      )}
    </div>
  );
};

// Default export
export default FilterHeader;

// Named exports
export { FilterHeader };

// Export types
export type { FilterHeaderProps } from "./types";
