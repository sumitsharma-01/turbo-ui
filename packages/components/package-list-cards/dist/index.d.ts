import React from "react";
import { type IconName } from "@cspl/theme";
export interface PackageCardItem {
    id: string;
    imageUrl?: string;
    badge?: string;
    title: string;
    description: string;
    linkText?: string;
    onClick?: () => void;
}
export interface SectionHeaderConfig {
    title1: string;
    title2?: string;
    tag?: string;
    description?: string;
    showViewAll?: boolean;
    onViewAllClick?: () => void;
}
export interface CtaConfig {
    text: string;
    leadingIcon?: IconName;
    trailingIcon?: IconName;
    onClick?: () => void;
}
export interface ImageLoaderProps {
    src: string;
    alt: string;
    className?: string;
}
export interface PackageListCardsConfiguration {
    /** Theme for the widget container */
    theme?: "light" | "dark";
    /** Whether to add extra vertical padding */
    addExtraPadding?: boolean;
    /** Custom background color */
    backgroundColor?: string;
}
export interface PackageListCardsProps {
    header: SectionHeaderConfig;
    cards: PackageCardItem[];
    cta?: CtaConfig;
    /** Configuration for the widget container */
    configuration?: PackageListCardsConfiguration;
    className?: string;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
}
declare const PackageListCards: React.FC<PackageListCardsProps>;
export default PackageListCards;
//# sourceMappingURL=index.d.ts.map