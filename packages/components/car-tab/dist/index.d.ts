import React from "react";
export interface CarTabProps {
    /** Vehicle registration number displayed in the tab */
    regNumber: string;
    /** Car thumbnail image — consumer provides via ImageLoader or <img> */
    carImage?: React.ReactNode;
    /** Whether this tab is the currently selected vehicle */
    selected?: boolean;
    /** Counter badge (shown only on unselected tabs when > 0) */
    badgeCount?: number;
    /** Click handler for tab selection */
    onClick?: () => void;
    /** Additional CSS classes */
    className?: string;
}
declare const CarTab: React.FC<CarTabProps>;
export default CarTab;
//# sourceMappingURL=index.d.ts.map