import type { ButtonCTA } from "@cspl/button";
import type { BadgeAppearance, BadgeBorderRadius, BadgeSize, BadgeVariant } from "@cspl/badge";
export interface Redirection {
    action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL" | "PHONE_CALL";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface ExpertDetailsCardText {
    text?: string;
    color?: string;
}
export interface ExpertDetailsCardWidgetHeader {
    text?: string;
    color?: string;
}
export interface ExpertDetailsCardMedia {
    url?: string;
    alt?: string;
}
export interface ExpertDetailsCardBadge {
    text?: string;
    leadingIcon?: string;
    trailingIcon?: string;
    variant?: BadgeVariant;
    appearance?: BadgeAppearance;
    size?: BadgeSize;
    borderRadius?: BadgeBorderRadius;
}
export interface ExpertDetailsCardInfoStripIcon {
    name?: string;
    color?: string;
}
export interface ExpertDetailsCardInfoStrip {
    icon?: ExpertDetailsCardInfoStripIcon;
    stripText?: ExpertDetailsCardText;
}
export interface ExpertDetailsCardCTAButton extends Omit<ButtonCTA, "text"> {
    text?: string;
    disabled?: boolean;
    redirection?: Redirection;
}
export interface ExpertDetailsCardProps {
    widgetHeader?: ExpertDetailsCardWidgetHeader;
    media?: ExpertDetailsCardMedia;
    badge?: ExpertDetailsCardBadge;
    title?: ExpertDetailsCardText;
    description?: ExpertDetailsCardText;
    infoStrip?: ExpertDetailsCardInfoStrip;
    cta?: ExpertDetailsCardCTAButton;
    ctas?: ExpertDetailsCardCTAButton[];
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onCTAButtonClick?: (button: ExpertDetailsCardCTAButton, index: number, event: React.MouseEvent<HTMLButtonElement>) => void;
}
//# sourceMappingURL=types.d.ts.map