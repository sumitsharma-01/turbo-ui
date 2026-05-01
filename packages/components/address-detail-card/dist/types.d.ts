import type React from "react";
import type { ButtonCTA } from "@cspl/button";
export interface AddressDetailCardProps {
    /** The title/name of the address location */
    title: string;
    /** The detailed address text */
    subTitle: string;
    /** The detailed address text */
    description?: string;
    /** Leading icon - icon name string */
    icon?: string;
    /** CTA configuration for the secondary button in the address section */
    secondaryCta?: ButtonCTA;
    /** CTA configuration for the bottom primary button */
    cta?: ButtonCTA;
    /** Header strip configuration */
    strip?: {
        backgroundColor: string;
        text: string;
        icon?: string;
    };
    /** Click handler for the action button in address section */
    onActionButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Click handler for the bottom CTA button */
    onCtaButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
//# sourceMappingURL=types.d.ts.map