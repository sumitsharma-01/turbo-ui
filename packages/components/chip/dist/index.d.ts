import React from "react";
export interface ChipProps {
    /** The text label to display */
    label?: string;
    /** Unique identifier for the chip */
    id?: string;
    /** Top icon displayed above label (optional) */
    topIcon?: string;
    /** Leading icon as string */
    leadingIcon?: string;
    /** Trailing icon as string */
    trailingIcon?: string;
    /** Description text displayed below label (optional) */
    description?: string;
    /** Whether the chip is in active/selected state */
    active?: boolean;
    /** Whether the chip is disabled */
    disabled?: boolean;
    /** Size variant of the chip */
    size?: "default" | "medium" | "large";
    /** Theme variant of the chip */
    chipTheme?: "Red" | "Yellow" | "Green" | "Neutral" | "Outline";
    /** Click handler called when chip is clicked */
    onChipClick?: (id: string) => void;
    /** Additional CSS classes */
    className?: string;
    variant?: "default" | "inverse" | "translucent";
    /** Whether to show the border around the chip */
    showBorder?: boolean;
    isOpenedInIframe?: boolean;
    /** Optional custom image loader for topIcon/leadingIcon/trailingIcon when they are image URLs */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const Chip: React.FC<ChipProps>;
export default Chip;
//# sourceMappingURL=index.d.ts.map