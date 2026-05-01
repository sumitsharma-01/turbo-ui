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
export interface TabbedFAQItem {
    id: string;
    title: string;
    /** HTML string that will be rendered as inline HTML */
    description: string;
    subTitle?: string;
    tag?: string;
    leadingIcon?: string;
    leadingIconColor?: string;
}
export interface TabbedFAQTab {
    iid: string;
    text: string;
    key: string;
    icon?: string;
    items: TabbedFAQItem[];
    id: string;
}
export interface ViewGa {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export interface TabbedFAQData {
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    tabs: TabbedFAQTab[];
}
export interface TabbedFAQWidget {
    key: string;
    type: "TABBED_FAQ";
    data: TabbedFAQData;
    viewGa?: ViewGa;
}
export interface TabbedFAQProps {
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    tabs: TabbedFAQTab[];
    className?: string;
    onView?: (item: TabbedFAQItem, index: number, tabId: string) => void;
    onTabChange?: (tabId: string) => void;
}
//# sourceMappingURL=types.d.ts.map