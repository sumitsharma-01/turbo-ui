import React from "react";
export interface Media {
    id: string;
    url: string;
    type: "image" | "video";
    alt: string;
    fallbackUrl: string;
}
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: {
        appRedirection?: string;
        url?: string;
    };
}
export interface CarOfTheDayCTA {
    text: string;
    redirection: Redirection;
}
export interface Configuration {
    aspectRatio: number;
    aspectRatioValue: string;
}
export interface SpecItem {
    title: string;
    subTitle: string;
}
export interface Price {
    value: string;
    textColor: string;
    bgMedia: Media;
}
export interface CarOfTheDayData {
    title: string;
    subTitle: string;
    items: SpecItem[];
    listingImage: Media;
    bgMedia: Media;
    price: Price;
    configuration: Configuration;
    viewCta: CarOfTheDayCTA;
}
export interface CarOfTheDayProps {
    /** Car title */
    title: string;
    /** Car subtitle */
    subTitle: string;
    /** Spec items array */
    items: SpecItem[];
    /** Car listing image */
    listingImage: Media;
    /** Background media */
    bgMedia: Media;
    /** Price information */
    price: Price;
    /** Component configuration */
    configuration: Configuration;
    /** Call to action */
    viewCta: CarOfTheDayCTA;
    /** Click handler for CTA */
    onViewCtaClick?: (e: React.MouseEvent, viewCta: CarOfTheDayCTA) => void;
    /** Additional CSS classes */
    className?: string;
}
export declare const CarHighlightBanner: ({ title, subTitle, items, listingImage, bgMedia, price, configuration, viewCta, onViewCtaClick, className, }: CarOfTheDayProps) => JSX.Element;
export default CarHighlightBanner;
//# sourceMappingURL=index.d.ts.map