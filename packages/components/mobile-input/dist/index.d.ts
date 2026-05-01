import * as React from "react";
export interface MobileInputChangeEvent {
    event: React.ChangeEvent<HTMLInputElement>;
    countryCode?: string;
}
export interface MobileInputProps {
    label?: string;
    required?: boolean;
    disabled?: boolean;
    error?: boolean;
    errorText?: string;
    success?: boolean;
    successText?: string;
    helperText?: string;
    value: string;
    placeholder?: string;
    maxLength?: number;
    name?: string;
    id?: string;
    showCountryCode?: boolean;
    autoFocus?: boolean;
    onChange?: (data: MobileInputChangeEvent) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}
export type MobileInputHandle = {
    focus: () => void;
    blur: () => void;
    getInput: () => HTMLInputElement | null;
};
declare const MobileInput: React.ForwardRefExoticComponent<MobileInputProps & React.RefAttributes<MobileInputHandle>>;
export default MobileInput;
//# sourceMappingURL=index.d.ts.map