import React from "react";
import type { ButtonCTA } from "@cspl/button";
interface Media {
    url?: string;
    type?: string;
    alt?: string;
    fallbackUrl?: string;
    id?: string;
}
interface TextField {
    text?: string;
}
interface Configuration {
    theme?: "dark" | "light";
}
interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL" | string;
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
interface CTA {
    text?: string;
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
    variant?: ButtonCTA["variant"];
}
export interface OfferDetailCardProps {
    /** Background media image */
    media?: Media;
    /** Optional logo image displayed at the top */
    logo?: Media;
    /** Configuration object */
    configuration?: Configuration;
    /** Optional left icon class name displayed before title */
    leftIcon?: string;
    /** Main title text */
    title?: TextField;
    /** Subtitle text below title */
    subtitle?: TextField;
    /** Body subtitle text above amount */
    bodySubtitle?: TextField;
    /** Amount text (e.g., "₹Amount") */
    amount?: TextField;
    /** Call-to-action button configuration */
    cta?: CTA;
    /** CTA button click handler */
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>, redirection?: Redirection) => void;
    /** Card click handler */
    onCardClick?: () => void;
    /** Custom image loader component */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
export type { Media, TextField, Configuration, Redirection, CTA };
declare const OfferDetailCard: React.FC<OfferDetailCardProps>;
export default OfferDetailCard;
//# sourceMappingURL=index.d.ts.map