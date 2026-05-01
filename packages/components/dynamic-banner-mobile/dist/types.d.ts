import type { WidgetHeader } from "@/utils/widget-header";
export interface Configuration {
    theme?: "light" | "dark";
    backgroundColor?: string;
}
export interface Title {
    text: string;
    subTitle?: string;
    description?: string;
}
export interface DynamicBannerMobileProps {
    title?: Title;
    widgetHeader?: WidgetHeader;
    configuration?: Configuration;
    widgetSlot?: React.ReactNode;
    widgetUrl?: string;
    onWidgetClick?: () => void;
}
//# sourceMappingURL=types.d.ts.map