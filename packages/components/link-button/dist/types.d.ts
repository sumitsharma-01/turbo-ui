import type { WidgetHeader } from "@/utils/widget-header";
export type LinkButtonSize = "xs" | "sm" | "md" | "lg";
export type LinkButtonTone = "brand" | "neutral" | "inverse" | "error" | "grey";
/** `pill`: outlined capsule (border follows text color / tone). */
export type LinkButtonType = "default" | "pill";
export interface LinkButtonProps {
    size?: LinkButtonSize;
    tone?: LinkButtonTone;
    /** Visual style; `pill` adds full-radius outline. Default: text-style link. */
    type?: LinkButtonType;
    widgetHeader?: WidgetHeader;
    onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    disabled?: boolean;
    trailingIconClass?: string;
    textWrapAllowed?: boolean;
    underline?: boolean;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map