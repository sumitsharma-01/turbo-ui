import type { TextConfig } from "@/utils/content-types";
import type { WidgetHeader } from "@/utils/widget-header";
import type React from "react";
export interface TippingWidgetRedirection {
    action?: string;
    data?: Record<string, unknown>;
}
export interface TippingWidgetMedia {
    name?: string;
    color?: string;
    url?: string;
    iconColor?: string;
}
export interface TippingWidgetRatingSection {
    title?: TextConfig;
    required?: boolean;
    maxRating?: number;
    rating?: number;
    redirection?: TippingWidgetRedirection;
}
export interface TippingWidgetChip {
    label: string;
    value: string;
    redirection?: TippingWidgetRedirection;
}
export interface TippingWidgetTipSection {
    media?: TippingWidgetMedia;
    title?: TextConfig;
    subtitle?: TextConfig;
    chips?: TippingWidgetChip[];
}
export interface TippingWidgetCta {
    text: string;
    rightIcon?: string;
    redirection?: TippingWidgetRedirection;
}
export interface TippingWidgetData {
    widgetHeader?: WidgetHeader;
    ratingSection?: TippingWidgetRatingSection;
    tipSection?: TippingWidgetTipSection;
    cta?: TippingWidgetCta;
}
export interface TippingWidgetContract {
    key: string;
    type: "TIPPING_CARD";
    data: TippingWidgetData;
}
export interface TippingWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    type?: "TIPPING_CARD";
    data?: TippingWidgetData;
    ratingSection?: TippingWidgetRatingSection;
    tipSection?: TippingWidgetTipSection;
    cta?: TippingWidgetCta;
    selectedRating?: number;
    selectedChipValue?: string;
    showCta?: boolean;
    onRatingClick?: (rating: number) => void;
    onChipClick?: (chip: TippingWidgetChip, index: number) => void;
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
//# sourceMappingURL=types.d.ts.map