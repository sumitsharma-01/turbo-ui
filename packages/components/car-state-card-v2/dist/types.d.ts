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
export interface InfoProps {
    icon: {
        name: string;
        color: string;
        background: string;
    };
    title: {
        text: string;
        color: string;
    };
    subtitle: {
        text: string;
        color: string;
    };
}
interface AmountProps {
    cta?: CTAProps & {
        fixedCta?: boolean;
    };
    subTitle?: string;
    title?: string;
}
interface footerProps {
    text?: string;
    cta?: CTAProps[];
    info?: InfoProps[];
    otp?: {
        length: number;
        value: string;
        title: string;
    };
    amount?: AmountProps;
}
export interface CarStateCardV2Props {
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