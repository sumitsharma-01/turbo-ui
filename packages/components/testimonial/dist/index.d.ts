import { type Mode } from "@/utils/mode";
import React from "react";
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface CTA {
    text?: string;
    size?: "large" | "medium" | "small" | "xsmall";
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
}
export interface WidgetHeader {
    title: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface Media {
    url?: string;
    type: "image";
    alt?: string;
}
export interface TestimonialItem {
    id?: string;
    text?: string;
    title?: string;
    subTitle?: {
        leftText: string;
        rightText: string;
    };
    rating?: {
        value: number;
        totalCount: number;
    };
    media?: Media;
    via?: string;
    aspectRatio?: string;
}
export interface TestimonialConfiguration {
    theme?: Mode;
    backgroundColor?: string;
    autoPlay: boolean;
    autoPlayInterval: number;
    addExtraPadding: boolean;
}
export interface TestimonialData {
    widgetHeader: WidgetHeader;
    configuration: TestimonialConfiguration;
    items: TestimonialItem[];
    cta: CTA;
}
export interface TestimonialContract {
    key: string;
    type: "TESTIMONIALS";
    data: TestimonialData;
    ga: Record<string, unknown>;
}
export interface TestimonialProps {
    widgetHeader: WidgetHeader;
    configuration: TestimonialConfiguration;
    items: TestimonialItem[];
    cta: CTA;
    onItemClick?: (e: React.MouseEvent, item: TestimonialItem) => void;
    onPrimaryCTAClick?: (e: React.MouseEvent, cta: CTA) => void;
    onView?: (item: TestimonialItem, index: number) => void;
    className?: string;
    theme?: Mode;
    showInitials?: boolean;
}
export declare const TestimonialCard: React.FC<{
    item: TestimonialItem;
    showInitials?: boolean;
    theme?: Mode;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    aspectRatio?: string;
}>;
declare const Testimonial: React.FC<TestimonialProps>;
export default Testimonial;
//# sourceMappingURL=index.d.ts.map