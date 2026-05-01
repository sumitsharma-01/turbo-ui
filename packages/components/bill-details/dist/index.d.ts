import React from "react";
export type BillLineItemState = "success" | "default" | "bold";
export interface BillLineItem {
    /** Label for the line item */
    label: string;
    /** Value/price to display */
    value: string;
    /** State for styling: 'success' (green), 'bold' (total row), 'default' */
    state?: BillLineItemState;
    /** Whether to show top divider before this item */
    showTopDivider?: boolean;
}
export interface BillDetailsConfiguration {
    /** Theme for the widget container */
    theme?: "light" | "dark";
    /** Whether to add extra vertical padding */
    addExtraPadding?: boolean;
    /** Custom background color */
    backgroundColor?: string;
}
export interface BillDetailsProps {
    /** Title of the bill details section */
    title?: string;
    /** Array of line items */
    lineItems: BillLineItem[];
    /** Widget key identifier */
    widgetKey?: string;
    /** Component type */
    type?: string;
    /** Component ID */
    componentId?: string;
    /** Configuration for the widget container */
    configuration?: BillDetailsConfiguration;
    /** Additional CSS classes */
    className?: string;
}
declare const BillDetails: React.FC<BillDetailsProps>;
export default BillDetails;
//# sourceMappingURL=index.d.ts.map