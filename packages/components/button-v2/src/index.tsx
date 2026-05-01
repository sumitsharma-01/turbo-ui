import { cn } from "@/utils/cn";
import { flattenVariantStyles } from "@/utils/flatten";
import { ButtonCore } from "@cspl/button-core";
import { cva } from "class-variance-authority";
import React from "react";

// Define nested variant styles
const nestedButtonVariants = {
  primary: {
    base: "bg-brand-base-alt text-primary-inverse",
    hover: "bg-brand-base-alt-hover",
    focus: "ring-border-brand-base-alt",
  },
  secondary: {
    base: "text-brand-base-alt bg-transparent border-brand-base-alt",
    hover: "bg-brand-subtler-hover border-brand-base-alt text-brand-base-alt",
    focus: "ring-border-brand-base-alt",
  },
  tertiary: {
    base: "text-primary border-secondary bg-transparent",
    hover: "bg-secondary-alpha-hover border-secondary text-primary",
    focus: "ring-border-secondary",
  },
  descriptive: {
    base: "text-danger-bold bg-danger-subtler border-danger-subtle",
    hover: "bg-danger-subtle",
    focus: "ring-border-danger-subtle",
  },
  black: {
    base: "text-primary-inverse bg-primary-inverse",
    hover: "bg-primary-inverse-hover",
    focus: "ring-border-primary-inverse",
  },
  translucent: {
    base: "text-primary bg-secondary-alpha",
    hover: "bg-secondary-alpha-hover",
    focus: "ring-border-secondary-alpha",
  },
  white: {
    base: "text-primary bg-primary",
    hover: "bg-primary-hover",
    focus: "ring-border-primary",
  },
};

// added for testing will be removed once icons are sorted

const Spinner: React.FC = () => (
  <svg
    className="animate-spin"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    width="16"
    height="16"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

export interface ButtonCTA {
  /** Button text content */
  text: string;
  /** Visual variant */
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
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

const buttonVariants = cva(
  "w-full inline-flex items-center justify-center overflow-hidden border border-transparent border-solid focus:outline-none cursor-pointer transition-all duration-200 clickBlur",
  {
    variants: {
      variant: {
        primary: flattenVariantStyles(nestedButtonVariants.primary),
        secondary: flattenVariantStyles(nestedButtonVariants.secondary),
        tertiary: flattenVariantStyles(nestedButtonVariants.tertiary),
        descriptive: flattenVariantStyles(nestedButtonVariants.descriptive),
        black: flattenVariantStyles(nestedButtonVariants.black),
        translucent: flattenVariantStyles(nestedButtonVariants.translucent),
        white: flattenVariantStyles(nestedButtonVariants.white),
      },
      size: {
        large: "py-12 px-16 rounded-alt-lg text-label-1-medium h-44 gap-6",
        medium: "py-10 px-16 rounded-alt-md text-label-1-medium h-40 gap-6",
        small: "py-8 px-12 rounded-alt-sm text-label-2-medium h-32 gap-4",
        xsmall: "py-6 px-12 rounded-alt-sm text-label-3-medium h-28 gap-4",
      },
      disabled: {
        true: "bg-disabled-subtle !text-disabled !border-disabled cursor-not-allowed pointer-events-none select-none",
        false: "",
      },
      loading: {
        true: "pointer-events-none select-none cursor-wait",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "large",
      disabled: false,
      loading: false,
    },
  },
);

const buttonIconSizeClasses = {
  large: "w-20 h-20",
  medium: "w-16 h-16",
  small: "w-14 h-14",
  xsmall: "w-12 h-12",
} as const;

// istanbul ignore file

const Button: React.FC<ButtonProps> = ({
  cta,
  onClick,
  disabled = false,
  isLoading = false,
  loadingText = "Loading...",
  tabIndex = 0,
}) => {
  // Destructure CTA properties with defaults
  const {
    text,
    variant = "primary",
    size = "large",
    type = "button",
    leadingIcon,
    trailingIcon,
    disableFocusShadow = false,
  } = cta;

  if (!text && !leadingIcon && !trailingIcon) {
    return null;
  }

  const buttonClasses = buttonVariants({
    variant,
    size,
    disabled: disabled && !isLoading, // Only apply disabled styling when actually disabled, not loading
    loading: isLoading,
  });
  const iconSizeClasses = buttonIconSizeClasses[size];

  return (
    <ButtonCore
      type={type}
      className={cn(
        buttonClasses,
        disableFocusShadow && "focus:ring-0 focus:shadow-none",
      )}
      onClick={onClick}
      disabled={disabled}
      loading={isLoading}
      aria-label={isLoading ? loadingText : text}
      tabIndex={tabIndex}
    >
      {leadingIcon && (
        <span
          className={cn(
            leadingIcon,
            iconSizeClasses,
            "flex-shrink-0 flex items-center justify-center",
          )}
        />
      )}
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Spinner />
          {loadingText && <span>{loadingText}</span>}
        </div>
      ) : (
        text
      )}
      {trailingIcon && (
        <span
          className={cn(
            trailingIcon,
            iconSizeClasses,
            "flex-shrink-0 flex items-center justify-center",
          )}
        />
      )}
    </ButtonCore>
  );
};

export { Button };

//default export
export default Button;
