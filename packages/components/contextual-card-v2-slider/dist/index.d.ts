import { type ContextualCardV2Props, type BadgeConfig, type TitleConfig, type IdentifierTagConfig } from "@cspl/contextual-card-v2";
import React from "react";
export type { ContextualCardV2Props, BadgeConfig, TitleConfig, IdentifierTagConfig, };
export interface ContextualCardV2Item {
    id: string;
    title: string;
    subTitle: string;
    buName: string;
    buColor?: string;
    cta?: {
        text?: string;
        /** Visual variant of the button */
        variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
        /** Button size */
        size?: "large" | "medium" | "small" | "xsmall";
        /** Trailing icon identifier */
        trailingIcon?: string;
        redirection?: {
            action?: string;
            buTag?: string;
            data?: {
                url?: string;
                appRedirection?: string;
            };
        };
    };
    badges: Array<{
        id: number;
        title: string;
        /** Badge variant */
        variant?: "neutral" | "information" | "feature" | "success" | "warning" | "error" | "sky-surge" | "drive-pink";
        /** Badge appearance */
        appearance?: "subtle" | "solid" | "stroke";
        /** Badge size */
        size?: "2xs" | "xs" | "md";
        /** Leading icon URL */
        leadingIconUrl?: string;
        /** Trailing icon URL */
        trailingIconUrl?: string;
    }>;
    leftBadge?: {
        text?: string;
        icon?: string;
        iconBackgroundColor?: string;
    };
    /** Identifier tag configuration (iconUrl for icon variant) */
    leftBadgeConfig?: IdentifierTagConfig;
    /** Title configuration for subtitle and icon support */
    titleConfig?: TitleConfig;
    /** Show border around the card */
    showBorder?: boolean;
    media?: {
        url?: string;
        alt?: string;
    };
    state?: string;
    subState?: string;
}
export interface SliderConfiguration {
    backgroundColor?: string;
}
export interface ContextualCardV2SliderProps {
    configuration: SliderConfiguration;
    items: ContextualCardV2Item[];
    action: {
        onCtaClick?: (e: React.MouseEvent<HTMLDivElement>, item: ContextualCardV2Item) => void;
        onCardClick?: (e: React.MouseEvent<HTMLDivElement>, item: ContextualCardV2Item) => void;
        onSubtitleIconClick?: (e: React.MouseEvent<HTMLButtonElement>, item: ContextualCardV2Item) => void;
        onView?: (item: ContextualCardV2Item, index: number) => void;
    };
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const ContextualCardV2Slider: React.FC<ContextualCardV2SliderProps>;
export default ContextualCardV2Slider;
//# sourceMappingURL=index.d.ts.map