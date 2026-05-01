import React from "react";
export interface SnackbarSliderItem {
    id?: string;
    title: {
        text: string;
        color: string;
    };
    description: string;
    carImage?: string;
    imageAlt?: string;
    themeColor?: string;
    cta?: {
        text?: string;
        title?: string;
    };
    onAction?: () => void;
    onClose?: () => void;
    bottomBarGradient?: string;
}
export interface SnackbarSliderProps {
    items: SnackbarSliderItem[];
    onAction?: (item: SnackbarSliderItem) => void;
    onClose?: (item: SnackbarSliderItem) => void;
}
declare const SnackbarSlider: React.FC<SnackbarSliderProps>;
export default SnackbarSlider;
//# sourceMappingURL=index.d.ts.map