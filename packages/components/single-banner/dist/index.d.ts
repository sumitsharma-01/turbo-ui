import { type Configuration, type Media, type Redirection, type WidgetHeader } from "@cspl/full-bleed-banner";
import React from "react";
export type { Configuration, Media, Redirection, } from "@cspl/full-bleed-banner";
export interface SingleBannerProps {
    media: Media;
    redirection: Redirection;
    configuration: Configuration & {
        addExtraPadding?: boolean;
    };
    widgetHeader?: WidgetHeader;
    onItemClick?: (event: React.MouseEvent, media: Media) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const SingleBanner: React.FC<SingleBannerProps>;
export default SingleBanner;
//# sourceMappingURL=index.d.ts.map