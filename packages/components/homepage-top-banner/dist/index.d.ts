import type { IconName } from "@/packages/theme/src";
import { type Mode } from "@/utils/mode";
import React from "react";
export interface Media {
    url: string;
    type: "image";
    alt: string;
    fallbackUrl: string;
    id: string;
}
interface WidgetHeaderMedia {
    url?: string;
}
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface Configuration {
    aspectRatio: number;
    aspectRatioValue: string | number | "auto";
    backgroundColor?: string;
    useBackgroundImage?: boolean;
    theme?: Mode;
}
export interface WidgetHeader {
    media?: WidgetHeaderMedia;
}
export interface BannerProps {
    title?: string;
    description?: string;
    typography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    descriptionTypography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
    titleColor?: string;
    descriptionColor?: string;
    cta?: CTA;
}
export interface CTA {
    text?: string;
    label?: string;
    leftIcon?: IconName;
    rightIcon?: IconName;
    backgroundColor?: string;
    color?: string;
    redirection?: Redirection;
}
export interface ViewGa {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export interface BannerContract {
    key: string;
    type: "STATIC_FULL_BLEED";
    data: {
        media: Media;
        redirection: Redirection;
        configuration: Configuration;
        bannerProps?: BannerProps;
        widgetHeader?: WidgetHeader;
    };
    viewGa: ViewGa;
}
export interface FullBleedBannerProps {
    media: Media;
    redirection: Redirection;
    configuration: Configuration;
    bannerProps?: BannerProps;
    widgetHeader?: WidgetHeader;
    isPreload?: boolean;
    onItemClick?: (event: React.MouseEvent, media: Media) => void;
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>, cta: CTA) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const HomepageTopBanner: React.FC<FullBleedBannerProps>;
export default HomepageTopBanner;
//# sourceMappingURL=index.d.ts.map