import React from "react";
import type { TagProps } from "@cspl/tag";
export interface OrbitSliderCardProps {
    title?: string;
    caption?: string;
    tag?: TagProps;
    description?: string;
    cta?: {
        text: string;
        redirection?: string;
        rightIcon?: string | undefined;
    };
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>, cta: {
        text: string;
        redirection?: string;
    }) => void;
}
declare const OrbitSliderCard: React.FC<OrbitSliderCardProps>;
export default OrbitSliderCard;
//# sourceMappingURL=index.d.ts.map