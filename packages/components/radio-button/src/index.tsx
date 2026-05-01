import * as React from "react";
import { cn } from "@/utils/cn";
import {
  radioVariants,
  dotIconVariants,
  labelVariants,
  requiredAsteriskVariants,
} from "./styles";

export interface RadioButtonProps {
  checked?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  value?: string;
  size?: "sm" | "md" | "lg";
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

export default function RadioButton({
  checked = false,
  onChange,
  onClick,
  disabled = false,
  id,
  name,
  value,
  size = "md",
  label,
  required = false,
  className,
  tabIndex,
}: RadioButtonProps) {
  const [focused, setFocused] = React.useState(false);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    // Radios set to true on change; ignore toggling off via same radio
    /* istanbul ignore next: React does not dispatch change for already-checked radios in JSDOM, making the false branch hard to exercise */
    if (!checked) {
      onChange?.(true, event);
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (!checked) {
      onChange?.(true, event);
    }
    onClick?.(event);
  };

  const handleLabelClick = (event: React.MouseEvent<HTMLLabelElement>) => {
    if (disabled) return;
    if (!checked) {
      onChange?.(true, event as unknown as React.MouseEvent<HTMLDivElement>);
    }
    onClick?.(event as unknown as React.MouseEvent<HTMLDivElement>);
  };

  const state = checked ? "checked" : "unchecked";

  const containerStyle: React.CSSProperties = {};
  if (state === "checked" && !disabled) {
    containerStyle.background =
      "linear-gradient(0deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 100%), #4E34FF";
  }
  if (focused && !disabled) {
    containerStyle.boxShadow =
      "0 0 0 1px #FFF, 0 0 0 3px #C7C1FF, 0 1.5px 1px 0 rgba(255, 255, 255, 0.15) inset, 0 0 0 1px rgba(13, 23, 45, 0.24) inset";
  }

  const radioElements = (
    <>
      <input
        type="radio"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        id={id}
        name={name}
        value={value}
        className="sr-only"
      />
      <div
        className={cn(radioVariants({ state, disabled, size }), className)}
        style={containerStyle}
        onClick={handleClick}
        onFocus={() => {
          if (!disabled) setFocused(true);
        }}
        onBlur={() => setFocused(false)}
        role="radio"
        aria-checked={checked}
        aria-disabled={disabled}
        tabIndex={tabIndex !== undefined ? tabIndex : disabled ? -1 : 0}
        aria-labelledby={label && id ? `${id}-label` : undefined}
      >
        <svg
          className={cn(dotIconVariants({ state, size }))}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" fill="currentColor" />
        </svg>
      </div>
    </>
  );

  if (label) {
    return (
      <div className="inline-flex items-center gap-80">
        {radioElements}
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

  return radioElements;
}
