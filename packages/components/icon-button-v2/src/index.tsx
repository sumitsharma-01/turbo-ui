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
  "flex items-center justify-center transition-colors focus:outline-none !box-content p-6 shrink-0 clickBlur",
  {
    variants: {
      theme: {
        dark: "text-primary-inverse bg-secondary-inverse-alpha",
        light: "text-primary bg-primary border border-secondary",
        brand:
          "text-primary-inverse bg-brand-base-alt hover:bg-brand-base-alt-hover",
        "brand-gradient":
          "text-primary-inverse bg-brand-base-alt hover:bg-brand-base-alt-hover",
        black:
          "text-primary-inverse bg-primary-inverse hover:bg-primary-inverse-hover",
        "black-inverse":
          "text-primary-inverse bg-secondary-inverse hover:bg-secondary-inverse-hover",
        "secondary-outline":
          "text-primary bg-primary border border-secondary border-solid hover:bg-primary-hover",
        "secondary-outline-inverse":
          "text-primary-inverse bg-transparent border border-secondary-inverse border-solid hover:bg-secondary-inverse-alpha-hover",
        white: "text-primary bg-primary hover:bg-primary-hover",
        "white-inverse": "text-primary bg-primary hover:bg-primary-hover",
        gray: "text-primary-inverse bg-secondary-inverse-alpha hover:bg-secondary-inverse-alpha-hover",
        "gray-inverse":
          "text-primary-inverse bg-secondary-inverse-alpha hover:bg-secondary-inverse-alpha-hover",
        "gray-secondary":
          "text-primary bg-secondary-alpha hover:bg-secondary-alpha-hover",
        "gray-secondary-inverse":
          "text-primary bg-secondary-alpha hover:bg-secondary-alpha-hover",
        tertiary: "text-primary bg-transparent hover:bg-secondary-alpha-hover",
        "tertiary-inverse":
          "text-primary-inverse bg-transparent hover:bg-secondary-inverse-alpha-hover",
        surface:
          "text-primary bg-secondary-alpha hover:bg-secondary-alpha-hover",
        "brand-secondary":
          "text-brand-base-alt bg-primary border border-brand-base-alt border-solid hover:bg-brand-subtler-hover",
        "brand-secondary-inverse":
          "text-brand-base-alt bg-primary border border-brand-base-alt border-solid hover:bg-brand-subtler-hover",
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
        square: "rounded-110",
      },
      size: {
        xs: "h-8 w-8",
        sm: "h-12 w-12",
        base: "h-16 w-16",
        lg: "h-20 w-20",
        xl: "h-28 w-28",
        "2xl": "h-32 w-32",
        "3xl": "h-48 w-48",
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
        className: "shadow-focus-brand",
      },
      {
        theme: "brand-gradient",
        shadow: true,
        className: "shadow-focus-brand",
      },

      // Black variants
      {
        theme: "black",
        shadow: true,
        className: "shadow-focus-neutral",
      },
      {
        theme: "black-inverse",
        shadow: true,
        className: "shadow-focus-neutral",
      },

      // Secondary outline variants
      { theme: "secondary-outline", shadow: true, className: "shadow-none" },
      {
        theme: "secondary-outline-inverse",
        shadow: true,
        className: "shadow-focus-brand",
      },

      // White variants
      {
        theme: "white",
        shadow: true,
        className: "shadow-focus-neutral",
      },
      {
        theme: "white-inverse",
        shadow: true,
        className: "shadow-focus-neutral",
      },

      // Gray variants
      {
        theme: "gray",
        shadow: true,
        className: "shadow-focus-inverse",
      },
      {
        theme: "gray-inverse",
        shadow: true,
        className: "shadow-focus-inverse",
      },
      {
        theme: "gray-secondary",
        shadow: true,
        className: "shadow-focus-brand",
      },
      {
        theme: "gray-secondary-inverse",
        shadow: true,
        className: "shadow-focus-brand",
      },

      // Tertiary variants
      {
        theme: "tertiary",
        shadow: true,
        className: "shadow-focus-brand",
      },
      {
        theme: "tertiary-inverse",
        shadow: true,
        className: "shadow-focus-brand",
      },

      // Brand secondary variants
      {
        theme: "brand-secondary",
        shadow: true,
        className: "shadow-focus-brand",
      },
      {
        theme: "brand-secondary-inverse",
        shadow: true,
        className: "shadow-focus-brand",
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
