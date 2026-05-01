import React from "react";
export interface ButtonCTA {
    /** Button text content */
    text: string;
    /** Visual variant */
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    /** Button size */
    size?: "large" | "medium" | "small" | "xsmall";
    /** Button type */
    type?: "button" | "submit" | "reset";
    /** Leading icon identifier */
    leadingIcon?: string;
    /** Trailing icon identifier */
    trailingIcon?: string;
    /** Disable focus box-shadow/ring */
    disableFocusShadow?: boolean;
}
export interface ButtonProps {
    /** Call-to-action configuration containing visual and content properties */
    cta: ButtonCTA;
    /** Click handler - receives DOM event as first parameter */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Whether the button is disabled */
    disabled?: boolean;
    /** Whether the button is in loading state */
    isLoading?: boolean;
    /** Loading text to show when isLoading is true */
    loadingText?: string;
    /** Tab index */
    tabIndex?: number;
}
declare const Button: React.FC<ButtonProps>;
export { Button };
export default Button;
//# sourceMappingURL=index.d.ts.map