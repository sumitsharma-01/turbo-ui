import type { IconName } from "@/packages/theme/src";
import type { Mode } from "@/utils/mode";
import type { ButtonCTA } from "@cspl/button";
import type React from "react";
export interface GridTextProperties {
    characterLimit?: number;
}
export interface GridText {
    text: string;
    properties?: GridTextProperties;
}
export interface GridMedia {
    url: string;
    type: "image" | "video";
    alt: string;
    fallbackUrl?: string;
    id: string;
    lazy?: boolean;
}
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export type GridCTA = Pick<ButtonCTA, "text"> & Partial<Omit<ButtonCTA, "text">> & {
    leftIcon?: string;
    rightIcon?: string;
    redirection?: unknown;
};
export interface GridIcon {
    name?: IconName;
}
export interface GridItem {
    id: string;
    media?: GridMedia;
    icon?: GridIcon;
    redirection?: Redirection;
    title?: GridText;
    description?: GridText;
    tag?: GridText;
}
export interface GridWidgetHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: GridCTA;
    textMode?: Mode;
}
export type GridTextPlacement = "inside" | "outside" | "outsideStart";
export type TextAlignment = "center" | "left";
export interface GridConfiguration {
    aspectRatioValue?: string;
    aspectRatio?: number;
    numberOfColumns?: number;
    gap?: number;
    theme?: Mode;
    itemTheme?: Mode;
    backgroundColor?: string;
    addExtraPadding?: boolean;
    textPlacement?: GridTextPlacement;
    objectProperty?: "cover" | "contain" | "fill" | "none" | "scale-down" | "";
    /** Text alignment for title and description. Default: "center" */
    textAlignment?: TextAlignment;
}
export interface GridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "data"> {
    widgetHeader?: GridWidgetHeader;
    configuration?: GridConfiguration;
    items?: GridItem[];
    cta?: GridCTA;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: GridItem, index: number) => void;
    onPrimaryCtaClick?: () => void;
}
export interface GridItemProps {
    item: GridItem;
    aspectRatio: string;
    theme: Mode;
    textPlacement?: GridTextPlacement;
    textAlignment?: TextAlignment;
    numberOfColumns?: number;
    objectProperty?: GridConfiguration["objectProperty"];
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map