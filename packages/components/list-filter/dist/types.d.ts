/**
 * ListFilter Types
 */
/** Variant type for the selection control */
export type ListFilterVariant = "checkbox" | "radio";
/** Label configuration */
export interface LabelConfig {
    /** Label text */
    text: string;
}
/** SubText configuration - displayed after the label */
export interface SubTextConfig {
    /** SubText content */
    text: string;
}
/** Description configuration */
export interface DescriptionConfig {
    /** Description text */
    text: string;
}
/** Item configuration for bullet point rows */
export interface ItemConfig {
    /** Item text */
    text: string;
    /** Optional custom item color */
    color?: string;
}
/** Caption configuration */
export interface CaptionConfig {
    /** Caption text */
    text: string;
}
/** Media configuration for displaying an image */
export interface MediaConfig {
    /** URL of the image to display */
    url: string;
    /** Alt text for accessibility */
    alt?: string;
}
/** Configuration object for variant */
export interface ListFilterConfiguration {
    /** Variant type: "checkbox" (default) or "radio" */
    variant?: ListFilterVariant;
}
export interface ListFilterProps {
    /** Unique identifier for the filter item */
    id: string;
    /** Primary label configuration */
    label: LabelConfig;
    /** Optional sub-text shown inline after the label (e.g., city name) */
    subText?: SubTextConfig;
    /** Optional description configuration below the label */
    description?: DescriptionConfig;
    /** Optional bullet point items shown below the label */
    items?: (string | ItemConfig)[];
    /** Caption array to display inline (e.g., [{ text: "(388)" }]) */
    caption?: CaptionConfig[];
    /** Whether to show the NCAP star rating */
    showRating?: boolean;
    /** Number of filled stars (0-5, supports decimals like 4.5 for half stars) */
    rating?: number;
    /** Optional media object for displaying an image */
    media?: MediaConfig;
    /** Whether the filter item is selected */
    selected?: boolean;
    /** Whether the filter item is disabled */
    disabled?: boolean;
    /** Configuration object for variant */
    configuration?: ListFilterConfiguration;
    /** Callback when the filter item is clicked */
    onClick?: (id: string, selected: boolean) => void;
    /** Additional CSS class */
    className?: string;
    /** Width of the component */
    width?: string | number;
}
//# sourceMappingURL=types.d.ts.map