import React from "react";
export interface Media {
    url?: string;
    fallbackUrl?: string;
    alt: string;
    id?: string;
    type?: string;
}
export interface BrandCardProps {
    /** Brand display name */
    name?: string;
    /** Brand media (image) */
    media?: Media;
    /** Click handler */
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    /** Custom className */
    className?: string;
    /** Custom ImageLoader component */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const BrandCard: React.FC<BrandCardProps>;
export default BrandCard;
export type { BrandCardProps as BrandItem, Media as BrandMedia };
//# sourceMappingURL=index.d.ts.map