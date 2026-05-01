import type { ComponentProps } from "react";
/**
 * Configuration for a single info item in the card
 */
export interface InfoItem {
    /** Description label (smaller text above main label) */
    description: string;
    /** Main label text */
    label: string;
}
/**
 * Configuration for the title section in the header
 */
export interface TitleConfig {
    /** Optional description text (smaller text above main label) */
    description?: string;
    /** Optional main label text */
    label?: string;
    /** Optional CSS classes for the title container */
    className?: string;
    /** Optional CSS classes for the description text */
    descriptionClassName?: string;
    /** Optional CSS classes for the label text */
    labelClassName?: string;
}
/**
 * Props for the FetchedInfoCard component
 */
export interface FetchedInfoCardProps {
    /** Card title configuration (supports both string and TitleConfig for backward compatibility) */
    title?: string | TitleConfig;
    /** Array of info items to display */
    items: InfoItem[];
    /** Optional link button props (rendered via @cspl/link-button) */
    linkButton?: ComponentProps<typeof import("@cspl/link-button").default>;
    /** Whether to show the header row */
    showHeader?: boolean;
    /** Additional CSS classes */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map