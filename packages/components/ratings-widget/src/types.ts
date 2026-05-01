/* istanbul ignore file */
import React from "react";
import type { WidgetHeader } from "@/utils/widget-header";

export type RatingInputType = "5Rating" | "2Rating" | "3Rating" | "10Rating";

export type RatingType = RatingInputType;

export type RatingOption = {
  label: string;
  icon?: string;
  caption?: string;
  isNested?: boolean;
  nested?: RatingOption[];
  chipTheme?: "Red" | "Yellow" | "Green" | "Neutral" | "Outline";
};

export type RatingInput = {
  inputType: RatingInputType;
  title?: string;
  helperText?: string;
  scale?: number;
  // New format: start/end numbers
  positiveStart?: number;
  positiveEnd?: number;
  negativeStart?: number;
  negativeEnd?: number;
  neutralStart?: number;
  neutralEnd?: number;
  // Legacy format: arrays (for backward compatibility)
  positive?: number[];
  negative?: number[];
  neutral?: number[];
  options?: RatingOption[];
};

export type RatingConfiguration = {
  theme?: "light" | "dark";
  backgroundColor?: string;
  addExtraPadding?: boolean;
  isRequired?: boolean;
};

export type CTARedirection = {
  action: "API_SUBMIT" | string;
  data?: {
    endpoint?: string;
    [key: string]: unknown;
  };
};

export type RatingCTA = {
  type?: "PRIMARY" | string;
  text: string;
  redirection?: CTARedirection;
};

export type RatingsWidgetContractData = {
  widgetHeader?: {
    title?: string;
  };
  configuration?: RatingConfiguration;
  ratingInput: RatingInput;
  cta?: RatingCTA;
};

export type RatingsWidgetContract = {
  key: string;
  type: "RATINGS";
  data: RatingsWidgetContractData;
};

export interface RatingsWidgetProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  widgetHeader?: WidgetHeader;
  configuration?: RatingConfiguration;
  ratingInput: RatingInput;
  cta?: RatingCTA;
  onRatingChange?: (
    value: number | string,
    ratingType: RatingType,
    option?: RatingOption,
  ) => void;
  onSubmit?: (selectedRating?: number | string) => void;
}
