export interface DropdownOption {
    label: string;
    value: string;
    disabled?: boolean;
}
export interface DropdownProps {
    label?: string;
    placeholder?: string;
    options: DropdownOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string, option: DropdownOption) => void;
    disabled?: boolean;
    error?: boolean;
    errorText?: string;
    helperText?: string;
    isRequired?: boolean;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map