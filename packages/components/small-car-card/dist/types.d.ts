export interface MediaProps {
    url?: string;
    alt?: string;
}
export interface TextContentProps {
    text?: string;
    color?: string;
}
export interface PriceProps {
    current?: TextContentProps;
    original?: string;
}
export interface CornerBadgeProps {
    badgeUrl?: string;
}
export interface RightIconProps {
    icon?: string;
}
export interface CarDetailsProps {
    media?: MediaProps;
    title?: TextContentProps;
    subTitle?: TextContentProps;
    price?: PriceProps;
    cornerBadge?: CornerBadgeProps;
    rightIcon?: RightIconProps;
    isDisabled?: boolean;
}
export interface ImageLoaderProps {
    src: string;
    alt: string;
    fill?: boolean;
    className?: string;
}
export interface SmallCarCardProps {
    data?: CarDetailsProps;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
    onDelete?: (carDetails: CarDetailsProps) => void;
    onClick?: () => void;
}
//# sourceMappingURL=types.d.ts.map