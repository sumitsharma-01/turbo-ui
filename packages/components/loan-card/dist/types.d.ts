import type { IconName } from "@cspl/theme";
/**
 * Image object for the loan card thumbnail
 */
export interface LoanCardImage {
    /** Image URL */
    url?: string;
    /** Fallback image URL when url is missing or fails to load */
    fallbackUrl?: string;
    /** Alt text for accessibility */
    alt?: string;
}
/**
 * A single detail row in the loan card (label + value)
 */
export interface LoanDetailItem {
    /** Label text (e.g., "Loan Amount") */
    label: string;
    /** Formatted value (e.g., "₹7,95,100") */
    value: string;
}
export interface LoanCardProps {
    /** Thumbnail image (68x48 in design) */
    image?: LoanCardImage;
    /** Main title (H5, 15px) */
    title: string;
    /** Vehicle registration number displayed in RegPlate badge (accepts string) */
    registrationNumber?: string;
    /** Plain description text shown below title when no registration number (e.g. account number) */
    description?: string;
    /** Detail rows (label | value pairs) */
    details: LoanDetailItem[];
    /** Click handler for the navigation arrow / card */
    onClick?: () => void;
    /** Icon name for the right side action button; when omitted, no icon is shown */
    rightIcon?: IconName;
    /** Additional CSS class name for the card container */
    className?: string;
    /** Additional CSS class name for the icon button (overrides default bg, size, etc.) */
    iconButtonClassName?: string;
}
//# sourceMappingURL=types.d.ts.map