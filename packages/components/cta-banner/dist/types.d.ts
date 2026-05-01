import type { ButtonCTA } from "@cspl/button";
import type React from "react";
export interface CtaBannerRedirection {
    action?: string;
    data?: Record<string, unknown>;
    props?: Record<string, unknown>;
    flow?: string;
    url?: string;
    appRedirection?: string;
    ga?: Record<string, unknown>;
}
export interface CtaBannerCTA extends Omit<ButtonCTA, "text" | "variant" | "size"> {
    text?: string;
    variant?: "PRIMARY" | "SECONDARY" | "TERTIARY" | NonNullable<ButtonCTA["variant"]>;
    size?: ButtonCTA["size"];
    disabled?: boolean;
    action?: string;
    redirection?: CtaBannerRedirection;
}
export interface CtaBannerActionButton {
    cta?: CtaBannerCTA;
}
export interface CtaBannerMedia {
    url?: string;
    altText?: string;
}
export interface CtaBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    title?: string;
    subTitle?: string;
    media?: CtaBannerMedia;
    backgroundColor?: string;
    isSeo?: boolean;
    productType?: string;
    orderStatus?: string;
    orderNumber?: string;
    actionButton?: CtaBannerActionButton[];
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>, cta: CtaBannerCTA) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map