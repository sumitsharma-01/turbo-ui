import React from "react";
export type AvatarSize = "small" | "medium" | "large" | "xl";
export type AvatarImageLoader = React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
}>;
export interface AvatarProps {
    /** Display name used for fallback initial */
    name?: string;
    /** Optional profile image URL */
    imageUrl?: string | null;
    /** Avatar size */
    size?: AvatarSize;
    /** Additional className */
    className?: string;
    /** Optional image loader component */
    ImageLoader?: AvatarImageLoader;
    /** Theme hook for future compatibility */
    theme?: "light" | "dark";
}
declare const Avatar: React.FC<AvatarProps>;
export default Avatar;
//# sourceMappingURL=index.d.ts.map