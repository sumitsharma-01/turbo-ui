// Base redirection action type
export interface RedirectionAction {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
  };
}

// Location interface
export interface Location {
  leftText: string;
  rightIcon: string;
  rightText: string;
}

// Media interface
export interface Media {
  alt: string;
  fallbackUrl: string;
  type: string;
  url?: string;
}

// Primary CTA interface
export interface PrimaryCta {
  redirection: RedirectionAction;
  text: string;
}

// Secondary CTA interface
export interface SecondaryCta {
  leftIcon: string;
  redirection: RedirectionAction;
  text: string;
}

// Showroom Status interface
export interface ShowroomStatus {
  leftText: string;
  rightText: string;
  statusColor: string;
  statusColourForDarkTheme?: string;
}

// View GA interface
export interface ViewGa {
  eventAction: string;
  eventCategory: string;
  eventLabel: string;
}

// Legacy CTA with icons interface (kept for backward compatibility in JSX)
export interface CTAWithIcons {
  title: string;
  leftIcon: string;
  rightIcon: string;
  redirection: RedirectionAction;
}

// Updated ShowroomCard props to match the new contract
export interface ShowroomCardProps {
  id: string;
  location: Location;
  locationRedirection: RedirectionAction;
  media: Media;
  numberOfCars: string;
  primaryCta: PrimaryCta;
  secondaryCta: SecondaryCta;
  showroomStatus: ShowroomStatus;
  viewGa: ViewGa;
  className?: string;
  title?: string;
  subTitle?: string;
  theme?: "light" | "dark";
  aspectRatio?: string;
  // Event handlers (kept for backward compatibility)
  onItemClick?: (e: React.MouseEvent) => void;
  onPrimaryCtaClick?: (e: React.MouseEvent) => void;
  onSecondaryCtaClick?: (e: React.MouseEvent) => void;
  onTertiaryCtaClick?: (e: React.MouseEvent) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}
