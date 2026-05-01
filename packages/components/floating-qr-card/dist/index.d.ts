import React from "react";
import type { Mode } from "@/utils/mode";
export interface Media {
    /** Image URL */
    url: string;
    /** Media type (e.g., "image") */
    type: string;
    /** Alt text for the image */
    alt?: string;
    /** Fallback URL if primary URL fails */
    fallbackUrl?: string;
    /** Unique identifier */
    id?: string;
}
export interface Configuration {
    /** Theme variant */
    theme?: Mode;
}
export interface FloatingQrCardProps {
    /** Media configuration */
    media: Media;
    /** Component configuration */
    configuration?: Configuration;
    /** Callback function called when the close button is clicked */
    onClose?: () => void;
    /** Optional custom image loader for the QR image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const FloatingQrCard: React.FC<FloatingQrCardProps>;
export default FloatingQrCard;
//# sourceMappingURL=index.d.ts.map