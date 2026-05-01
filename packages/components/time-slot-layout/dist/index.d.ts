import React from "react";
import type { WidgetHeader } from "@/utils/widget-header";
export interface TimeSlotLabel {
    text: string;
    variant?: "warning" | "error" | "information";
}
export interface TimeSlotData {
    title: string;
    value: string;
    label?: TimeSlotLabel;
    isDisabled?: boolean;
}
export interface TimeSlotSection {
    title?: string;
    subTitle?: string;
    subSections: TimeSlotData[];
}
export interface TimeSlotLayoutProps {
    sections: TimeSlotSection[];
    variant?: "single" | "range";
    selectedTime?: string;
    widgetHeader?: WidgetHeader;
    onClick?: (e: React.MouseEvent, slot: TimeSlotData, sectionIndex: number) => void;
}
declare const TimeSlotLayout: React.FC<TimeSlotLayoutProps>;
export default TimeSlotLayout;
export { TimeSlotLayout };
//# sourceMappingURL=index.d.ts.map