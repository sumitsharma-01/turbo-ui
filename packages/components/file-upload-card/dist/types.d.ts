import type React from "react";
import type { BadgeAppearance, BadgeSize, BadgeVariant } from "@cspl/badge";
import type { IconName } from "@cspl/theme";
import type { IconConfig, TextConfig } from "@/utils/content-types";
import type { WidgetHeader } from "@/utils/widget-header";
export type FileUploadCardText = string | TextConfig;
export type FileUploadCardIcon = IconName | IconConfig;
export type FileUploadCardCornerIcon = IconConfig & {
    bgColor?: string;
    onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
};
export type FileUploadCardBadgeVariant = BadgeVariant | Uppercase<BadgeVariant>;
export type FileUploadCardBadgeAppearance = BadgeAppearance | Uppercase<BadgeAppearance>;
export type FileUploadCardBadgeSize = BadgeSize | "SMALL" | "MEDIUM" | "LARGE";
export interface FileUploadCardRedirection {
    action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface FileUploadCardBadge {
    text: string;
    variant: FileUploadCardBadgeVariant;
    appearance?: FileUploadCardBadgeAppearance;
    size: FileUploadCardBadgeSize;
    stroke?: boolean;
}
export interface FileUploadCardUploadButton {
    previewUrl?: string;
    cornerIcon?: FileUploadCardCornerIcon;
    uploadAction?: FileUploadCardRedirection;
}
export interface FileUploadCardItemCTA {
    text: string;
    leadingIcon?: string;
    trailingIcon?: string;
    size?: "xs" | "sm" | "md" | "lg";
    tone?: "brand" | "neutral" | "inverse" | "error" | "grey";
    type?: "default" | "pill";
    disabled?: boolean;
    trailingIconClass?: string;
    textWrapAllowed?: boolean;
    underline?: boolean;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}
export interface FileUploadCardItem {
    id: string;
    title: FileUploadCardText;
    description: FileUploadCardText;
    badge?: FileUploadCardBadge;
    uploadButton?: FileUploadCardUploadButton;
    redirection?: FileUploadCardRedirection;
    cta?: FileUploadCardItemCTA;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
}
export interface FileUploadCardConfiguration {
    backgroundColor?: string;
    borderColor?: string;
    addExtraPadding?: boolean;
    accept?: string;
}
export interface FileUploadCardCTA {
    text?: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    onClick?: () => void;
    size?: "small" | "medium" | "large";
    disabled?: boolean;
}
export interface FileUploadCardProps {
    widgetHeader?: WidgetHeader;
    configuration?: FileUploadCardConfiguration;
    items: FileUploadCardItem[];
    isCollapsed?: boolean;
    cta?: FileUploadCardCTA;
    className?: string;
    onUploadClick?: (event: React.MouseEvent<HTMLButtonElement>, item: FileUploadCardItem, index: number) => void;
}
//# sourceMappingURL=types.d.ts.map