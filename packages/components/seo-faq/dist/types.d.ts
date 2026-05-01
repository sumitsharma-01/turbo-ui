export interface TextProperties {
    characterLimit?: number;
    lineLimit?: number;
}
export interface TextWithProperties {
    text: string;
    properties?: TextProperties;
}
export interface RedirectionAction {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export interface CTA {
    text: string;
    redirection: RedirectionAction;
}
export interface WidgetHeader {
    title: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: CTA;
}
export interface Configuration {
    gap?: number;
    backgroundColor?: string;
    openFirstByDefault?: boolean;
    theme?: string;
}
export interface SEOFAQItem {
    id: string;
    title: string;
    /** HTML string that will be rendered as inline HTML */
    description: string;
    leadingIcon?: string;
    leadingIconColor?: string;
}
export interface ViewGa {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export interface SEOFAQData {
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    items: SEOFAQItem[];
}
export interface SEOFAQWidget {
    key: string;
    type: "SEO_FAQ";
    data: SEOFAQData;
    viewGa?: ViewGa;
}
export interface SEOFAQProps {
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    items: SEOFAQItem[];
    className?: string;
    onView?: (item: SEOFAQItem, index: number) => void;
}
//# sourceMappingURL=types.d.ts.map