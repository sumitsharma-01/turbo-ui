import type { BadgeProps } from "@cspl/badge";
export interface MediaProps {
    url?: string;
    alt?: string;
}
interface TextContentProps {
    text?: string;
    color?: string;
}
interface IconProps {
    icon?: string;
    color?: string;
    background?: string;
}
export interface CTAProps {
    text: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    leadingIcon?: string;
    trailingIcon?: string;
    size?: "large" | "medium" | "small" | "xsmall";
    disabled?: boolean;
    redirection?: unknown;
}
interface DetailItemProps {
    title?: TextContentProps;
    subtitle?: TextContentProps;
    background?: string;
    leftIcon?: IconProps;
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
export interface ExpertCardProps {
    title?: TextContentProps;
    subtitle?: TextContentProps;
    leftImage?: MediaProps;
    rightImage?: MediaProps;
    badge?: BadgeProps;
    details?: DetailItemProps[];
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    cta?: CTAProps[];
    onCTAClick?: (event: React.MouseEvent<HTMLButtonElement>, ctaItem: CTAProps) => void;
    borderColor?: string;
    widgetHeader?: WidgetHeader;
}
export {};
//# sourceMappingURL=types.d.ts.map