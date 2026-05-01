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

export interface BusinessTag {
  key?: string;
  media: ImageData;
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
  icon?: {
    name: string;
    color?: string;
  };
}

export interface CompactCarCardProps {
  // Display content - direct values, no transformation needed
  title: string;
  year: string;
  make: string;
  model: string;
  cdpRelativeUrl?: string;
  cdpBaseUrl?: string;
  businessVertical?: string;
  appointmentId?: string;
  subtitle?: string;
  listingPrice: ListingPrice;
  listingImage: ListingImage;

  // Optional badges and tags
  carInfoBadges?: CarInfoBadge[];
  carTag?: CarTag;
  businessTag?: BusinessTag;
  carCategory?: ImageData;

  // Discount/Original price section
  discountData?: DiscountData;

  // EMI details
  emiDetails?: EmiDetails;

  // Assurance section
  assurance?: Assurance;

  // Background/platform image
  platformImage?: ImageData;

  // CTA Buttons
  cta?: CTAButton[];
  showCta?: boolean;

  // Wishlist state
  isWishlisted?: boolean;
  showWishlistIcon?: boolean;
  faded?: boolean;

  // Deep link URL for navigation
  deepLinkUrl?: string;

  // Loading state
  isLoading?: boolean;

  // Interaction handlers
  onWishlistClick?: () => void;
  onCardClick?: (e?: React.MouseEvent<HTMLElement>) => void;
  onEmiClick?: () => void;
  onAssuranceClick?: (assurance: Assurance) => void;
  onBusinessTagClick?: (businessTag: BusinessTag) => void;
  onCtaClick?: (cta: CTAButton, index: number) => void;
  onDiscountDataClick?: (
    e: React.MouseEvent<HTMLSpanElement>,
    item: DiscountTextItem & {
      appointmentId?: string;
      year?: string;
      make?: string;
      model?: string;
      cdpRelativeUrl?: string;
      cdpBaseUrl?: string;
      businessVertical?: string;
    },
  ) => void;

  // Custom image loader component
  ImageLoader?: React.ComponentType<{
    src: string;
    alt: string;
    className?: string;
    loading?: "lazy" | "eager";
  }>;

  // Theme
  theme?: "light" | "dark";
}
