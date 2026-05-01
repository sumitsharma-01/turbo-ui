// Mega Menu Types (defined first to avoid forward reference)
import type { SliderGridItem as BaseSliderGridItem } from "@cspl/slider-grid";
import type { Mode } from "@/utils/mode";
import type { FormWidgetProps } from "@cspl/form-widget";
import type { PopoverProps } from "@cspl/popover";

// Re-export FormWidgetProps for consumers
export type { FormWidgetProps };

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export type Media = {
  url?: string;
  type?: string;
  alt?: string;
  fallbackUrl?: string;
  id?: string;
};

export interface SliderGridConfig {
  items: (BaseSliderGridItem | undefined)[];
  cardsPerView?: number;
  gap?: number;
  aspectRatio?: string;
  textPlacement?: "inside" | "outside";
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: BaseSliderGridItem,
    itemIndex: number,
  ) => void;
}

export interface MegaMenuLink {
  title: string;
  redirection?: Redirection;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface MegaMenuLinkGroup {
  title?: string;
  redirection?: Redirection;
  links?: MegaMenuLink[];
  /** Multiple stacked sections in same column (alternative to title+links) */
  sections?: MegaMenuLinkGroup[];
}

export interface MegaMenuSection {
  type: "slider" | "links" | "image";
  title?: string;
  redirection?: Redirection;
  viewAllLink?: {
    title: string;
    redirection?: Redirection;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  };
  sliderGridConfig?: SliderGridConfig;
  linkGroups?: MegaMenuLinkGroup[];
  images?: {
    iid: string;
    redirection?: Redirection;
    media: {
      id: string;
      lazy?: boolean;
      type: string;
      url: string;
      alt?: string;
    };
  }[];
}

export interface MegaMenuProps {
  sections: MegaMenuSection[];
  isOpen: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export interface HotLink {
  label: string;
  url: string;
  onClick?: () => void;
  megaMenu?: MegaMenuSection[];
  /** Mark this link to show only after scroll when showHomeTabOnScroll is enabled. */
  showAfterScroll?: boolean;
}

export interface CallProps {
  label: string;
  number?: string;
  leftIcon: string;
  popup?: {
    open?: boolean;
    onClose?: () => void;
    header?: PopoverProps["header"];
    footer?: PopoverProps["footer"];
    children?: React.ReactNode;
  };
  /** Phone call click handler - call e?.preventDefault() to prevent default tel: link behavior */
  onPhoneCallClick?: (
    value?: string,
    e?: React.MouseEvent<HTMLAnchorElement>,
  ) => void;
}

export interface LocationCity {
  cityId: string;
  cityName: string;
  cityImageUrl: string;
  description?: string;
  /** City code from CMS */
  city_code?: string;
}

export enum LocationPopupContentHeight {
  Small = "small",
  Medium = "medium",
  Large = "large",
}

export interface LocationProps {
  aspectRatio?: string;
  /** Flag image for location header; render only when flag?.url is present */
  flag?: Media;
  cityId: string;
  cityName: string;
  areaName?: string;
  /** City code from CMS for the current location */
  city_code?: string;
  cities: LocationCity[];
  searchPlaceholder?: string;
  searchPopupTitle?: string;
  emptyStateMedia?: Media;
  emptyStateText?: string;
  /** Control search input value from outside (optional - if not provided, uses internal state) */
  searchValue?: string;
  handleCurrentLocationClick?: () => void;
  onSearchChange?: (value: string) => void;
  /** Callback when a city is clicked - first param is cityId, second param is full location CMS data */
  onLocationSelect?: (value: string, location: LocationCity) => void;
  /** Control popup open state from outside (optional - if not provided, uses internal state) */
  isPopupOpen?: boolean;
  /** Callback when popup state changes */
  onPopupStateChange?: (isOpen: boolean) => void;
  /** Fixed popup body height preset for the location selector modal */
  popupContentHeight?: LocationPopupContentHeight;
}

export interface LocationHeaderProps {
  locationEnabled?: boolean;
  location: LocationProps;
  call: CallProps;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

// Activity - matches CMS structure
export interface Activity {
  icon: string;
  redirection?: Redirection;
}

// Activity Panel Item - for contextual cards in activity panel
export interface ActivityPanelItem {
  id: string;
  media: {
    url: string;
    alt?: string;
    lazy?: boolean;
  };
  leftBadge?: {
    iconBackgroundColor: string;
    icon?: string;
    text: string;
  };
  buName: string;
  buColor: string;
  title: string;
  subTitle: string;
  badges?: {
    id: string;
    title: string;
  }[];
  cta: {
    text: string;
    redirection?: Redirection;
  };
}

// Activity Panel Props
export interface ActivityPanelProps {
  isOpen: boolean;
  title?: string;
  items?: ActivityPanelItem[];
  viewAllCta?: {
    text: string;
  };
  emptyStateText?: string;
  showPreview?: boolean; // Show preview on first render
  onClose?: () => void;
  onItemClick?: (item: ActivityPanelItem, index: number) => void;
  excludeFromClickOutside?: React.RefObject<HTMLElement>; // Ref to exclude from click-outside detection
  onViewAllClick?: () => void;
  onPreviewDismissed?: () => void; // Called when preview is dismissed (clicked activity icon or view all)
  // Popover buttons props for expanded state
  popoverButtons?: {
    primary?: {
      text: string;
      redirection?: Redirection;
      onClick?: () => void;
    };
    secondary?: {
      text: string;
      redirection?: Redirection;
      onClick?: () => void;
    };
  };
}

// Banner Widget Title
export interface BannerTitle {
  logo?: Media;
  title?: string;
  subTitle?: string;
  description?: string;
}

// Banner Widget CTA
export interface BannerCTA {
  text?: string;
  leftIcon?: string;
  rightIcon?: string;
  redirection?: Redirection;
}

// Banner Widget - contains all banner related data
export interface BannerWidget {
  media?: Media;
  title?: BannerTitle;
  cta?: BannerCTA;
}

// Media interface for NotchTabItem
export interface NotchTabMedia {
  url: string;
  alt?: string;
  type?: string;
  lazy?: boolean;
}

// Notch Tab Item - matches the CMS structure
export interface NotchTabItem {
  id: string;
  key: string;
  text: string;
  media?: NotchTabMedia;
  redirection?: Redirection;
}

export interface HotLinkBarProps {
  links: HotLink[];
  isScrolled?: boolean;
  showHomeTabOnScroll?: boolean;
  /** Hot-link underline index when scrolled; omit for no indicator */
  activeIndex?: number;
  /** Disable mega menu hover when activity panel is open */
  isActivityPanelOpen?: boolean;
}

// Unified search item interface - used for all search types
export interface SearchItem {
  label: string;
  redirection?: Redirection;
}

// Search dropdown section - props-based structure
export interface SearchDropdownSection {
  title?: string;
  /** Optional identifier for analytics or callbacks */
  type?: string;
  primaryCta?: {
    text: string;
    redirection?: Redirection;
  };
  leftIcon?: string; // Icon name for items in this section
  ctaClick?: () => void; // Handler for primaryCta click
  items: SearchItem[];
  onItemClick?: (item: SearchItem, index: number) => void; // Handler for item click
  renderType?: "chip" | "list"; // How to render items (default: list)
}

export interface SearchDropdownProps {
  sections: SearchDropdownSection[];
  isOpen: boolean;
}

// MainNavigation Actions - groups all handler callbacks
export interface MainNavigationActions {
  onSearchClick?: () => void;
  onSearchChange?: (value: string) => void;
  onSearchItemClick?: (type: string, item: SearchItem) => void;
  onSearchClearAll?: (type: string) => void;
  /** Callback when user presses Enter in the search input */
  onEnterClick?: (value: string) => void;
  onLoginClick?: () => void;
  onActivityClick?: () => void;
  onActivityPanelItemClick?: (item: ActivityPanelItem, index: number) => void;
  onActivityPanelViewAllClick?: () => void;
  onAccountClick?: () => void;
  /** Phone call click handler - call e?.preventDefault() to prevent default tel: link behavior */
  onPhoneCallClick?: LocationHeaderProps["call"]["onPhoneCallClick"];
  /** Callback to report activity panel open state */
  onActivityPanelStateChange?: (isOpen: boolean) => void;
}
export interface MainNavigationProps
  extends Partial<Pick<LocationHeaderProps, "call">> {
  logo: Media;
  logoRedirection?: Redirection;
  /** When false, hides the search bar and shows hotLinks instead (used when locationEnabled is false) */
  showSearch?: boolean;
  /** Controls whether Login/Account UI should render in main navigation. */
  showLogin?: boolean;
  searchPlaceholder?: string;
  /** Activity button configuration */
  activity?: Activity;
  /** Activity panel data - shows when activity icon is clicked */
  activityPanel?: {
    title?: string;
    items?: ActivityPanelItem[];
    viewAllCta?: {
      text: string;
    };
    emptyStateText?: string;
    popoverButtons?: {
      primary?: {
        text: string;
        redirection?: Redirection;
        onClick?: () => void;
      };
      secondary?: {
        text: string;
        redirection?: Redirection;
        onClick?: () => void;
      };
    };
  };
  isLoggedIn?: boolean;
  loginRedirection?: Redirection;
  /** User name - used for account avatar and popover header title */
  userName?: string;
  accountRedirection?: Redirection;
  /**
   * Account popover data - all account popover configuration in one place.
   * Shown when accountRedirection is not provided.
   * Note: userName from root level is used for popover header title and avatar.
   */
  accountPopoverData?: {
    /** User email displayed in header subtitle */
    userEmail?: string;
    /** Header configuration */
    header?: {
      /** Link button text (e.g., "Edit Profile") */
      linkText?: string;
      /** Link button redirection */
      linkRedirection?: Redirection;
      /** Link button click handler */
      onLinkClick?: () => void;
    };
    /** Content to render inside the popover body */
    children?: React.ReactNode;
    /** Footer configuration */
    footer?: {
      /** Logout button text */
      logoutText?: string;
      /** Logout redirection */
      logoutRedirection?: Redirection;
      /** Logout click handler */
      onLogoutClick?: () => void;
    };
  };
  searchSections?: SearchDropdownSection[];
  /** Hot links to display when showSearch is false - comes from hotLinkBar.links (prop-driven) */
  hotLinks?: HotLinkBarProps["links"];
  /** All handler callbacks grouped together */
  actions?: MainNavigationActions;
}

// Widget Configuration - supports image or form types (iframe uses widgetUrl prop)
export interface WidgetConfiguration {
  type: "image" | "form";
  // For image type
  media?: Media;
  redirection?: Redirection;
  // For form type - uses FormWidgetProps from @cspl/form-widget
  formWidgetProps?: FormWidgetProps;
}

// Actions interface - groups all handler callbacks
export interface RooftopBannerDesktopActions {
  onPrimaryCtaClick?: () => void;
  onTabClick?: (
    index: number,
    item: NotchTabItem,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => void;
  onWidgetImageClick?: (redirection?: Redirection) => void;
}

export interface RooftopBannerDesktopProps {
  // Banner widget containing media, title, cta
  bannerWidget?: BannerWidget;
  showNotch?: boolean;
  className?: string;
  configuration?: {
    theme?: Mode;
  };
  // Actions grouped together
  actions?: RooftopBannerDesktopActions;
  /** Notch tabs array matching CMS structure */
  notch?: NotchTabItem[];
  /**
   * Selected notch tab and hot-link indicator index. Omit or leave undefined for no
   * default selection (no sliding indicator until the user picks a tab or you set it).
   */
  activeTab?: number;
  /** When true (default), shows separate location header. When false, location/call info is in main navigation */
  locationEnabled?: boolean;
  locationHeader?: LocationHeaderProps;
  mainNavigation: MainNavigationProps;
  hotLinkBar: HotLinkBarProps;
  showWidget?: boolean;
  /** URL for widget iframe */
  widgetUrl?: string;
  /** Widget configuration - supports image or form types */
  widget?: WidgetConfiguration;
  /** Custom content for the right banner widget slot. */
  widgetChildren?: React.ReactNode;
  showHomeTabOnScroll?: boolean;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
  /** Typography heading level for banner title and subtitle */
  typography?: HeadingTag;
}
