import { type Mode } from "@/utils/mode";
import type { FeedbackCardProperties } from "@cspl/feedback-card";
import React from "react";
export interface CTA {
    text?: string;
    size?: "large" | "medium" | "small" | "xsmall";
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    leftIcon?: string;
    rightIcon?: string;
}
export interface WidgetHeader {
    title: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface FeedbackSliderItem {
    id?: string;
    properties?: FeedbackCardProperties;
    aspectRatio?: string;
}
export interface FeedbackSliderConfiguration {
    theme?: Mode;
    backgroundColor?: string;
    autoPlay?: boolean;
    autoPlayInterval?: number;
    addExtraPadding?: boolean;
    showDivider?: boolean;
}
export interface FeedbackSliderProps {
    widgetHeader?: WidgetHeader;
    configuration?: FeedbackSliderConfiguration;
    items?: FeedbackSliderItem[];
    cta?: CTA;
    onItemClick?: (e: React.MouseEvent, item: FeedbackSliderItem) => void;
    onPrimaryCTAClick?: (e: React.MouseEvent, cta: CTA) => void;
    onView?: (item: FeedbackSliderItem, index: number) => void;
    onBodyToggle?: (isExpanded: boolean, item: FeedbackSliderItem) => void;
    className?: string;
    theme?: Mode;
}
/**
 * FeedbackSliderCard - Wrapper for FeedbackCard inside carousel
 * Replicates TestimonialCard's structure exactly:
 * - Outer div with fixed height, border, padding
 * - FeedbackCard rendered inside without its own container styles
 */
export declare const FeedbackSliderCard: React.FC<{
    item: FeedbackSliderItem;
    theme?: Mode;
    showDivider?: boolean;
    onBodyToggle?: (isExpanded: boolean) => void;
}>;
declare const FeedbackSlider: React.FC<FeedbackSliderProps>;
export default FeedbackSlider;
export { FeedbackSlider };
export type { FeedbackCardProperties };
//# sourceMappingURL=index.d.ts.map