import React from "react";
export interface TextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color"> {
    /** Text content to display */
    text: string;
    /** Text color (hex, rgb, or named color) */
    color?: string;
    /** Whether text should be italicized */
    italics?: boolean;
    /** Additional CSS classes for custom styling (font-size, etc.) */
    className?: string;
    /** HTML element to render (default: span) */
    as?: "span" | "p" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}
declare const Text: React.FC<TextProps>;
export default Text;
export { Text };
export type { TextConfig } from "@/utils/content-types";
//# sourceMappingURL=index.d.ts.map