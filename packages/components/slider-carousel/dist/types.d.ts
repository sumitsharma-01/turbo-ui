import type React from "react";
export interface DotsConfiguration {
    active?: string;
    inactive?: string;
    gap?: string;
    bottom?: string;
}
export interface SliderCarouselProps {
    items: React.ReactNode[];
    /** When true, items loop infinitely. When false, stops at first/last slide. Defaults to true. */
    loop?: boolean;
    showDots?: boolean;
    dotsConfiguration?: DotsConfiguration;
    onChange?: (index: number) => void;
    onView?: (item: React.ReactNode, index: number) => void;
    onItemClick?: (e: React.MouseEvent, item: React.ReactNode, index: number) => void;
    currentIndex?: number;
    onIndexChange?: (index: number) => void;
    aspectRatioValue?: string;
}
export interface DragState {
    startX: number;
    isDragging: boolean;
}
//# sourceMappingURL=types.d.ts.map