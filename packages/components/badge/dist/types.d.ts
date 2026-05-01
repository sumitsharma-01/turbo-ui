import React from "react";
export type BadgeVariant = "neutral" | "information" | "feature" | "success" | "warning" | "error" | "sky-surge" | "drive-pink";
export type BadgeSize = "2xs" | "xs" | "md";
export type BadgeBorderRadius = "none" | "curve" | "full";
export type BadgeAppearance = "subtle" | "solid" | "stroke";
export interface BadgeProps {
    text: string;
    /** Leading icon as React node (e.g., Icon component) */
    leadingIcon?: React.ReactNode;
    /** Trailing icon as React node (e.g., Icon component) */
    trailingIcon?: React.ReactNode;
    /** Leading icon as URL string (alternative to leadingIcon) */
    leadingIconUrl?: string;
    /** Trailing icon as URL string (alternative to trailingIcon) */
    trailingIconUrl?: string;
    /** Custom image loader component for URL icons */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    variant?: BadgeVariant;
    appearance?: BadgeAppearance;
    size?: BadgeSize;
    borderRadius?: BadgeBorderRadius;
    iconGap?: "2xs" | "xs" | "md";
}
//# sourceMappingURL=types.d.ts.map