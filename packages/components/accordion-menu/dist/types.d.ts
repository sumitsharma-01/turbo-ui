/**
 * AccordionMenu Types
 */
import type React from "react";
import type { IconConfig, TextConfig } from "@/utils/content-types";
export interface AccordionMenuItem {
    /** Unique identifier for the item */
    id: string;
    /** Primary label configuration */
    label: TextConfig;
    /** Optional sub-text displayed to the right of the label */
    subText?: TextConfig;
    /** Optional description configuration */
    description?: TextConfig;
    /** Caption array (only first element is used) */
    caption?: TextConfig[];
    /** Optional icon configuration */
    icon?: IconConfig;
    /** Whether this item is selected */
    selected?: boolean;
    /** Whether this item is disabled */
    disabled?: boolean;
}
export interface AccordionMenuProps {
    /** Unique identifier for the accordion */
    id: string;
    /** Header item data */
    header: AccordionMenuItem;
    /** Nested child items */
    items?: AccordionMenuItem[];
    /** Whether the accordion is expanded */
    expanded?: boolean;
    /** Whether the header checkbox is checked (indeterminate if some children selected) */
    headerSelected?: boolean;
    /** Callback when expand/collapse button is clicked */
    onToggle?: (e: React.MouseEvent<HTMLDivElement>, item: AccordionMenuItem) => void;
    /** Callback when header checkbox is clicked */
    onHeaderSelect?: (id: string, selected: boolean) => void;
    /** Callback when a nested child checkbox is clicked */
    onChildSelect?: (accordionId: string, childId: string, selected: boolean) => void;
    /** Additional CSS class */
    className?: string;
    /** Whether the accordion is disabled */
    disabled?: boolean;
    /** Width of the component */
    width?: string | number;
}
//# sourceMappingURL=types.d.ts.map