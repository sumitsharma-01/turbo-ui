import React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
export interface DateSlotItem {
    title: string;
    subTitle: string;
    value: string;
    isDisabled?: boolean;
}
export type DateSlotSliderLayout = "slider" | "grid";
export interface DateSlotSliderProps {
    items: DateSlotItem[];
    selectedDate?: string;
    onDateSelect?: (e: React.MouseEvent, item: DateSlotItem, index: number) => void;
    showViewAll?: boolean;
    className?: string;
    widgetHeader?: WidgetHeader;
    /** Callback fired when an item comes into view */
    onView?: (item: DateSlotItem, index: number) => void;
    /** Layout variant: 'slider' (horizontal scroll) or 'grid' (3-column grid) */
    layout?: DateSlotSliderLayout;
}
declare const DateSlotSlider: React.FC<DateSlotSliderProps>;
export default DateSlotSlider;
//# sourceMappingURL=index.d.ts.map