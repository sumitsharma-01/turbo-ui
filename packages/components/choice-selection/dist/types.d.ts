import type { WidgetHeader as BaseWidgetHeader } from "@/utils/widget-header";
export interface Redirection {
    action?: string;
    data?: Record<string, unknown>;
}
export interface CTA {
    type?: string;
    text?: string;
    redirection?: Redirection;
    leadingIcon?: string;
    trailingIcon?: string;
}
export interface WidgetHeader extends Omit<BaseWidgetHeader, "variant"> {
    variant?: "small" | "large";
}
export interface ChoiceItem {
    id: string;
    label: string;
    icon?: string;
    description?: string;
}
export interface ChoiceSelectionData {
    widgetHeader?: WidgetHeader;
    configuration?: {
        theme?: "light" | "dark";
        backgroundColor?: string;
        addExtraPadding?: boolean;
        isRequired?: boolean;
    };
    isMultiple?: boolean;
    items: ChoiceItem[];
    helperText?: string;
    cta?: CTA;
}
export interface ChoiceSelectionProps {
    key?: string;
    type: "CHOICE_SELECTION";
    data: ChoiceSelectionData;
    onCtaClick?: (selectedIds: string[]) => void;
    onChipSelection?: (selectedChoice: ChoiceItem, selectedIds: string[]) => void;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map