/* istanbul ignore file */
import React from "react";

export type BadgeVariant =
  | "neutral"
  | "information"
  | "feature"
  | "success"
  | "warning"
  | "error"
  | "sky-surge"
  | "drive-pink";

export type BadgeSize = "2xs" | "xs" | "md";

export type BadgeBorderRadius = "none" | "curve" | "full";

export type BadgeAppearance = "subtle" | "solid" | "stroke";

export interface BadgeProps {
  text: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  variant?: BadgeVariant;
  appearance?: BadgeAppearance;
  size?: BadgeSize;
  borderRadius?: BadgeBorderRadius;
}
