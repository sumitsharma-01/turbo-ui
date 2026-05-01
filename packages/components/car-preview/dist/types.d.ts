import type { ComponentType, ImgHTMLAttributes } from "react";
export interface CarPreviewProps {
    url: string;
    alt: string;
    title?: string;
    regNumber?: string;
    backgroundImage?: string;
    ImageLoader?: ComponentType<ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map