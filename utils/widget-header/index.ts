export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type ListCTA = {
  text?: string;
  leadingIcon?: string;
  trailingIcon?: string;
  redirection?: unknown;
  variant?:
  | "primary"
  | "secondary"
  | "tertiary"
  | "descriptive"
  | "black"
  | "translucent"
  | "white";
};

export type WidgetHeader = {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: ListCTA;
  onLinkClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    widgetHeader?: WidgetHeader,
  ) => void;
  variant?: "large" | "small";
  titleIcon?: string;
  subTitleIcon?: string;
  titleColor?: string;
  subTitleColor?: string;
  typography?: HeadingTag;
  titleAlignment?: "left" | "center" | "right";
  showDivider?: boolean;
  underline?: boolean;
};
