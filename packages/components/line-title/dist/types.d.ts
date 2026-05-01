import React from "react";
import type { Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export interface LineTitleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    widgetHeader?: WidgetHeader;
    mode?: Mode;
}
//# sourceMappingURL=types.d.ts.map