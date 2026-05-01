import React from "react";
import type { CardPillProps } from "@cspl/card-pill";
export interface HeartIconProps {
    isWishlisted: boolean;
    className?: string;
}
export interface CarSpecification {
    label: string;
}
export interface CarStatus extends CardPillProps {
    text: string;
}
export interface ListingImage {
    url?: string;
    uri?: string;
    bgRemovedUri?: string;
    alt?: string;
    loading?: string;
}
export interface Odometer {
    value?: number;
    display?: string;
}
export interface EmiDetails {
    displayText?: string;
    notAvailableText?: string;
    emiStartingValue?: number;
    tenure?: number;
}
export interface Address {
    locality?: string;
    icon?: string;
}
export interface BusinessTag {
    label: string;
    subCategory?: {
        key: string;
        color?: string;
        display?: string;
    };
    icon?: string;
    color?: string;
    display?: string;
    darkBgColor?: string;
}
export interface DiscountData {
    discount: number;
    discountText: string;
}
export interface CarTag {
    key: string;
    displayText: string;
    badgeVariantV2: string;
    badgeType: string;
    iconUrl: string;
    tagUrl: string;
}
export interface CarCardProps {
    appointmentId: string;
    year: string | number;
    carName: string;
    variant: string;
    distance?: string;
    odometer?: string | Odometer;
    ownership: string | number;
    fuelType: string;
    cityRto?: string;
    listingPrice: string | number;
    originalPrice?: string | number;
    discountData?: DiscountData;
    emiDetails?: EmiDetails;
    address?: Address;
    businessTag?: BusinessTag;
    listingImage: ListingImage;
    carTag?: CarTag;
    wishlisted?: boolean;
    onWishlist?: (appointmentId: string, isWishlisted: boolean) => void;
    onCardClick?: (e: React.MouseEvent<HTMLAnchorElement>, appointmentId: string) => void;
    cdpRelativeUrl?: string;
    cdpBaseUrl?: string;
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    theme?: "light" | "dark";
}
//# sourceMappingURL=types.d.ts.map