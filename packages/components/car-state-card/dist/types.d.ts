export interface MediaProps {
    url?: string;
    type?: "image" | "video";
    alt?: string;
}
interface CornerBadgeProps {
    url?: string;
}
interface TextContentProps {
    text?: string;
    color?: string;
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
interface footerProps {
    text?: string;
    otp?: string;
    cta?: CTAProps[];
}
export interface CarStateCardProps {
    primaryTitle?: TextContentProps;
    secondaryTitle?: TextContentProps;
    subTitle?: TextContentProps;
    media?: MediaProps;
    cornerBadge?: CornerBadgeProps;
    borderColor?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    footer?: footerProps;
    onCTAClick?: (event: React.MouseEvent<HTMLButtonElement>, ctaItem: CTAProps) => void;
}
export {};
//# sourceMappingURL=types.d.ts.map