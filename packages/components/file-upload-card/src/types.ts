import type React from "react";
import type { IconName } from "@cspl/theme";
import type {
  IconConfig,
  MediaConfig,
  TextConfig,
} from "@/utils/content-types";
import type { WidgetHeader } from "@/utils/widget-header";

export type FileUploadCardText = string | TextConfig;
export type FileUploadCardIcon = IconName | IconConfig;

export type FileUploadCardVariant =
  | "pending"
  | "uploading"
  | "uploaded"
  | "rejected";

export interface FileUploadCardItem {
  id: string;
  title: FileUploadCardText;
  description: FileUploadCardText;
  badgeText?: FileUploadCardText;
  variant?: FileUploadCardVariant;
  uploadLabel?: FileUploadCardText;
  uploadIcon?: FileUploadCardIcon;
  previewActionIcon?: FileUploadCardIcon;
  previewMedia?: MediaConfig;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
}

export interface FileUploadCardConfiguration {
  backgroundColor?: string;
  borderColor?: string;
  addExtraPadding?: boolean;
  ctaText?: FileUploadCardText;
  accept?: string;
}

export interface FileUploadCardProps {
  widgetHeader?: WidgetHeader;
  configuration?: FileUploadCardConfiguration;
  items: FileUploadCardItem[];
  className?: string;
  onUploadClick?: (
    event: React.MouseEvent<HTMLButtonElement>,
    item: FileUploadCardItem,
    index: number,
  ) => void;
  onViewAllClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
