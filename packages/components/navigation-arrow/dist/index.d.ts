import React from "react";
import { type Mode } from "@/utils/mode";
export interface NavigationArrowProps {
    direction: "left" | "right";
    onClick: () => void;
    theme?: Mode;
    className?: string;
    disabled?: boolean;
    ariaLabel?: string;
    showShadow?: boolean;
    showGradient?: boolean;
}
declare const NavigationArrow: React.FC<NavigationArrowProps>;
export default NavigationArrow;
//# sourceMappingURL=index.d.ts.map