import React from "react";
export interface IconButtonProps {
    /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
    icon?: string;
    /** Custom icon element - takes priority over icon prop */
    children?: React.ReactNode;
    /** Visual theme */
    theme?: "light" | "dark" | "brand" | "brand-gradient" | "black" | "black-inverse" | "secondary-outline" | "secondary-outline-inverse" | "white" | "white-inverse" | "gray" | "gray-inverse" | "gray-secondary" | "gray-secondary-inverse" | "tertiary" | "tertiary-inverse" | "brand-secondary" | "brand-secondary-inverse" | "surface";
    /** Show border/background styling (useful for standalone icon buttons). Default: true */
    showBorder?: boolean;
    /** Whether the button is disabled */
    disabled?: boolean;
    /** Click handler - receives DOM event as first parameter */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Accessibility label */
    ariaLabel?: string;
    /** Button type */
    type?: "button" | "submit" | "reset";
    style?: "rounded" | "square";
    size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
    iconSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
    shadow?: boolean;
}
declare const IconButton: React.FC<IconButtonProps>;
export default IconButton;
//# sourceMappingURL=index.d.ts.map