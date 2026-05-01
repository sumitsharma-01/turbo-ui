export interface ImageData {
    url: string;
    alt?: string;
}
export interface IconData {
    name?: string;
    color?: string;
    url?: string;
}
export interface USP {
    text: string;
    color: string;
    icon: IconData;
    bgColor?: string[];
}
export interface AssuranceTextItem {
    color?: string;
    text?: string;
    strikeThrough?: boolean;
    bold?: boolean;
    italic?: boolean;
}
export interface AssuranceSubItem {
    icon: IconData;
    text?: string;
    color?: string;
}
export interface AssurancePillItem {
    bgColor?: string[];
    borderColor?: string[];
    icon?: IconData;
    content?: AssuranceTextItem;
    /** Whether to show the border around the pill chip */
    showBorder?: boolean;
}
export interface Assurance {
    bgColor?: string[];
    image?: ImageData;
    separatorIcon?: IconData;
    items?: AssuranceTextItem[];
    subItems?: AssuranceSubItem[];
}
export interface AssuranceDetails {
    dashedLine?: boolean;
    items?: AssuranceTextItem[];
    subItems?: AssuranceSubItem[];
    separatorIcon?: IconData;
    pills?: AssurancePillItem[];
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
export interface ListingPrice {
    display: string;
}
export interface ListingImage {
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
}
export interface BusinessTag {
    key?: string;
    media: ImageData;
}
export interface CarCardV2Props {
    isLoading?: boolean;
    showOverlay?: boolean;
    title: string;
    subtitle?: string;
    listingPrice: ListingPrice;
    listingImage: ListingImage;
    carInfoBadges?: CarInfoBadge[];
    carTag?: CarTag;
    businessTag?: BusinessTag;
    carCategory?: ImageData;
    usp?: USP;
    discountData?: DiscountData;
    emiDetails?: EmiDetails;
    assurance?: Assurance;
    assuranceDetails?: AssuranceDetails;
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
    /** Called when `assuranceDetails` section is interacted with */
    onAssuranceDetailsClick?: (assuranceDetails: AssuranceDetails) => void;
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