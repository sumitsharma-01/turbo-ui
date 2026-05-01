import React from "react";
export interface TimeSlotLabel {
    text: string;
    variant?: "warning" | "error" | "information";
}
export interface TimeSlotProps {
    title: string;
    label?: TimeSlotLabel;
    selected?: boolean;
    disabled?: boolean;
    onClick?: (e: React.MouseEvent) => void;
}
declare const TimeSlot: React.FC<TimeSlotProps>;
export default TimeSlot;
export { TimeSlot };
//# sourceMappingURL=index.d.ts.map