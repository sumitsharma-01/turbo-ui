import type { WidgetHeader } from "@/utils/widget-header";
export type OtpInputConfiguration = {
    /** Full OTP value (e.g. "123456"). Controlled. */
    value: string;
    /** Number of digit slots (default 6). */
    digits?: number;
    /** Shown as "OTP sent to {contactIdentifier}" when provided. */
    contactIdentifier?: string;
    /** Custom message above the input (overrides contactIdentifier message when set). */
    messageText?: string;
    helperText?: string;
    errorText?: string;
    /** Shown next to the label when provided (e.g. "Optional"). */
    optionalText?: string;
    isDisabled?: boolean;
    isRequired?: boolean;
    error?: boolean;
    /** Placeholder character in empty slots (default "-"). */
    placeholder?: string;
    autoFocus?: boolean;
};
export type OtpInputProps = {
    configuration?: OtpInputConfiguration;
    widgetHeader?: WidgetHeader;
    className?: string;
    onChange?: (value: string) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    /** Called when all digits are filled (e.g. for auto-submit). */
    onComplete?: (value: string) => void;
};
//# sourceMappingURL=types.d.ts.map