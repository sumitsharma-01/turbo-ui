import React from "react";
export interface SocialButtonCTA {
    /** Button text content */
    text: string;
    /** Visual variant */
    variant?: "default" | "primary" | "secondary";
    /** Button size */
    size?: "large" | "medium" | "small" | "xsmall";
    /** Button type */
    type?: "button" | "submit" | "reset";
    /** Leading icon URL/path */
    leadingIcon?: string;
    /** Trailing icon URL/path */
    trailingIcon?: string;
}
export interface SocialButtonProps {
    /** Call-to-action configuration containing visual and content properties */
    cta: SocialButtonCTA;
    /** Click handler - receives DOM event as first parameter */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Whether the button is disabled */
    disabled?: boolean;
    /** Whether the button is in loading state */
    isLoading?: boolean;
    /** Loading text to show when isLoading is true */
    loadingText?: string;
    /** Additional CSS classes */
    className?: string;
}
declare const SocialButton: React.FC<SocialButtonProps>;
export default SocialButton;
//# sourceMappingURL=index.d.ts.map