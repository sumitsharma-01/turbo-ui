import React from "react";
import type { AddressCardProps } from "@cspl/address-card";
import type { WidgetHeader } from "@/utils/widget-header";
export interface AddressCardListProps {
    /** Array of address items to display */
    items: AddressCardProps[];
    /** Additional CSS classes */
    className?: string;
    /** Click handler for address items - receives event, item and index */
    onClick?: (e: React.MouseEvent<HTMLDivElement>, item: AddressCardProps, index: number) => void;
    /** Widget header configuration for the list */
    widgetHeader?: WidgetHeader;
    onView?: (item: AddressCardProps, index: number) => void;
}
//# sourceMappingURL=types.d.ts.map