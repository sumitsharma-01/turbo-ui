import { cn } from "@/utils/cn";
import { flattenVariantStyles } from "@/utils/flatten";
import { ButtonCore } from "@cspl/button-core";
import { cva } from "class-variance-authority";
import React from "react";

// Define nested variant styles
const nestedButtonVariants = {
  primary: {
    base: "bg-brand-blue-300 text-white border border-solid",
    hover: "bg-brand-blue-400",
    focus: "ring-brand-blue-300",
  },
  secondary: {
    base: "text-brand-blue-300 bg-white border border-brand-blue-300 border-solid",
    hover: "border-brand-blue-400 text-brand-blue-400",
    focus: "ring-brand-blue-300",
  },
  tertiary: {
    base: "text-slate-900 border border-solid border-slate-900 bg-transparent",
    hover: "border-slate-600 text-slate-600",
    focus: "ring-slate-300",
  },
  descriptive: {
    base: "text-race-flame-700 border border-solid border-race-flame-700 ",
    hover: "bg-slate-50",
    focus: "ring-race-flame-200",
  },
  black: {
    base: "text-white bg-slate-900 overflow-hidden border border-transparent",
    hover: "bg-slate-600",
    focus: "ring-brand-blue-900 border-solid border-brand-blue-900",
  },
  translucent: {
    base: "text-white relative bg-white-alpha-10 overflow-hidden border border-transparent",
    hover: "bg-white-alpha-30",
    focus: "ring-white-alpha-20 border-solid border-white",
  },
  white: {
    base: "text-black bg-white overflow-hidden border border-transparent",
    hover: "bg-slate-900",
    focus: "ring-slate-600 border-sold",
  },
  surface: {
    base: "text-slate-900 bg-slate-900/[0.04] overflow-hidden border border-transparent",
    hover: "bg-slate-900/[0.08]",
    focus: "ring-slate-300",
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
    | "white"
    | "surface";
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

const buttonVariants = cva(
  "w-full inline-flex items-center justify-center gap-1 overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer transition-all duration-200 rounded-full",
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
        surface: flattenVariantStyles(nestedButtonVariants.surface),
      },
      size: {
        large: "py-3 px-4 text-base font-semibold",
        medium: "py-2 px-3.5 text-sm font-semibold md:text-fs-150",
        small: "py-2 px-3 text-xs font-semibold",
        xsmall: "py-1.5 px-3 text-xs font-semibold",
      },
      disabled: {
        true: "opacity-50 bg-neutral-50 text-slate-400 border-slate-200 border border-solid rounded-full cursor-not-allowed pointer-events-none select-none",
        false: "active:border-1 active:border-white",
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

// istanbul ignore file

const ChipButton: React.FC<ButtonProps> = ({
  cta,
  onClick,
  disabled = false,
  isLoading = false,
  loadingText = "Loading...",
}) => {
  // Destructure CTA properties with defaults
  const {
    text,
    variant = "primary",
    size = "large",
    type = "button",
    leadingIcon,
    trailingIcon,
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

  return (
    <ButtonCore
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      loading={isLoading}
      aria-label={isLoading ? loadingText : text}
    >
      {leadingIcon && (
        <span className={cn(leadingIcon, "w-4 h-4 text-base shrink-0")} />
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
        <span className={cn(trailingIcon, "w-4 h-4 text-base shrink-0")} />
      )}
    </ButtonCore>
  );
};

export { ChipButton };

//default export
export default ChipButton;
