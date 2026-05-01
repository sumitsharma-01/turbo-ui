import type { ButtonCTA } from "@cspl/button";
import type { IconName } from "@cspl/theme";
export type LocationNudgeTheme = "light" | "dark";
export type LocationNudgeLayout = "mobile" | "desktop";
export type LocationNudgeCtaType = "cta_clicked_primary" | "cta_clicked_secondary";
export type LocationNudgeCtaPayload = ButtonCTA & {
    ctaType: LocationNudgeCtaType;
};
export interface LocationNudgeProps {
    icon?: IconName;
    title: string;
    subtitle?: string;
    theme?: LocationNudgeTheme;
    layout?: LocationNudgeLayout;
    desktopCurvePosition?: string | number;
    backgroundColor?: string;
    titleColor?: string;
    subTitleColor?: string;
    showClose?: boolean;
    primaryCta?: ButtonCTA;
    secondaryCta?: ButtonCTA;
    onCtaClick?: (cta: LocationNudgeCtaPayload) => void;
    onClose?: () => void;
}
//# sourceMappingURL=types.d.ts.map