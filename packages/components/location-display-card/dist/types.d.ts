export interface LocationDisplayCardProps {
    /** Main title text */
    title: string;
    /** Subtitle/address text */
    subtitle?: string;
    /** Distance information text */
    distanceText?: string;
    /** Showroom status information */
    showroomStatus?: {
        leftText: string;
        rightText?: string;
        statusColor: string;
    };
    /** Primary CTA configuration */
    primaryCta?: {
        text: string;
        leftIcon?: string;
        variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
        size?: "large" | "medium" | "small" | "xsmall";
        redirection?: {
            action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
            data: Record<string, unknown>;
            ga?: Record<string, unknown>;
        };
    };
    /** Secondary CTA configuration */
    secondaryCta?: {
        text: string;
        leftIcon?: string;
        variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
        size?: "large" | "medium" | "small" | "xsmall";
        redirection?: {
            action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
            data: Record<string, unknown>;
            ga?: Record<string, unknown>;
        };
    };
    /** Rating information */
    ratingData?: {
        icon: string;
        rating: string;
    };
    /** Click handlers */
    onPrimaryCtaClick?: () => void;
    onSecondaryCtaClick?: () => void;
}
//# sourceMappingURL=types.d.ts.map