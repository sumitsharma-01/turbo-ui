import { type Mode } from "@/utils/mode";
import React from "react";
export interface CarouselConfiguration {
    autoPlay: boolean;
    autoPlayInterval: number;
    addExtraPadding: boolean;
    disableScaling?: boolean;
    showDots?: boolean;
    showArrows?: boolean;
    theme?: Mode;
}
export interface CarouselProps {
    children: React.ReactNode[];
    configuration?: CarouselConfiguration;
    slideWidth?: string;
    aspectRatio?: string | number | "auto";
    onChange?: (index: number) => void;
    onSlideClick?: (event: React.MouseEvent, index: number) => void;
    onPrev?: (index: number) => void;
    onNext?: (index: number) => void;
    marginBottom?: "none" | "bottom";
    className?: string;
    hideOverflow?: boolean;
}
declare const Carousel: React.FC<CarouselProps>;
export default Carousel;
//# sourceMappingURL=index.d.ts.map