import type { Mode } from "@/utils/mode";

export interface TextField {
  text?: string;
}

export interface Redirection {
  action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data?: Record<string, unknown>;
  ga?: Record<string, unknown>;
}

// CTA interface for buttons/links with optional icons
export interface CTA {
  text?: string;
  leftIcon?: string;
  rightIcon?: string;
  redirection?: Redirection;
}

export interface RegNumber {
  media: string;
  label: string;
}

export interface BrandChoice {
  id: string;
  label: string;
  icon?: string;
  media?: {
    id?: string;
    alt?: string;
    url?: string;
    lazy?: boolean;
    type?: string;
  };
  mediaData?: {
    url?: string;
  };
  active?: boolean;
  /** Optional redirect URL for this brand (from CMS data) */
  redirection?: Redirection;
}

export interface StateChoice {
  id: string;
  label: string;
}

export interface FormWidgetConfiguration {
  theme?: Mode;
  isRepeatedUser?: boolean;
  showSeparator?: boolean;
  isStickyPrimaryCta?: boolean;
  hideSearchbar?: boolean;
}

export interface FormWidgetCTA {
  text?: string;
  redirection?: Redirection;
  disabled?: boolean;
}

export interface RegNumberProps {
  isShowRegNumber?: boolean;
  leadingIcon?: string;
  leadingIconBackgroundColor?: string;
  placeholder?: string;
  helperText?: string;
  isError?: boolean;
  errorMessage?: string;
  regNumberList?: RegNumber[];
  value?: string; // Pre-selected value
  isMandatory?: boolean;
}

export interface EmailInputProps {
  isShowEmail?: boolean;
  placeholder?: string;
  helperText?: string;
  isError?: boolean;
  errorMessage?: string;
  value?: string; // Pre-selected value
  isMandatory?: boolean;
}

export interface SelectStateSection {
  showState?: boolean;
  title?: string;
  stateChoices?: StateChoice[];
  selectedStateId?: string; // Pre-selected state
  isMandatory?: boolean;
}

export interface BrandSearchSection {
  searchPlaceholder?: string;
  brandChoices?: BrandChoice[];
  selectedBrandId?: string; // Pre-selected brand
  isMandatory?: boolean;
}

export interface CarBrandGroup {
  showCarBrandGroup?: boolean;
  title?: string;
  brandChoices?: BrandChoice[];
  selectedBrandId?: string; // Pre-selected brand
  cta?: CTA; // View all brands CTA with optional icons
  linkCta?: CTA; // Download report or other link CTA
}

export interface TrustBadgeProps {
  media?: {
    id?: string;
    type?: string;
    url?: string;
    alt?: string;
    lazy?: boolean;
  };
  amount?: string;
  description?: string;
}

export interface FormSubmitData {
  regNumber?: string;
  email?: string;
  stateId?: string;
  brandId?: string;
  /** Redirection info from primaryCta (from CMS data) for generic URL handling */
  redirection?: Redirection;
}

// FormWidget Actions - groups all handler callbacks
export interface FormWidgetActions {
  onPrimaryCtaClick?: (data: FormSubmitData) => void;
  onTryWithPhoneNumberClick?: () => void;
  onDownloadReportClick?: () => void;
  onRegistrationChipClick?: (chipId: string) => void;
  onViewAllBrandsClick?: () => void;
  onBrandSearchChange?: (searchValue: string) => void;
  /** Called when a brand is selected from the brand grid section */
  onBrandSelect?: (brand: BrandChoice, redirection?: Redirection) => void;
  /** Called when a brand is selected from the brand search section */
  onBrandSearchSelect?: (brand: BrandChoice, redirection?: Redirection) => void;
  /** Called when registration number input value changes */
  onRegNumberChange?: (value: string) => void;
  /** Called when email input value changes */
  onEmailChange?: (value: string) => void;
  /** Called when state is selected */
  onStateSelect?: (stateId: string, stateLabel: string) => void;
}

export interface FormWidgetProps {
  title?: string;
  /** HTML tag for the title (default: h2) */
  typography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  configuration?: FormWidgetConfiguration;
  primaryCta?: FormWidgetCTA;
  tryWithPhoneNumberCta?: FormWidgetCTA;
  linkCta?: FormWidgetCTA;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
  regNumber?: RegNumberProps;
  emailInput?: EmailInputProps;
  selectState?: SelectStateSection;
  carBrandGroup?: CarBrandGroup;
  brandSearch?: BrandSearchSection;
  trustBadge?: TrustBadgeProps;
  /** All handler callbacks grouped together */
  actions?: FormWidgetActions;
  className?: string;
  isOpenedInIframe?: boolean;
}
