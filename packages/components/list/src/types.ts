/* istanbul ignore file */
import type { Mode } from "@/utils/mode";
import type { WidgetHeader, ListCTA } from "@/utils/widget-header";

export type ListSize = "small" | "large";

// Redirection interface for action handling
export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export interface TextProperties {
  characterLimit?: number;
  lineLimit?: number;
}

export type ListItem = {
  id?: string | number;
  media?: Media;
  title?: TextField;
  subTitle?: TextField;
  description?: TextField;
  tag?: TextField;
  icon?: string;
  itemMode?: Mode;
  textMode?: Mode;
  size?: ListSize;
  redirection?: Redirection;
};

// JSON field shapes
export type TextField = {
  text?: string;
  color?: string;
  properties?: TextProperties;
};

export type Media = {
  url?: string;
  type?: string;
  alt?: string;
  fallbackUrl?: string;
  id?: string | number;
};

// WidgetHeader with additional textMode property for list-specific usage
export type ListWidgetHeader = WidgetHeader & {
  textMode?: Mode;
};

export type ListConfiguration = {
  aspectRatioValue?: "1/1" | "4/3"; // 👈 now only image aspect
  aspectRatio?: number;
  gap?: number;
  theme?: "light" | "dark" | string;
  backgroundColor?: string;
  addExtraPadding?: boolean;
  itemTheme?: Mode; // default row mode override
  size?: ListSize; // controls row height/spacing
  numberOfColumns?: number;
  /** HTML tag for item title (default: "p") */
  itemTitleTypography?: string;
  /** HTML tag for item description (default: "p") */
  itemDescriptionTypography?: string;
};

export type ListData = never;

export interface ListProps {
  widgetHeader?: ListWidgetHeader;
  configuration?: ListConfiguration;
  items?: ListItem[];
  cta?: ListCTA;
  size?: ListSize;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;

  // Event handlers
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement>,
    item: ListItem,
    index: number,
  ) => void;
  onPrimaryCtaClick?: () => void;
}

export type RowProps = {
  item: ListItem;
  mode: Mode;
  index: number;
  size: ListSize;
  aspectRatioValue?: "1/1" | "4/3"; // 👈 new
  showBorder?: boolean;
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement>,
    item: ListItem,
    index: number,
  ) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  itemTitleTypography?: string;
  itemDescriptionTypography?: string;
};
