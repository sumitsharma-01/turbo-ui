import React from "react";
import { type BadgeAppearance, type BadgeVariant } from "@cspl/badge";
export interface Tag {
    text: string;
    properties?: {
        characterLimit?: number;
        variant?: BadgeVariant;
        appearance?: BadgeAppearance;
    };
}
export interface CTA {
    text: string;
    disabled?: boolean;
    isLoading?: boolean;
    loadingText?: string;
    leadingIcon?: string;
    trailingIcon?: string;
}
export interface WidgetHeader {
    title: string;
}
export interface InfoStrip {
    icon?: string;
    iconColor?: string;
    alignment?: "left" | "center" | "right";
    title: {
        text: string;
        color?: string;
        variant?: string;
    };
}
export interface BottomActionBarProps {
    /** Discounted/final price amount (takes priority over label) */
    discountedPrice?: string | number;
    /** Original price (shown with strikethrough) */
    originalPrice?: string | number;
    /** Label text to display (shown only if discountedPrice is not present) */
    label?: string;
    /** Tag configuration */
    tag?: Tag;
    /** Widget header for the price section - defaults to { title: "Total amount" } */
    widgetHeader?: WidgetHeader;
    /** CTA button configuration */
    cta: CTA;
    /** Info strip shown above the action bar */
    infoStrip?: InfoStrip;
    /** Layout variant for different scenarios */
    layout?: "price-and-action" | "action-only";
    /** Sticky positioning */
    sticky?: boolean;
    /** Event handler for primary CTA click event*/
    onPrimaryCtaClick?: (e: React.MouseEvent<HTMLButtonElement>, item: BottomActionBarProps) => void;
}
declare const BottomActionBar: React.FC<BottomActionBarProps>;
export default BottomActionBar;
//# sourceMappingURL=index.d.ts.map