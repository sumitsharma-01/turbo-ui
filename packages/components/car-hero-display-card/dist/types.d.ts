import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
/**
 * Props for the Car Hero Display Card component
 */
export interface CarHeroDisplayCardProps {
    /** Title text to display (max 35 characters, 1 line only) */
    title: string;
    /** Registration plate number (optional) */
    regPlateText?: string;
    /** Logo content or React element to display in the logo slot */
    logo?: React.ReactNode;
    /** Image content or React element to display in the image slot */
    imageContent?: React.ReactNode;
    /** Link button configuration (optional) */
    linkButton?: WidgetHeader;
    /** Click handler for link button */
    onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    /** Theme variant - light or dark */
    theme?: Mode;
    /** Additional CSS classes */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map