import { type CardBadge, type ContextualCardProps as ContextualCardItemProps, type CTA, type LeftBadge, type Media } from "@cspl/contextual-card";
import React from "react";
export type { CardBadge, CTA, LeftBadge, Media };
export type ContextualCardItem = ContextualCardItemProps;
export interface SliderConfiguration {
    backgroundColor: string;
}
export interface ContextualCardSliderProps {
    configuration: SliderConfiguration;
    items: ContextualCardItem[];
    action: {
        onCtaClick?: (e: React.MouseEvent<HTMLDivElement>, item: ContextualCardItem) => void;
        onIconButtonClick?: (e: React.MouseEvent<HTMLButtonElement>, item: ContextualCardItem) => void;
        onCardClick?: (e: React.MouseEvent<HTMLDivElement>, item: ContextualCardItem) => void;
        onView?: (item: ContextualCardItem, index: number) => void;
    };
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    trim?: string;
}
declare const ContextualCardSlider: React.FC<ContextualCardSliderProps>;
export default ContextualCardSlider;
//# sourceMappingURL=index.d.ts.map