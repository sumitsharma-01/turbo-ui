import React from "react";
import { cn } from "@/utils/cn";
import { ButtonCore } from "@cspl/button-core";
import { socialButtonVariants } from "./styles";

// Spinner component for loading state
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
  /** Accessibility label */
}

const SocialButton: React.FC<SocialButtonProps> = ({
  cta,
  onClick,
  disabled = false,
  isLoading = false,
  loadingText = "",
  className,
}) => {
  // Destructure CTA properties with defaults
  const {
    text,
    variant = "default",
    size = "large",
    type = "button",
    leadingIcon,
    trailingIcon,
  } = cta;

  if (!text && !leadingIcon && !trailingIcon) {
    return null;
  }

  const buttonClasses = cn(
    socialButtonVariants({
      variant,
      size,
      disabled: disabled && !isLoading, // Only apply disabled styling when actually disabled, not loading
      loading: isLoading,
    }),
    className,
  );

  return (
    <ButtonCore
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      loading={isLoading}
      aria-label={"social-button"}
    >
      {leadingIcon && (
        <img
          className="relative w-5 h-5 flex-shrink-0"
          alt=""
          src={leadingIcon}
        />
      )}

      <span className="relative flex-1 text-base font-semibold text-center">
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <Spinner />
            {loadingText && <span>{loadingText}</span>}
          </div>
        ) : (
          text
        )}
      </span>

      {trailingIcon && (
        <img
          className="relative w-5 h-5 flex-shrink-0"
          alt=""
          src={trailingIcon}
        />
      )}
    </ButtonCore>
  );
};

// Default export for convenience (still tree-shakable)
export default SocialButton;
