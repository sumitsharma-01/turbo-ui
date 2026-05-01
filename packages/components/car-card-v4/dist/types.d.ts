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
    bgColor?: readonly string[];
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
    bgColor?: readonly string[];
    image?: ImageData;
    separatorIcon?: IconData;
    items?: readonly AssuranceTextItem[];
    subItems?: readonly AssuranceSubItem[];
    isClickable?: boolean;
}
export interface CarInfoBadge {
    text: string;
    variant?: string;
    stroke?: boolean;
    redirection?: CTARedirection;
}
export interface DiscountTextItem {
    color?: string;
    text: string;
    strikeThrough?: boolean;
    bold?: boolean;
    underline?: boolean;
    bgColor?: readonly string[];
}
export interface DiscountData {
    items?: readonly DiscountTextItem[];
}
export interface EmiDetails {
    displayText: string;
    icon?: string;
    subText?: string;
    frequency?: string;
}
export interface LocationData {
    text?: string;
    displayText?: string;
    hubName?: string;
    distance?: string;
    icon?: IconData;
}
export interface ListingPrice {
    price: {
        displayText: string;
    };
    strikeThrough?: {
        displayText: string;
    };
    icon?: string;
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
    bgColor?: readonly string[];
    label?: string;
    labelBgColor?: string;
    labelTextColor?: string;
}
export type CarCardV4Layout = "card" | "list";
export type CarCardV4Size = "small" | "medium" | "large";
export interface CarCardV4Props {
    isLoading?: boolean;
    layout?: CarCardV4Layout;
    cardSize?: CarCardV4Size;
    title: string;
    subtitle?: string | string[];
    listingPrice: ListingPrice;
    listingImage: ListingImage;
    carouselImages?: readonly CarouselImage[];
    carInfoBadges?: readonly CarInfoBadge[];
    carTag?: CarTag;
    businessTag?: BusinessTag;
    carCategory?: ImageData;
    usp?: USP;
    discountData?: DiscountData;
    emiDetails?: EmiDetails;
    isEMIPrimary?: boolean;
    location?: LocationData;
    assurance?: Assurance;
    platformImage?: ImageData;
    cta?: readonly CTAButton[];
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
    onCarInfoBadgeClick?: (badge: CarInfoBadge, index: number) => void;
    onDiscountDataClick?: (e: React.MouseEvent<HTMLSpanElement>, item: DiscountTextItem) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    carImageProps?: React.ImgHTMLAttributes<HTMLImageElement>;
    footerGradient?: readonly string[];
    theme?: "light" | "dark";
}
//# sourceMappingURL=types.d.ts.map