export interface MediaProps {
    type?: "icon" | "image";
    url?: string;
    alt?: string;
    icon?: IconProps;
}
export interface IconProps {
    name?: string;
    color?: string;
}
export interface TextContentProps {
    text?: string;
    color?: string;
}
export interface DetailItemProps {
    media?: MediaProps;
    title?: TextContentProps;
    subTitle?: TextContentProps;
}
export interface CTAProps {
    text?: string;
    title?: string;
    type?: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    disabled?: boolean;
    redirection?: unknown;
}
export interface CTA {
    text?: string;
    redirection?: unknown;
}
export interface WidgetHeader {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface BookingDetailCardData {
    items?: DetailItemProps[];
    ctas?: CTAProps[];
}
export interface ImageLoaderProps {
    src: string;
    alt: string;
    fill?: boolean;
    className?: string;
}
export interface BookingDetailCardProps {
    data?: BookingDetailCardData;
    widgetHeader?: WidgetHeader;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
    handleCtaClick?: (ctaItem: CTAProps) => void;
}
//# sourceMappingURL=types.d.ts.map