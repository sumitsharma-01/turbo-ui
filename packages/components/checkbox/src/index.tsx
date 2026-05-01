import * as React from "react";
import { cn } from "@/utils/cn";
import {
  checkboxVariants,
  iconVariants,
  indeterminateIconVariants,
  labelVariants,
  requiredAsteriskVariants,
} from "./styles";

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  id?: string;
  size?: "sm" | "md" | "lg" | "xl";
  label?: string;
  required?: boolean;
  className?: string;
  tabIndex?: number;
  onChange?: (
    checked: boolean,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.MouseEvent<HTMLDivElement>,
  ) => void;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export default function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  onClick,
  disabled = false,
  id,
  size = "md",
  label,
  required = false,
  className,
  tabIndex,
}: CheckboxProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    // For input change events, determine the new checked state
    const newChecked = !checked;
    onChange?.(newChecked, event);
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    // Determine the new checked state based on current state
    // If indeterminate, clicking should set it to checked
    // If checked, clicking should set it to unchecked
    // If unchecked, clicking should set it to checked
    const newChecked = indeterminate ? true : !checked;
    onChange?.(newChecked, event);
    onClick?.(event);
  };

  const handleLabelClick = (event: React.MouseEvent<HTMLLabelElement>) => {
    if (disabled) return;
    // Determine the new checked state and call onChange directly
    const newChecked = indeterminate ? true : !checked;
    onChange?.(
      newChecked,
      event as unknown as React.MouseEvent<HTMLDivElement>,
    );
    onClick?.(event as unknown as React.MouseEvent<HTMLDivElement>);
  };

  // Determine the state based on indeterminate and checked props
  const state = indeterminate
    ? "indeterminate"
    : checked
      ? "checked"
      : "unchecked";

  // Common checkbox elements (input + visual checkbox)
  const checkboxElements = (
    <>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        id={id}
        className="sr-only"
        ref={(input) => {
          if (input) {
            input.indeterminate = indeterminate;
          }
        }}
      />
      <div
        className={cn(checkboxVariants({ state, disabled, size }), className)}
        onClick={handleClick}
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : checked}
        aria-disabled={disabled}
        tabIndex={tabIndex !== undefined ? tabIndex : disabled ? -1 : 0}
        aria-labelledby={label && id ? `${id}-label` : undefined}
      >
        <svg
          className={cn(iconVariants({ state, size }))}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
        <svg
          className={cn(indeterminateIconVariants({ state, size }))}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 12h12" />
        </svg>
      </div>
    </>
  );

  // If label is provided, wrap checkbox in a container with the label
  if (label) {
    return (
      <div className="inline-flex items-center gap-80">
        {checkboxElements}
        <label
          id={id ? `${id}-label` : undefined}
          className={cn(labelVariants({ size, disabled }))}
          onClick={handleLabelClick}
        >
          {label}
          {required && (
            <span
              className={cn(
                requiredAsteriskVariants({ size }),
                "text-race-flame-700 ml-1",
              )}
              aria-label="required"
            >
              *
            </span>
          )}
        </label>
      </div>
    );
  }

  // Return just the checkbox elements without label
  return checkboxElements;
}
