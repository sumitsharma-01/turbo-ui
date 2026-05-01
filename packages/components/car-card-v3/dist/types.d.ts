export interface ImageData {
    url: string;
    alt?: string;
}
export interface IconData {
    name: string;
    color?: string;
}
export interface USP {
    text: string;
    color: string;
    icon: IconData;
    bgColor?: string[];
}
export interface AssuranceTextItem {
    color: string;
    text: string;
    strikeThrough?: boolean;
    bold?: boolean;
    italic?: boolean;
}
export interface AssuranceSubItem {
    icon: IconData;
    text: string;
    color?: string;
}
export interface Assurance {
    bgColor?: string[];
    image?: ImageData;
    separatorIcon?: IconData;
    items?: AssuranceTextItem[];
    subItems?: AssuranceSubItem[];
    isClickable?: boolean;
}
export interface CarInfoBadge {
    text: string;
    variant?: string;
    stroke?: boolean;
}
export interface DiscountTextItem {
    color?: string;
    text: string;
    strikeThrough?: boolean;
    bold?: boolean;
    underline?: boolean;
}
export interface DiscountData {
    items?: DiscountTextItem[];
}
export interface EmiDetails {
    displayText: string;
}
export interface LocationData {
    displayText?: string;
    hubName?: string;
    distance?: string;
    icon?: IconData;
}
export interface ListingPrice {
    display: string;
}
export interface ListingImage {
    url: string;
    alt?: string;
}
export interface CarouselImage {
    url: string;
    alt?: string;
}
export interface CarTag {
    displayText: string;
    variant?: string;
    icon?: string;
}
export interface CTARedirection {
    action: string;
    data: {
        url: string;
    };
    ga?: {
        eventAction: string;
        eventCategory: string;
    };
}
export interface CTAButton {
    text: string;
    size?: string;
    variant?: string;
    redirection?: CTARedirection;
    disabled?: boolean;
    icon?: IconData;
}
export interface BusinessTag {
    key?: string;
    media: ImageData;
}
export type CarCardV3Layout = "card" | "list";
export type CarCardV3Size = "small" | "medium" | "large";
export interface CarCardV3Props {
    isLoading?: boolean;
    layout?: CarCardV3Layout;
    cardSize?: CarCardV3Size;
    title: string;
    subtitle?: string;
    listingPrice: ListingPrice;
    listingImage: ListingImage;
    carouselImages?: CarouselImage[];
    carInfoBadges?: CarInfoBadge[];
    carTag?: CarTag;
    businessTag?: BusinessTag;
    carCategory?: ImageData;
    usp?: USP;
    discountData?: DiscountData;
    emiDetails?: EmiDetails;
    isEmiPrimary?: boolean;
    location?: LocationData;
    assurance?: Assurance;
    platformImage?: ImageData;
    cta?: CTAButton[];
    isWishlisted?: boolean;
    showWishlistIcon?: boolean;
    faded?: boolean;
    deepLinkUrl?: string;
    onWishlistClick?: () => void;
    onCardClick?: (e?: React.MouseEvent<HTMLElement>) => void;
    onEmiClick?: () => void;
    onAssuranceClick?: (assurance: Assurance) => void;
    onBusinessTagClick?: (businessTag: BusinessTag) => void;
    onCtaClick?: (cta: CTAButton, index: number) => void;
    onDiscountDataClick?: (e: React.MouseEvent<HTMLSpanElement>, item: DiscountTextItem) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    carImageProps?: React.ImgHTMLAttributes<HTMLImageElement>;
    theme?: "light" | "dark";
}
//# sourceMappingURL=types.d.ts.map