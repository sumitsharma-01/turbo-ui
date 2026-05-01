/* istanbul ignore file */
import type { ButtonCTA } from "@cspl/button";

export interface Redirection {
  action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL" | "PHONE_CALL";
  data?: Record<string, unknown>;
  ga?: Record<string, unknown>;
}

export interface ExpertDetailsCardText {
  text?: string;
  color?: string;
}

export interface ExpertDetailsCardWidgetHeader {
  text?: string;
  color?: string;
}

export interface ExpertDetailsCardMedia {
  url?: string;
  alt?: string;
}

export interface ExpertDetailsCardInfoStripIcon {
  name?: string;
  color?: string;
}

export interface ExpertDetailsCardInfoStrip {
  icon?: ExpertDetailsCardInfoStripIcon;
  stripText?: ExpertDetailsCardText;
}

export interface ExpertDetailsCardCTAButton extends Omit<ButtonCTA, "text"> {
  text?: string;
  disabled?: boolean;
  redirection?: Redirection;
}

export interface ExpertDetailsCardProps {
  widgetHeader?: ExpertDetailsCardWidgetHeader;
  media?: ExpertDetailsCardMedia;
  badgeMedia?: ExpertDetailsCardMedia;
  title?: ExpertDetailsCardText;
  description?: ExpertDetailsCardText;
  infoStrip?: ExpertDetailsCardInfoStrip;
  cta?: ExpertDetailsCardCTAButton;
  ctas?: ExpertDetailsCardCTAButton[];
  className?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  onCTAButtonClick?: (
    button: ExpertDetailsCardCTAButton,
    index: number,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => void;
}
