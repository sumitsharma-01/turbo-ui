import type { WidgetHeader } from "@/utils/widget-header";

export interface ConfigurationProps {
  addExtraPadding?: boolean;
  theme?: "light" | "dark";
  backgroundColor?: string;
}

export interface RedirectionAction {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data?: Record<string, unknown>;
  ga?: Record<string, unknown>;
}

export interface CTAProps {
  text: string;
  leftIcon?: string;
  rightIcon?: string;
  redirection?: RedirectionAction;
}

export interface ActionTag {
  text: string;
  color: string;
}

export interface ApiRefreshControlNode {
  icon?: string;
  redirection?: {
    data?: Record<string, unknown>;
    ga?: {
      eventAction: string;
      eventLabel: string;
    };
    pageUrl?: string;
  };
}

export interface ActionItem {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  cta?: CTAProps;
  tag?: ActionTag;
  withApiRefreshControlNode?: ApiRefreshControlNode;
}

export interface SliderItem {
  registrationNumber: string;
  vehicleImage: string;
  actions?: ActionItem[];
}

export interface MediaProps {
  url: string;
  lazy?: boolean;
}

export type OrbitRedirectionTypes = "view-all" | "add-vehicle";

export interface OrbitCardProps {
  configuration?: ConfigurationProps;
  widgetHeader?: WidgetHeader;
  cta?: CTAProps;
  sliderItems?: SliderItem[];
  media?: MediaProps;
  redirectionLinks?: Record<OrbitRedirectionTypes, string>;
  onClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    cta: CTAProps | {},
  ) => void;
  onPimaryCtaClick?: (
    e: React.MouseEvent<HTMLButtonElement>,
    item: SliderItem,
    index: number,
  ) => void;
  onPrevious?: (
    e: React.MouseEvent<HTMLButtonElement>,
    item: SliderItem,
    index: number,
  ) => void;
  onNext?: (
    e: React.MouseEvent<HTMLButtonElement>,
    item: SliderItem,
    index: number,
  ) => void;
}
