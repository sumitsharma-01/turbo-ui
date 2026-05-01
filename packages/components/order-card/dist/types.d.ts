import React from "react";
import type { BadgeVariant, BadgeAppearance } from "@cspl/badge";
import type { ButtonCTA } from "@cspl/button";
import type { MediaConfig } from "@/utils/content-types";
export interface OrderCardCategory {
    text: string;
    leadingIcon?: React.ReactNode;
}
export interface OrderCardCarDetails {
    name: string;
    registrationNumber?: string;
    image?: MediaConfig;
}
export interface OrderCardStatus {
    text: string;
    variant?: BadgeVariant;
    appearance?: BadgeAppearance;
}
export interface OrderCardProps {
    /** Order ID displayed in the header (e.g., "Order #24324122") */
    orderId: string;
    /** Category badge shown in the top-right corner */
    category?: OrderCardCategory;
    /** Car details section with name, registration, and optional image */
    carDetails?: OrderCardCarDetails;
    /** Whether car details section is visible. Defaults to !!carDetails */
    carDetailsVisible?: boolean;
    /** Item count text (e.g., "1x Item") */
    itemText?: string;
    /** Status badge (e.g., "In progress") */
    status?: OrderCardStatus;
    /** Label for the amount row (e.g., "Total Amount paid") */
    amountLabel?: string;
    /** Formatted amount string (e.g., "₹4,300") */
    amount?: string;
    /** CTA button configuration */
    cta?: ButtonCTA;
    /** Click handler for the CTA button */
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Click handler for the entire card */
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    /** Additional CSS classes */
    className?: string;
    /** Image loader component for Next.js Image compatibility */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>;
}
//# sourceMappingURL=types.d.ts.map