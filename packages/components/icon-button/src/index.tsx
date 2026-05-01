import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { ButtonCore } from "@cspl/button-core";

export interface IconButtonProps {
  /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
  icon?: string;
  /** Custom icon element - takes priority over icon prop */
  children?: React.ReactNode;
  /** Visual theme */
  theme?:
    | "light"
    | "dark"
    | "brand"
    | "brand-gradient"
    | "black"
    | "black-inverse"
    | "secondary-outline"
    | "secondary-outline-inverse"
    | "white"
    | "white-inverse"
    | "gray"
    | "gray-inverse"
    | "gray-secondary"
    | "gray-secondary-inverse"
    | "tertiary"
    | "tertiary-inverse"
    | "brand-secondary"
    | "brand-secondary-inverse"
    | "surface";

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

const iconButtonVariants = cva(
  "flex items-center justify-center transition-colors focus:outline-none !box-content p-1.5 shrink-0 clickBlur",
  {
    variants: {
      theme: {
        dark: "text-white bg-slate-900/33",
        light: "text-slate-900 focus:ring-gray-300 border border-slate-200",
        brand: "text-white bg-brand-blue-400",
        "brand-gradient":
          "text-white bg-brand-blue-300 [background-image:linear-gradient(0deg,_rgba(255,255,255,0)_0%,_rgba(255,255,255,0.20)_100%)]",
        black: "text-white bg-slate-950",
        "black-inverse": "text-white bg-slate-600",
        "secondary-outline": "text-slate-900 bg-white-500 border border-solid",
        "secondary-outline-inverse":
          "text-slate-900 bg-slate-100 border border-[#C4D6E5] border-solid",
        white: "text-slate-900 bg-white-500",
        "white-inverse": "text-slate-900 bg-white-alpha-90",
        gray: "text-white bg-white-alpha-20",
        "gray-inverse": "text-white bg-white-alpha-30",
        "gray-secondary": "text-slate-900 bg-brand-blue-25",
        "gray-secondary-inverse": "text-slate-900 bg-brand-blue-50",
        tertiary: "text-slate-900 bg-transparent",
        "tertiary-inverse": "text-slate-900 bg-slate-50",
        surface: "text-slate-900 bg-slate-900/[0.04]",
        "brand-secondary":
          "text-brand-blue-300 bg-white-500 border border-brand-blue-300 border-solid",
        "brand-secondary-inverse":
          "text-brand-blue-300 bg-white-500 border border-brand-blue-300 border-solid",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed pointer-events-none shadow-none",
        false: "cursor-pointer",
      },
      showBorder: {
        true: "",
        false: "border-0 bg-transparent",
      },
      style: {
        rounded: "rounded-full",
        square: "rounded-[11px]",
      },
      size: {
        xs: "h-80 w-80",
        sm: "h-200 w-200",
        base: "h-240 w-240",
        lg: "h-280 w-280",
        xl: "h-320 w-320",
        "2xl": "h-400 w-400",
        "3xl": "h-480 w-480",
      },
      shadow: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // Core themes
      { theme: "light", shadow: true, className: "shadow-none" },
      { theme: "dark", shadow: true, className: "shadow-none" },
      {
        theme: "brand",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },
      {
        theme: "brand-gradient",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },

      // Black variants
      {
        theme: "black",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
      },
      {
        theme: "black-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
      },

      // Secondary outline variants
      { theme: "secondary-outline", shadow: true, className: "shadow-none" },
      {
        theme: "secondary-outline-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },

      // White variants
      {
        theme: "white",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
      },
      {
        theme: "white-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
      },

      // Gray variants
      {
        theme: "gray",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_rgba(255,255,255,0.40)]",
      },
      {
        theme: "gray-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_rgba(255,255,255,0.40)]",
      },
      {
        theme: "gray-secondary",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },
      {
        theme: "gray-secondary-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },

      // Tertiary variants
      {
        theme: "tertiary",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },
      {
        theme: "tertiary-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },

      // Brand secondary variants
      {
        theme: "brand-secondary",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },
      {
        theme: "brand-secondary-inverse",
        shadow: true,
        className: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
      },
    ],
    defaultVariants: {
      theme: "light",
      disabled: false,
      showBorder: true,
      style: "rounded",
      size: "sm",
    },
  },
);

const IconButton: React.FC<IconButtonProps> = ({
  icon,
  children,
  theme = "dark",
  showBorder = true,
  disabled = false,
  onClick,
  ariaLabel,
  type = "button",
  style = "rounded",
  size = "sm",
  iconSize = "",
  shadow = false,
}) => {
  // Children (custom icons) take priority over icon prop (TTF icons)
  const content =
    children ||
    (icon && (
      <span
        className={cn(
          "icon",
          `icon-${icon}`,
          `${icon}`,
          iconSize ? `text-${iconSize}` : `icon-${size}`,
        )}
      />
    ));

  return (
    <ButtonCore
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      className={cn(
        iconButtonVariants({
          theme,
          disabled,
          showBorder,
          style,
          size,
          shadow,
        }),
      )}
    >
      {content}
    </ButtonCore>
  );
};

// Default export for convenience (still tree-shakable)
export default IconButton;
