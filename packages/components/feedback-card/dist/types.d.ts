import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
export interface Media {
    url?: string;
    type?: "image";
    alt?: string;
}
export interface User {
    media?: Media;
    title?: string;
    description?: string;
}
export interface Rating {
    star: number;
    description?: string;
}
export interface Collapse {
    moreCtaText?: string;
    lessCtaText?: string;
}
export interface Body {
    header?: string;
    description?: string;
    collapse?: Collapse;
}
export interface FeedbackCardProperties {
    user?: User;
    rating?: Rating;
    body?: Body;
    media?: Media[];
}
export interface FeedbackCardConfiguration {
    theme?: Mode;
    backgroundColor?: string;
    addExtraPadding?: boolean;
    isRequired?: boolean;
    showDivider?: boolean;
    variant?: "responsive" | "mobile";
}
export interface FeedbackCardData {
    widgetHeader?: WidgetHeader;
    configuration?: FeedbackCardConfiguration;
    properties?: FeedbackCardProperties;
    helperText?: string;
}
export interface FeedbackCardContract {
    key: string;
    type: "FEEDBACK_CARD";
    data: FeedbackCardData;
}
export interface FeedbackCardProps {
    widgetHeader?: WidgetHeader;
    configuration?: FeedbackCardConfiguration;
    properties?: FeedbackCardProperties;
    helperText?: string;
    onBodyToggle?: (isExpanded: boolean) => void;
    className?: string;
    cardClassName?: string;
    titleClassName?: string;
    descriptionClassName?: string;
}
//# sourceMappingURL=types.d.ts.map