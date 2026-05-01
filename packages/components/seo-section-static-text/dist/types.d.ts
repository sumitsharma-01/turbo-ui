import type { WidgetHeader } from "@/utils/widget-header";
export interface SeoSectionConfiguration {
    isCollapsable: boolean;
    lineClamp?: number;
    theme?: "light" | "dark";
    backgroundColor?: string;
    size?: "default" | "compact";
    className?: string;
    padding?: "default" | "custom" | "no";
}
export interface SeoSectionData {
    configuration: SeoSectionConfiguration;
    ATF: string;
}
export interface SeoSectionContract {
    key: string;
    type: "SEO_SECTION_STATIC_CONTENT";
    data: SeoSectionData;
}
export interface SeoSectionStaticTextProps {
    configuration: SeoSectionConfiguration;
    ATF: string;
    widgetHeader?: WidgetHeader;
    onItemClick?: () => void;
    isInlineButton?: boolean;
    /** Optional children to render at the end of the content (inside collapsible area) */
    children?: React.ReactNode;
}
//# sourceMappingURL=types.d.ts.map