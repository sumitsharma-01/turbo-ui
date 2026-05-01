import type React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
import type { BadgeProps } from "@cspl/badge";
export interface ValuationCardProps {
    /** Small overhead text */
    heading?: string;
    /** Left image URL for heading section */
    leftImage?: string;
    /** Right image URL for heading section */
    rightImage?: string;
    /** Main title/heading (required) */
    title: string;
    /** Optional badge from @cspl/badge */
    badge?: BadgeProps;
    /** Link button config (takes priority if provided) */
    cta?: WidgetHeader;
    /** Description text (11px medium, shown only if no CTA) */
    description?: string;
    /** Additional styling */
    className?: string;
    /** Callback when CTA is clicked */
    onCtaClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    /** Optional image loader component (e.g., Next.js Image) */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map