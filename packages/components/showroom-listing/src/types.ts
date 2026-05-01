import type {
  CTAWithIcons,
  RedirectionAction,
  ShowroomCardProps,
} from "@cspl/showroom-card";

// CTA interface for widget header
export interface CTA {
  text: string;
  redirection: RedirectionAction;
}

// Widget header interface
export interface WidgetHeader {
  title: string;
  subTitle: string;
  description: string;
  tag: string;
  cta: CTA;
}

// Configuration interface
export interface Configuration {
  backgroundColor: string;
  addExtraPadding: boolean;
  theme: "light" | "dark";
}

// GA tracking interface
export interface ViewGA {
  eventAction: string;
  eventCategory: string;
  eventLabel: string;
}

export type ShowroomListingRedirectionTypes = "view-showroom";

// Use ShowroomCard contract directly - ensures compatibility
export type ShowroomCardItem = ShowroomCardProps;

// Main component props interface
export interface ShowroomListingProps {
  widgetHeader?: WidgetHeader;
  configuration: Configuration;
  items: ShowroomCardItem[];
  viewGa?: ViewGA;
  className?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  onItemClick?: (
    e: React.MouseEvent,
    item: ShowroomCardItem,
    index: number,
  ) => void;
  onPrimaryCtaClick?: (
    e: React.MouseEvent,
    item: ShowroomCardItem,
    index: number,
  ) => void;
  onSecondaryCtaClick?: (
    e: React.MouseEvent,
    item: ShowroomCardItem,
    index: number,
  ) => void;
  onTertiaryCtaClick?: (
    e: React.MouseEvent,
    item: ShowroomCardItem,
    index: number,
  ) => void;
  onView?: (item: ShowroomCardItem, index: number) => void;
}

// Re-export types for convenience
export type { CTAWithIcons, RedirectionAction, ShowroomCardProps };
