import type { WidgetHeader } from "@/utils/widget-header";
export type TextAreaConfiguration = {
    helperText?: string;
    errorText?: string;
    optionalText?: string;
    isDisabled?: boolean;
    isRequired?: boolean;
    error?: boolean;
    placeholder?: string;
    value: string;
    autoFocus?: boolean;
    rows?: number;
    maxLength?: number;
    minLength?: number;
    showCharacterCounter?: boolean;
};
export type TextAreaProps = {
    configuration?: TextAreaConfiguration;
    widgetHeader?: WidgetHeader;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
};
//# sourceMappingURL=types.d.ts.map