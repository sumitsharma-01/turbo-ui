import React from "react";
export interface FilterChipProps {
    /** The main text label to display */
    label?: string;
    /** Optional caption text (shown in smaller font) */
    caption?: string;
    /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
    icon?: string;
    /** Custom icon image URL (alternative to icon font) */
    customIcon?: string;
    /** Whether to show background for the icon */
    showIconBg?: boolean;
    /** Whether the chip is in selected state */
    selected?: boolean;
    /** Inverse theme for dark backgrounds */
    inverse?: boolean;
    /** Whether the chip is disabled */
    disabled?: boolean;
    /** Click handler called when chip is clicked */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Unique identifier */
    id?: string;
    /** Additional CSS classes */
    className?: string;
    /** Custom image loader component */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const FilterChip: React.FC<FilterChipProps>;
export default FilterChip;
//# sourceMappingURL=index.d.ts.map