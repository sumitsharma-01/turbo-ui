/**
 * Range Slider Types
 * A vertical range slider component with labels
 */
export interface RangeSliderItem {
    /** Unique identifier for the range item */
    id: string;
    /** Label text to display */
    label: string;
    /** The numeric value this item represents */
    value: number;
}
export interface RangeSliderProps {
    /** Array of range items to display */
    items: RangeSliderItem[];
    /** Currently selected minimum value index */
    minIndex?: number;
    /** Currently selected maximum value index */
    maxIndex?: number;
    /** Callback when the range selection changes */
    onChange?: (minIndex: number, maxIndex: number) => void;
    /** Callback when dragging starts */
    onDragStart?: () => void;
    /** Callback when dragging ends */
    onDragEnd?: () => void;
    /** Height of each row item in pixels */
    rowHeight?: number;
    /** Whether the slider is disabled */
    disabled?: boolean;
    /** Additional CSS class name */
    className?: string;
    /** Whether to show tick markers on the track */
    showMarkers?: boolean;
    /** Aria label for accessibility */
    ariaLabel?: string;
    /** Fixed width for the labels container in pixels (prevents layout shift) */
    labelWidth?: number;
}
export type HandleType = "min" | "max";
//# sourceMappingURL=types.d.ts.map