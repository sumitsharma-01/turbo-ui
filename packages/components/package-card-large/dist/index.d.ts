import React from "react";
import { type IconName } from "@cspl/theme";
export interface HeaderConfig {
    title: string;
    subtitle?: string;
    imageUrl?: string;
    imageAlt?: string;
}
export interface OfferingItem {
    text: string;
    icon?: IconName;
}
export interface PriceConfig {
    currentPrice: number;
    slashedPrice?: number;
    discountTag?: string;
}
export interface LinkButtonConfig {
    text: string;
    leadingIcon?: IconName;
    trailingIcon?: IconName;
    onClick?: () => void;
}
export interface CtaConfig {
    text: string;
    variant?: "primary" | "secondary" | "tertiary";
    leadingIcon?: IconName;
    trailingIcon?: IconName;
    onClick?: () => void;
}
export type ImageLoaderProps = {
    src: string;
    alt: string;
    className?: string;
    loading?: "eager" | "lazy";
    width?: number;
    height?: number;
    onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
};
export interface PackageCardLargeConfiguration {
    /** Theme for the widget container */
    theme?: "light" | "dark";
    /** Whether to add extra vertical padding */
    addExtraPadding?: boolean;
    /** Custom background color */
    backgroundColor?: string;
}
export interface PackageCardLargeProps {
    header?: HeaderConfig;
    offerings?: OfferingItem[];
    linkButton?: LinkButtonConfig;
    price: PriceConfig;
    cta: CtaConfig;
    selectionType?: "radio" | "checkbox";
    selected?: boolean;
    showSelection?: boolean;
    onSelectionChange?: (selected: boolean) => void;
    /** Configuration for the widget container */
    configuration?: PackageCardLargeConfiguration;
    className?: string;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
}
declare const PackageCardLarge: React.FC<PackageCardLargeProps>;
export default PackageCardLarge;
//# sourceMappingURL=index.d.ts.map