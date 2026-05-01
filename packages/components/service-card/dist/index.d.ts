import React from "react";
import { type BadgeProps } from "@cspl/badge";
import type { WidgetHeader } from "@/utils/widget-header";
import type { IconButtonProps } from "@cspl/icon-button";
type PointerItem = {
    tag?: BadgeProps;
    title?: string;
    icon?: string;
    iconUrl?: string;
    meta?: {
        titleStrike?: boolean;
    };
};
export interface MediaProps {
    url: string;
    alt?: string;
    lazy?: boolean;
}
export interface CornerBadgeProps {
    aspectRatio?: number;
    badgeUrl?: string;
    width?: number;
}
export interface OfferTagProps {
    text: string;
}
export interface OfferProps {
    price: string;
    strikeThroughPrice?: boolean;
    tag?: OfferTagProps;
}
export interface ServiceCardProps {
    variant?: "default" | "pointer";
    title: string;
    subTitle?: string;
    description?: string;
    strip?: {
        media: MediaProps;
        text: string;
        icon?: string;
        color?: string;
        button?: {
            icon?: string;
            theme?: IconButtonProps["theme"];
        };
    };
    bullets?: PointerItem[];
    leftBadge?: BadgeProps;
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    media?: MediaProps;
    bgMedia?: MediaProps;
    widgetHeader?: WidgetHeader;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    cornerBadge?: CornerBadgeProps;
    overlayImage?: MediaProps;
    offer?: OfferProps;
    shadow?: boolean;
    borderColor?: string;
}
declare const ServiceCard: React.FC<ServiceCardProps>;
export default ServiceCard;
//# sourceMappingURL=index.d.ts.map