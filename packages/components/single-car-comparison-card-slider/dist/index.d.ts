import { type Mode } from "@/utils/mode";
import React from "react";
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
    title: string;
    description: string;
    image: {
        aspectRatio?: number;
        aspectRatioValue?: string;
        imageUrl?: string;
        altText?: string;
    };
    comparison: {
        title: string;
        price: string;
    };
    cardContent: Array<{
        title: string;
        finalPrice: {
            icon?: string;
            color?: string;
            value: string;
        };
        values: Array<{
            title: string;
            value: string;
        }>;
        type?: "bad" | "good";
    }>;
    backgroundGradientColors?: string[];
    redirection: Redirection;
}
export interface WidgetHeader {
    title: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface SingleCarComparisonCardSliderConfiguration {
    aspectRatioValue: string | number | "auto";
    aspectRatio: string | number | "auto";
    theme: Mode;
    backgroundColor: string;
    autoPlay: boolean;
    autoPlayInterval: number;
    addExtraPadding: boolean;
}
export interface SingleCarComparisonCardSliderProps {
    cardList: CardItem[];
    configuration: SingleCarComparisonCardSliderConfiguration;
    cta?: CTA;
    widgetHeader?: WidgetHeader;
    slideWidth?: string;
    onView?: (card: CardItem, index: number) => void;
    onItemClick?: (e: React.MouseEvent, card: CardItem, index: number) => void;
    onPrimaryCTAClick?: () => void;
    className?: string;
}
declare const SingleCarComparisonCardSlider: React.FC<SingleCarComparisonCardSliderProps>;
export default SingleCarComparisonCardSlider;
//# sourceMappingURL=index.d.ts.map