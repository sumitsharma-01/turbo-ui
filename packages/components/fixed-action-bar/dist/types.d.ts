import type { ButtonCTA } from "@cspl/button";
export interface FixedActionBarProps {
    /** Primary call-to-action configuration */
    primaryCta: ButtonCTA;
    /** Secondary call-to-action configuration */
    secondaryCta: ButtonCTA;
    /** Primary button click handler */
    primaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Secondary button click handler */
    secondaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
//# sourceMappingURL=types.d.ts.map