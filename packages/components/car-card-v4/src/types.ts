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

// Card sizes (px → rem by dividing by 4):
// Mobile (default):
// - small: width 164px (41), image height 102px (25.5)
// - medium: width 245px (61.25), image height 106px (26.5)
// - large: width 302px (75.5), image height 170px (42.5)
// Desktop sizes are handled via responsive classes (md: breakpoint):
// - small → md: width 404px (101), image height 142px (35.5)
// - large → width is fixed at 302px (75.5), image height 170px (42.5) across all breakpoints
export type CarCardV4Size = "small" | "medium" | "large";

export interface CarCardV4Props {
  // Loading state
  isLoading?: boolean;

  // Layout variant - "card" for default vertical, "list" for horizontal list view
  layout?: CarCardV4Layout;

  // Card size - determines card dimensions for different grid layouts
  cardSize?: CarCardV4Size;

  // Display content - direct values, no transformation needed
  title: string;
  subtitle?: string | string[];
  listingPrice: ListingPrice;
  listingImage: ListingImage;

  // Multiple images for carousel (optional - if provided, shows pagination dots)
  carouselImages?: readonly CarouselImage[];

  // Optional badges and tags
  carInfoBadges?: readonly CarInfoBadge[];
  carTag?: CarTag;
  businessTag?: BusinessTag;
  carCategory?: ImageData;
  usp?: USP;

  // Discount/Original price section
  discountData?: DiscountData;

  // EMI details
  emiDetails?: EmiDetails;

  // If true, EMI is shown as primary (bold, top position) and price as secondary
  isEMIPrimary?: boolean;

  // Location data (for card footer and list layout)
  location?: LocationData;

  // Assurance section
  assurance?: Assurance;

  // Background/platform image
  platformImage?: ImageData;

  // CTA Buttons
  cta?: readonly CTAButton[];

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
  onCarInfoBadgeClick?: (badge: CarInfoBadge, index: number) => void;
  onDiscountDataClick?: (
    e: React.MouseEvent<HTMLSpanElement>,
    item: DiscountTextItem,
  ) => void;

  // Custom image loader component
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  carImageProps?: React.ImgHTMLAttributes<HTMLImageElement>;

  // Footer gradient for list layout [gradient_start, gradient_end]
  footerGradient?: readonly string[];

  // Theme
  theme?: "light" | "dark";
}
