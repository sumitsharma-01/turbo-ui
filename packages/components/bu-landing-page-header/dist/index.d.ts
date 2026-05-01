import React from "react";
import type { ButtonCTA } from "@cspl/button";
import { type Mode } from "@/utils/mode";
export interface Media {
    url: string;
    type: "image";
    alt: string;
    fallbackUrl: string;
    id: string;
}
export interface Redirection {
    action: string;
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface Configuration {
    aspectRatio: number;
    theme?: Mode;
    aspectRatioValue: string | number | "auto";
    textAlignment?: "left" | "center";
}
export interface Pointer {
    text: string;
    properties?: {
        leftIcon?: string;
        color?: string;
    };
}
export interface BuLandingPageHeaderProps {
    media: Media;
    title?: {
        text?: string;
    };
    pointers?: Pointer[];
    trustMarker?: {
        text?: string;
        properties: {
            leftIcon?: string;
            color?: string;
        };
    };
    cta?: ButtonCTA;
    redirection: Redirection;
    configuration: Configuration;
    isPreload?: boolean;
    onClick?: (event: React.MouseEvent, media: Media) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const BuLandingPageHeader: React.FC<BuLandingPageHeaderProps>;
export default BuLandingPageHeader;
//# sourceMappingURL=index.d.ts.map