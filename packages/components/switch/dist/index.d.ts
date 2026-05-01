import React from "react";
export interface SwitchProps {
    size?: "default" | "small";
    disabled?: boolean;
    label?: string;
    description?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onChecked?: (checked: boolean) => void;
}
declare const Switch: React.FC<SwitchProps>;
export default Switch;
//# sourceMappingURL=index.d.ts.map