/* istanbul ignore file */
import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { iconVariants } from "./styles";

export interface SearchInputProps {
  /** Placeholder configuration */
  placeholder?: string;
  /** Current search value */
  value?: string;
  /** Input change handler */
  onChange?: (value: string) => void;
  /** Search click handler */
  onSearchClick?: (value: string) => void;
  /** Theme variant */
  theme?: "light" | "dark";
  /** Size variant */
  size?: "small" | "large";
  /** Disabled state */
  disabled?: boolean;
  /** Error state — applies a Race flame/700 border on the input container */
  error?: boolean;
  /** Input name attribute */
  name?: string;

  /** Typing speed in milliseconds per character */
  typingSpeed?: number;
  /** Pause duration after typing completes in milliseconds */
  pauseDuration?: number;
  /** Clearing speed in milliseconds per character */
  clearingSpeed?: number;
  /** Show search icon */
  showIcon?: boolean;
  className?: string;
  leftIcon?: string;
  leftIconClick?: () => void;
  rightIcon?: string;
  rightIconClick?: () => void;
}

const searchInputVariants = cva(
  "flex gap-2 items-center shadow-sm border w-full transition-colors focus-within:transition-none focus-within:border-lego-color-border-brand-primary-rest",
  {
    variants: {
      theme: {
        light: "border-gray-300 bg-white hover:border-gray-400",
        dark: "border-gray-300 bg-white-alpha-10 hover:border-gray-500",
      },
      size: {
        small: "px-3 py-2.5 text-sm font-normal rounded-lego-input-sm",
        large: "px-3 py-3 text-base font-normal rounded-lego-input-lg",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "cursor-text",
      },
      error: {
        true: "!border-race-flame-700 hover:!border-race-flame-700 focus-within:!border-race-flame-700",
        false: "",
      },
    },
    defaultVariants: {
      theme: "light",
      size: "large",
      disabled: false,
      error: false,
    },
  },
);

const inputVariants = cva(
  "w-full outline-none bg-transparent placeholder:transition-colors w-full",
  {
    variants: {
      theme: {
        light: "text-gray-900 placeholder:text-gray-500",
        dark: "text-white placeholder:text-gray-400",
      },
      size: {
        small: "text-sm font-normal",
        large: "text-base font-normal",
      },
    },
    defaultVariants: {
      theme: "light",
      size: "large",
    },
  },
);

const searchIconVariants = cva(
  "magnifying-glass-outline icon-xl transition-colors",
  {
    variants: {
      theme: {
        light: "text-gray-500",
        dark: "text-gray-400",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder,
  value = "",
  onChange,
  onSearchClick,
  theme = "dark",
  size = "large",
  disabled = false,
  error = false,
  name = "search",
  showIcon = true,
  className,
  leftIcon,
  leftIconClick,
  rightIcon,
  rightIconClick,
}) => {
  const [internalValue, setInternalValue] = React.useState(value);

  // Typewriter animation state

  const searchValue = onChange ? value : internalValue;
  // Sync external value changes
  React.useEffect(() => {
    if (onChange && value !== internalValue) {
      setInternalValue(value);
    }
  }, [value, onChange, internalValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleClick = () => {
    if (disabled) return;
    if (onSearchClick) {
      onSearchClick(searchValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearchClick) {
      onSearchClick(searchValue);
    }
  };

  const renderleftIcon = () => {
    if (showIcon) {
      return (
        <span
          className={cn(searchIconVariants({ theme }))}
          aria-hidden="true"
        />
      );
    } else if (leftIcon) {
      return (
        <div
          className={cn(
            iconVariants({ size, theme }),
            leftIconClick && "cursor-pointer",
          )}
          onClick={leftIconClick}
          role={leftIconClick ? "button" : undefined}
        >
          <i className={cn(leftIcon)} />
        </div>
      );
    }
    return;
  };

  const renderRightIcon = () => {
    if (rightIcon) {
      return (
        <div
          className={cn(
            iconVariants({ size, theme }),
            rightIconClick && "cursor-pointer",
          )}
          onClick={rightIconClick}
          role={rightIconClick ? "button" : undefined}
        >
          <i className={cn(rightIcon)} />
        </div>
      );
    }
    return;
  };

  return (
    <div
      className={cn(
        searchInputVariants({
          theme,
          size,
          disabled,
          error,
        }),
        className,
      )}
      onClick={handleClick}
    >
      {renderleftIcon()}

      <div className="flex-1 relative">
        <input
          type="text"
          name={name}
          value={searchValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          aria-invalid={error || undefined}
          className={cn(inputVariants({ theme, size }))}
        />
      </div>

      {renderRightIcon()}
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default SearchInput;
