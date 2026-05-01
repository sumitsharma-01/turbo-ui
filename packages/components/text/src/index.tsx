import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color"> {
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

const textVariants = cva("", {
  variants: {
    italics: {
      true: "italic",
      false: "",
    },
  },
  defaultVariants: {
    italics: false,
  },
});

const Text: React.FC<TextProps> = ({
  text,
  color,
  italics,
  className,
  as: Component = "span",
  ...rest
}) => {
  const style: React.CSSProperties = {};

  if (color) {
    style.color = color;
  }

  return (
    <Component
      className={cn(textVariants({ italics }), className)}
      style={Object.keys(style).length > 0 ? style : undefined}
      {...rest}
    >
      {text}
    </Component>
  );
};

// Default export
export default Text;

// Named exports
export { Text };

// Export types
export type { TextConfig } from "@/utils/content-types";
