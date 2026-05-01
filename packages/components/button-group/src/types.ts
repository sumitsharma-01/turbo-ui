import type { ButtonCTA } from "@cspl/button";
import type { LinkButtonProps } from "@cspl/link-button";
import type React from "react";

export type ButtonGroupDirection = "vertical" | "horizontal";
export type ButtonGroupSize = "small" | "medium" | "large";
export type ButtonGroupCombination = "primary-secondary" | "primary-link";

export interface ButtonGroupLinkCta {
  text: string;
  leadingIcon?: string;
  trailingIcon?: string;
  redirection?: unknown;
}

export interface ButtonGroupProps {
  primaryCta: ButtonCTA;
  secondaryCta?: ButtonCTA;
  linkCta?: ButtonGroupLinkCta;
  contextualLabel?: string;
  direction?: ButtonGroupDirection;
  size?: ButtonGroupSize;
  combination?: ButtonGroupCombination;
  className?: string;
  primaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  secondaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  linkCtaClick?: LinkButtonProps["onLinkClick"];
}
