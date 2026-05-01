export interface Media {
    url: string;
    type: "image";
    alt: string;
    fallbackUrl?: string;
    id?: string;
}
export interface Configuration {
    theme?: "light" | "dark";
}
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface BannerCTA {
    text: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    size?: "large" | "medium" | "small" | "xsmall";
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
}
export interface Title {
    text: string;
    subTitle?: string;
    description?: string;
}
export interface Pointer {
    id: string;
    text: string;
    description?: string;
    icon?: string;
}
export interface DynamicBannerProps {
    media: Media;
    configuration?: Configuration;
    title: Title;
    pointers?: Pointer[];
    cta?: BannerCTA;
    widgetSlot?: React.ReactNode;
    widgetUrl?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onBannerClick?: () => void;
    onCtaClick?: (cta: BannerCTA) => void;
    typography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}
//# sourceMappingURL=types.d.ts.map