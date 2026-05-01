import type { CarCardV4Props, CarCardV4Size } from "@cspl/car-card-v4";
import type { ShowroomCardProps } from "@cspl/showroom-card";
import type { BlogCardProps } from "@cspl/blog-card";
import type { TestimonialItem } from "@cspl/testimonial";
import type { VideoCardProps } from "@cspl/video-card";
import type { FeedbackCardProperties } from "@cspl/feedback-card";
import type React from "react";
import type { ReactNode } from "react";
export declare enum CardTypeEnum {
    Car = "car",
    Showroom = "showroom",
    Video = "video",
    Testimonial = "testimonial",
    Blog = "blog",
    FeedbackCard = "feedbackCard"
}
export type DynamicTabbedCardSliderCarItem = CarCardV4Props & {
    id?: string;
    appointmentId?: string;
    cardType?: CardTypeEnum.Car;
};
export type DynamicTabbedCardSliderShowroomItem = ShowroomCardProps & {
    cardType?: CardTypeEnum.Showroom;
};
export type DynamicTabbedCardSliderVideoItem = VideoCardProps & {
    id?: string;
    cardType?: CardTypeEnum.Video;
};
export type DynamicTabbedCardSliderTestimonialItem = TestimonialItem & {
    cardType?: CardTypeEnum.Testimonial;
};
export type DynamicTabbedCardSliderBlogItem = BlogCardProps & {
    id: string;
    cardType: CardTypeEnum.Blog;
};
export type DynamicTabbedCardSliderFeedbackCardItem = {
    id?: string;
    cardType?: CardTypeEnum.FeedbackCard;
    properties?: FeedbackCardProperties;
    aspectRatio?: string;
};
export type DynamicTabbedCardSliderItem = DynamicTabbedCardSliderCarItem | DynamicTabbedCardSliderShowroomItem | DynamicTabbedCardSliderVideoItem | DynamicTabbedCardSliderTestimonialItem | DynamicTabbedCardSliderBlogItem | DynamicTabbedCardSliderFeedbackCardItem;
export interface Media {
    type: "image" | "video";
    url: string;
    alt?: string;
}
export interface DynamicTab<T extends DynamicTabbedCardSliderItem> {
    id: string;
    key?: string;
    text?: string;
    items?: T[];
    media?: Media;
}
export interface DynamicTabbedCardSliderHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: {
        text: string;
    };
}
export interface DynamicTabbedCardSliderCTA {
    text: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
}
export interface DynamicTabbedCardSliderConfiguration {
    theme?: "light" | "dark" | string;
    backgroundColor?: string;
    cardsPerView?: number;
    gap?: number;
    addExtraPadding?: boolean;
    aspectRatio?: string;
    aspectRatioValue?: string;
    widthRatio?: number;
    showControls?: boolean;
    cardSize?: CarCardV4Size;
    showSideNavigation?: boolean;
}
export interface DynamicTabbedCardSliderDataProps<T extends DynamicTabbedCardSliderItem> {
    widgetHeader?: DynamicTabbedCardSliderHeader;
    tabs: DynamicTab<T>[];
    cta?: DynamicTabbedCardSliderCTA;
    isSeo?: boolean;
    configuration?: DynamicTabbedCardSliderConfiguration;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: DynamicTabbedCardSliderItem) => void;
    onPrimaryCtaClick?: () => void;
    onChipClick?: (chipIdentifier: string, tab: DynamicTab<DynamicTabbedCardSliderItem>) => void;
    onView?: (item: DynamicTabbedCardSliderItem, index: number) => void;
    themeType?: "default" | "custom";
}
export interface DynamicVideoSliderProps extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderVideoItem> {
    type: CardTypeEnum.Video;
    thumbnailIcon?: ReactNode;
    onFullScreenView?: (item: DynamicTabbedCardSliderVideoItem) => void;
    onWatch?: (item: DynamicTabbedCardSliderVideoItem, lengthWatched: number) => void;
}
export interface DynamicShowroomSliderProps extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderShowroomItem> {
    type: CardTypeEnum.Showroom;
    onShowroomPrimaryCtaClick?: (e: React.MouseEvent, item: DynamicTabbedCardSliderShowroomItem) => void;
    onShowroomSecondaryCtaClick?: (e: React.MouseEvent, item: DynamicTabbedCardSliderShowroomItem) => void;
    onShowroomTertiaryCtaClick?: (e: React.MouseEvent, item: DynamicTabbedCardSliderShowroomItem) => void;
}
export interface DynamicTestimonialSliderProps extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderTestimonialItem> {
    type: CardTypeEnum.Testimonial;
    showInitials?: boolean;
}
export interface DynamicBlogSliderProps extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderBlogItem> {
    type: CardTypeEnum.Blog;
    onBlogIconClick?: (e: React.MouseEvent<HTMLDivElement>, item: DynamicTabbedCardSliderBlogItem) => void;
    onBlogVideoPlay?: (item: DynamicTabbedCardSliderBlogItem) => void;
    size: BlogCardProps["size"];
}
export interface DynamicCarSliderProps extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderCarItem> {
    type: CardTypeEnum.Car;
    onWishlist?: (carData: DynamicTabbedCardSliderCarItem) => void;
    isWishlistedCar?: (itemKey: string) => boolean;
}
export interface DynamicFeedbackCardSliderProps extends DynamicTabbedCardSliderDataProps<DynamicTabbedCardSliderFeedbackCardItem> {
    type: CardTypeEnum.FeedbackCard;
    showDivider?: boolean;
    cardClassName?: string;
    onBodyToggle?: (isExpanded: boolean, item: DynamicTabbedCardSliderFeedbackCardItem) => void;
}
export type DynamicTabbedCardSliderProps = DynamicCarSliderProps | DynamicShowroomSliderProps | DynamicVideoSliderProps | DynamicTestimonialSliderProps | DynamicBlogSliderProps | DynamicFeedbackCardSliderProps;
//# sourceMappingURL=types.d.ts.map