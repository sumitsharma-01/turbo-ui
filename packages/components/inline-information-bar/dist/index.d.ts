import React from "react";
export interface InlineInformationBarProps {
    /** Information text to display */
    text?: string;
    /** Leading icon name (optional) */
    leadingIcon?: string;
    /** Leading icon size (optional, defaults to 'base'). Values: 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl' */
    leadingIconSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
    /** Trailing icon name (optional) */
    trailingIcon?: string;
    /** Trailing icon size (optional, defaults to 'base'). Values: 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl' */
    trailingIconSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
    /** Background color (hex, rgb, rgba, or CSS color name) */
    backgroundColor?: string;
    /** Linear gradient string (e.g., 'linear-gradient(180deg, #ff0000, #0000ff)') */
    backgroundGradient?: string;
    /** Background image URL */
    backgroundImage?: string;
    /** Additional CSS classes */
    className?: string;
}
declare const InlineInformationBar: React.FC<InlineInformationBarProps>;
export default InlineInformationBar;
//# sourceMappingURL=index.d.ts.map