import React from "react";
import { type Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
import { type ButtonCTA } from "@cspl/button";
export interface BannerWidgetProps {
    children: React.ReactNode;
    theme?: Mode;
    showHeader?: boolean;
    showCta?: boolean;
    widgetHeader?: WidgetHeader;
    cta?: ButtonCTA;
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onHeaderCtaClick?: (e: React.MouseEvent<HTMLAnchorElement>, widgetHeader?: WidgetHeader) => void;
    className?: string;
}
declare const BannerWidget: React.FC<BannerWidgetProps>;
export default BannerWidget;
//# sourceMappingURL=index.d.ts.map