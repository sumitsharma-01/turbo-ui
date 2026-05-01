import type { ChangeEvent, KeyboardEvent, MouseEvent } from "react";
import type { IconName } from "@cspl/theme";
export interface ListFilterCardCta {
    /** Header action text, e.g. "Delete" */
    text: string;
    /** Optional leading icon shown before the action text */
    leadingIcon?: IconName;
}
export interface ListFilterCardTitle {
    /** Header title copy, e.g. "My preference" */
    text: string;
    /** Optional leading icon shown before the title text */
    icon?: IconName;
}
export interface ListFilterCardData {
    /** Optional identifier useful when rendering cards as a list */
    id?: string | number;
    /** Main heading configuration shown inside the colored header */
    title: ListFilterCardTitle;
    /** Visible filter labels rendered as pills */
    filters?: string[];
    /** Number of pills to show before collapsing the rest into a "+N more" label */
    maxTagsCount?: number;
    /** Primary footer label, e.g. "210 cars" */
    totalLabel: string;
    /** Optional accent footer label, e.g. "40+ cars added" */
    highlightedLabel?: string;
    /** Optional header action configuration */
    cta?: ListFilterCardCta;
    /** Renders the circular selection indicator shown in the design */
    showSelectionIndicator?: boolean;
    /** Controlled state for the selection indicator */
    selected?: boolean;
    className?: string;
}
export type ListFilterCardCallbackItem = ListFilterCardData;
export interface ListFilterCardProps extends ListFilterCardData {
    /** Called when the selection indicator is toggled */
    onSelectionChange?: (event?: ChangeEvent<HTMLInputElement> | MouseEvent<HTMLDivElement>, item?: ListFilterCardCallbackItem, selected?: boolean) => void;
    /** Called when the header action is clicked */
    onActionClick?: (event?: MouseEvent<HTMLElement>, item?: ListFilterCardCallbackItem) => void;
    /** Called when the overflow label is clicked */
    onOverflowClick?: (event?: MouseEvent<HTMLElement>, item?: ListFilterCardCallbackItem) => void;
    /** Makes the full card clickable */
    onClick?: (event?: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>, item?: ListFilterCardCallbackItem) => void;
}
//# sourceMappingURL=types.d.ts.map