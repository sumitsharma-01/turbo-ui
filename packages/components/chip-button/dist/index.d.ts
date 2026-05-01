import React from "react";
export interface ButtonCTA {
    /** Button text content */
    text: string;
    /** Visual variant */
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white" | "surface";
    /** Button size */
    size?: "large" | "medium" | "small" | "xsmall";
    /** Button type */
    type?: "button" | "submit" | "reset";
    /** Leading icon identifier */
    leadingIcon?: string;
    /** Trailing icon identifier */
    trailingIcon?: string;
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
}
declare const ChipButton: React.FC<ButtonProps>;
export { ChipButton };
export default ChipButton;
//# sourceMappingURL=index.d.ts.map