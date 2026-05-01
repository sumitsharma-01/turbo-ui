import type { WidgetHeader } from "@/utils/widget-header";
import type { IconName } from "@cspl/theme";
import type { Mode } from "@/utils/mode";
import type { InputType } from "./constants";
export type InputFieldSectionProperties = {
    header?: {
        label?: string;
        info?: {
            icon?: string;
            detail?: string;
        };
        infoText?: string;
    };
    placeholder?: string;
    regex?: string;
    helperText?: string;
    max?: number;
    min?: number;
    errorMessage?: string;
    startIcon?: IconName;
    endIcon?: IconName;
};
export type InputFieldSectionConfiguration = {
    theme?: Mode;
    backgroundColor?: string;
    addExtraPadding?: boolean;
    isRequired?: boolean;
    isDisabled?: boolean;
    error?: boolean;
    value?: string;
    autoFocus?: boolean;
    rows?: number;
    inputType?: InputType;
};
export type InputFieldSectionProps = {
    configuration?: InputFieldSectionConfiguration;
    properties?: InputFieldSectionProperties;
    widgetHeader?: WidgetHeader;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLTextAreaElement | HTMLInputElement>, value: string) => void;
    onBlur?: (e: React.FocusEvent<HTMLTextAreaElement | HTMLInputElement>, value: string) => void;
    className?: string;
};
//# sourceMappingURL=types.d.ts.map