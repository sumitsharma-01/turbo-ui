import React from "react";
export type ImageLoaderComponent = React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
}>;
export interface ImageElementProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
}
/**
 * Creates an image element with optional ImageLoader component
 * @param ImageLoader - Optional custom image loader component
 * @param props - Image properties including src, alt, className, etc.
 * @returns Image element (either custom ImageLoader or native img)
 */
export declare const createImageElement: (ImageLoader: ImageLoaderComponent | undefined, props: ImageElementProps) => React.ReactElement;
//# sourceMappingURL=image-loader-helper.d.ts.map