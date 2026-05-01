import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
export interface Redirection {
    action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data?: Record<string, unknown>;
    ga?: Record<string, unknown>;
}
export interface InfoListCardCta {
    text?: string;
    rightIcon?: string;
    underline?: boolean;
    redirection?: Redirection;
}
export type InfoListCardLink = InfoListCardCta;
export interface InfoListCardText {
    text?: string;
    color?: string;
}
export interface InfoListCardMedia {
    url?: string;
    alt?: string;
}
export interface InfoListCardIcon {
    name?: string;
    color?: string;
    bgColor?: string;
}
export interface InfoListCardItem {
    id?: string | number;
    title?: InfoListCardText;
    subTitle?: InfoListCardText;
    ctas?: InfoListCardCta[];
    media?: InfoListCardMedia;
    icon?: InfoListCardIcon;
    description?: InfoListCardText;
    slotIcon?: string;
    slotImage?: string;
    showSlot?: boolean;
    links?: InfoListCardLink[];
    redirection?: Redirection;
}
export interface InfoListCardConfiguration {
    theme?: Mode;
    backgroundColor?: string;
}
export interface InfoListCardProps {
    widgetHeader?: WidgetHeader;
    configuration?: InfoListCardConfiguration;
    items: InfoListCardItem[];
    className?: string;
    maxLinksPerRow?: number;
    onItemClick?: (item: InfoListCardItem, index: number, event: React.MouseEvent<HTMLDivElement>) => void;
}
//# sourceMappingURL=types.d.ts.map