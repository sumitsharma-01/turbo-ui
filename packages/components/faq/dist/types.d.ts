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
    theme: string;
}
export interface FAQItem {
    id: string;
    title: string;
    description: string;
    leadingIcon?: string;
    leadingIconColor?: string;
}
export interface ViewGa {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export interface FAQData {
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    items: FAQItem[];
}
export interface FAQWidget {
    key: string;
    type: "FAQ";
    data: FAQData;
    viewGa?: ViewGa;
}
export interface FAQProps {
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    items: FAQItem[];
    className?: string;
    onView?: (item: FAQItem, index: number) => void;
}
//# sourceMappingURL=types.d.ts.map