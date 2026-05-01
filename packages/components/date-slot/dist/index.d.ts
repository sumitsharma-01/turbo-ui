import React from "react";
export interface DateSlotProps {
    title?: string;
    subTitle?: string;
    variant?: "default" | "view-all";
    selected?: boolean;
    isDisabled?: boolean;
    onClick?: (e: React.MouseEvent) => void;
}
declare const DateSlot: React.FC<DateSlotProps>;
export default DateSlot;
//# sourceMappingURL=index.d.ts.map