import { type Mode } from "@/utils/mode";
import React from "react";
import { type CardContentItem, type Savings } from "@cspl/multi-comparision-card";
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface CTA {
    text: string;
    size?: "large" | "medium" | "small" | "xsmall";
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    redirection: Redirection;
}
export interface CardItem {
    id: string;
    cardContent: CardContentItem[];
    savings: Savings;
    backgroundGradientColors?: string[];
}
export interface WidgetHeader {
    title: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface MultiComparisonCardSliderConfiguration {
    aspectRatioValue: string | number | "auto";
    aspectRatio: string | number | "auto";
    theme: Mode;
    backgroundColor: string;
    autoPlay: boolean;
    autoPlayInterval: number;
    addExtraPadding: boolean;
}
export interface MultiComparisonCardSliderProps {
    cardList: CardItem[];
    configuration: MultiComparisonCardSliderConfiguration;
    cta?: CTA;
    widgetHeader?: WidgetHeader;
    slideWidth?: string;
    onView?: (card: CardItem, index: number) => void;
    onItemClick?: (e: React.MouseEvent, card: CardItem, index: number) => void;
    onPrimaryCTAClick?: () => void;
    className?: string;
}
declare const MultiComparisonCardSlider: React.FC<MultiComparisonCardSliderProps>;
export default MultiComparisonCardSlider;
//# sourceMappingURL=index.d.ts.map