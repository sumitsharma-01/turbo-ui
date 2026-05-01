export type SelectionType = "CHECKBOX" | "RADIO" | "checkbox" | "radio";
export type Theme = "LIGHT" | "DARK" | "light" | "dark";
export interface ChoiceItem {
    id: string;
    label: string;
    checked?: boolean;
    disabled?: boolean;
}
export interface WidgetHeader {
    title?: string;
}
export interface ChoiceListConfiguration {
    theme?: Theme;
    backgroundColor?: string;
    addExtraPadding?: boolean;
    isRequired?: boolean;
    selectionType?: SelectionType;
}
export interface Redirection {
    action?: string;
    data?: Record<string, unknown>;
}
export interface ChoiceListCTA {
    type?: "PRIMARY" | "SECONDARY" | "primary" | "secondary";
    text?: string;
    redirection?: Redirection;
}
export interface ChoiceListProps {
    widgetHeader?: WidgetHeader;
    configuration?: ChoiceListConfiguration;
    items?: ChoiceItem[];
    helperText?: string;
    cta?: ChoiceListCTA;
    className?: string;
    onItemChange?: (itemId: string, checked: boolean) => void;
    onPrimaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
//# sourceMappingURL=types.d.ts.map