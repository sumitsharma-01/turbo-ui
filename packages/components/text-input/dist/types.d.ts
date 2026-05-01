import type { IconName } from "@cspl/theme";
import type { WidgetHeader, ListCTA } from "@/utils/widget-header";
export type TextInputConfiguration = {
    label?: string;
    helperText?: string;
    errorText?: string;
    isDisabled?: boolean;
    isRequired?: boolean;
    error?: boolean;
    placeholder?: string;
    value: string;
    autoFocus?: boolean;
    type?: React.HTMLInputTypeAttribute;
    maxLength?: number;
    leftIcon?: IconName;
    leftIconClick?: () => void;
    rightIcon?: IconName;
    rightIconClick?: () => void;
    leftImageUrl?: string;
    leftImageAlt?: string;
    cta?: ListCTA & {
        isDisabled?: boolean;
    };
    size?: "large" | "medium";
    variant?: "default" | "primary";
};
export type TextInputProps = {
    configuration?: TextInputConfiguration;
    widgetHeader?: WidgetHeader;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent, value: string) => void;
    onBlur?: (e: React.FocusEvent, value: string) => void;
    onCtaClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};
//# sourceMappingURL=types.d.ts.map