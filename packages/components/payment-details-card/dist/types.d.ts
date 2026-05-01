import type { BadgeProps } from "@cspl/badge";
export interface MediaProps {
    url: string;
    alt?: string;
    lazy?: boolean;
}
export interface CTA {
    text?: string;
    redirection?: unknown;
}
export interface WidgetHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface BreakupItem {
    label?: string;
    value?: string;
    badge?: BadgeProps;
    state?: "success" | "warning";
}
export interface BreakupSection {
    key?: string;
    list?: BreakupItem[];
}
export interface StripProps {
    text: string;
    icon?: string;
    color?: string;
    background?: string;
}
export interface PaymentDetailsCardProps {
    breakupSection?: BreakupSection[];
    heading?: string;
    breakupTotal?: BreakupItem;
    borderColor?: string;
    widgetHeader?: WidgetHeader;
    strip?: StripProps;
    /** Whether to show box shadow. Defaults to true */
    showShadow?: boolean;
}
//# sourceMappingURL=types.d.ts.map