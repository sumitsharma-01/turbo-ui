import React from "react";
export interface ButtonCoreProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
    /** Whether the button is disabled */
    disabled?: boolean;
    /** Whether the button is in loading state */
    loading?: boolean;
    /** Button type */
    type?: "button" | "submit" | "reset";
    /** Click handler - receives DOM event as first parameter */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Key down handler - receives DOM event as first parameter */
    onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
    /** Focus handler - receives DOM event as first parameter */
    onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
    /** Blur handler - receives DOM event as first parameter */
    onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
    /** Mouse down handler - receives DOM event as first parameter */
    onMouseDown?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Mouse up handler - receives DOM event as first parameter */
    onMouseUp?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Children to render inside the button */
    children: React.ReactNode;
    /** Custom class name */
    className?: string;
    /** Accessibility label */
    "aria-label"?: string;
    /** Accessibility described by */
    "aria-describedby"?: string;
    /** Accessibility expanded state */
    "aria-expanded"?: boolean;
    /** Accessibility pressed state */
    "aria-pressed"?: boolean;
    /** Accessibility busy state - automatically set when loading */
    "aria-busy"?: boolean;
}
/**
 * Headless button component that handles core button functionality
 * including events, states, and accessibility.
 *
 * This component provides no styling - it's meant to be wrapped by
 * styled button components like Button, IconButton, etc.
 */
declare const ButtonCore: React.ForwardRefExoticComponent<ButtonCoreProps & React.RefAttributes<HTMLButtonElement>>;
export { ButtonCore };
export default ButtonCore;
//# sourceMappingURL=index.d.ts.map