import React from "react";
import type { MediaConfig } from "@/utils/content-types";
export interface MobileHeaderProps {
    headerWidget: {
        leftAction: React.ReactNode;
        rightActions: React.ReactNode[];
        theme: "light" | "dark";
        sticky?: boolean;
        logo?: MediaConfig;
        onLogoClick?: () => void;
    };
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const MobileHeader: React.FC<MobileHeaderProps>;
export default MobileHeader;
//# sourceMappingURL=index.d.ts.map