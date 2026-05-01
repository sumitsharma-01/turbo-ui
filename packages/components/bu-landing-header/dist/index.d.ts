import React from "react";
export interface BuLandingHeaderProps {
    title?: string;
    leftIcon?: string;
    rightIcon?: string;
    onLeftIconClick?: () => void;
    onRightIconClick?: () => void;
    titleAlignment?: "left" | "center";
    backgroundColor?: string;
    className?: string;
    theme?: "dark" | "light";
    showBorder?: boolean;
}
declare const BuLandingHeader: React.FC<BuLandingHeaderProps>;
export default BuLandingHeader;
//# sourceMappingURL=index.d.ts.map