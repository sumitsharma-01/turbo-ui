import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";

export interface Media {
  url?: string;
  type?: "image";
  alt?: string;
}

export interface User {
  media?: Media;
  title?: string;
  description?: string;
}

export interface Rating {
  star: number;
  description?: string;
}

export interface Collapse {
  moreCtaText?: string;
  lessCtaText?: string;
}

export interface Body {
  header?: string;
  description?: string;
  collapse?: Collapse;
}

export interface FeedbackCardProperties {
  user?: User;
  rating?: Rating;
  body?: Body;
  media?: Media[];
}

export interface FeedbackCardConfiguration {
  theme?: Mode;
  backgroundColor?: string;
  addExtraPadding?: boolean;
  isRequired?: boolean;
  showDivider?: boolean; // Show divider between header and body on desktop
}

export interface FeedbackCardData {
  widgetHeader?: WidgetHeader;
  configuration?: FeedbackCardConfiguration;
  properties?: FeedbackCardProperties;
  helperText?: string;
}

export interface FeedbackCardContract {
  key: string;
  type: "FEEDBACK_CARD";
  data: FeedbackCardData;
}

export interface FeedbackCardProps {
  widgetHeader?: WidgetHeader;
  configuration?: FeedbackCardConfiguration;
  properties?: FeedbackCardProperties;
  helperText?: string;
  onBodyToggle?: (isExpanded: boolean) => void;
  className?: string;
  cardClassName?: string; // Applied to the card container for custom styling (e.g., fixed height with scroll)
  titleClassName?: string; // Applied to the body header/title for custom styling (e.g., line-clamp-1)
  descriptionClassName?: string; // Applied to the description text for custom styling (e.g., line-clamp-3)
}
