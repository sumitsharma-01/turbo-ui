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

// Card sizes (px → rem by dividing by 4):
// Mobile (default):
// - small: width 164px (41), image height 102px (25.5)
// - medium: width 245px (61.25), image height 106px (26.5)
// - large: width 336px (84), image height 142px (35.5)
// Desktop sizes are handled via responsive classes (md: breakpoint):
// - small → md: width 404px (101), image height 142px (35.5)
// - large → md: width 302px (75.5), image height 142px (35.5)
export type CarCardV3Size = "small" | "medium" | "large";

export interface CarCardV3Props {
  // Loading state
  isLoading?: boolean;

  // Layout variant - "card" for default vertical, "list" for horizontal list view
  layout?: CarCardV3Layout;

  // Card size - determines card dimensions for different grid layouts
  cardSize?: CarCardV3Size;

  // Display content - direct values, no transformation needed
  title: string;
  subtitle?: string;
  listingPrice: ListingPrice;
  listingImage: ListingImage;

  // Multiple images for carousel (optional - if provided, shows pagination dots)
  carouselImages?: CarouselImage[];

  // Optional badges and tags
  carInfoBadges?: CarInfoBadge[];
  carTag?: CarTag;
  businessTag?: BusinessTag;
  carCategory?: ImageData;
  usp?: USP;

  // Discount/Original price section
  discountData?: DiscountData;

  // EMI details
  emiDetails?: EmiDetails;

  // If true, EMI is shown as primary (bold, top position) and price as secondary
  isEmiPrimary?: boolean;

  // Location data (for list layout)
  location?: LocationData;

  // Assurance section
  assurance?: Assurance;

  // Background/platform image
  platformImage?: ImageData;

  // CTA Buttons
  cta?: CTAButton[];

  // Wishlist state
  isWishlisted?: boolean;
  showWishlistIcon?: boolean;
  faded?: boolean;

  // Navigation
  deepLinkUrl?: string;

  // Interaction handlers
  onWishlistClick?: () => void;
  onCardClick?: (e?: React.MouseEvent<HTMLElement>) => void;
  onEmiClick?: () => void;
  onAssuranceClick?: (assurance: Assurance) => void;
  onBusinessTagClick?: (businessTag: BusinessTag) => void;
  onCtaClick?: (cta: CTAButton, index: number) => void;
  onDiscountDataClick?: (
    e: React.MouseEvent<HTMLSpanElement>,
    item: DiscountTextItem,
  ) => void;

  // Custom image loader component
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  carImageProps?: React.ImgHTMLAttributes<HTMLImageElement>;

  // Theme
  theme?: "light" | "dark";
}
