import * as React from "react";
export interface RadioButtonProps {
    checked?: boolean;
    disabled?: boolean;
    id?: string;
    name?: string;
    value?: string;
    size?: "sm" | "md" | "lg";
    label?: string;
    required?: boolean;
    className?: string;
    tabIndex?: number;
    onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement> | React.MouseEvent<HTMLDivElement>) => void;
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}
export default function RadioButton({ checked, onChange, onClick, disabled, id, name, value, size, label, required, className, tabIndex, }: RadioButtonProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=index.d.ts.map