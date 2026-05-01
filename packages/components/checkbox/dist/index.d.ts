import * as React from "react";
export interface CheckboxProps {
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    id?: string;
    size?: "sm" | "md" | "lg" | "xl";
    label?: string;
    required?: boolean;
    className?: string;
    tabIndex?: number;
    onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement> | React.MouseEvent<HTMLDivElement>) => void;
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}
export default function Checkbox({ checked, indeterminate, onChange, onClick, disabled, id, size, label, required, className, tabIndex, }: CheckboxProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=index.d.ts.map