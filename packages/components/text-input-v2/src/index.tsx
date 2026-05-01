/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import LinkButton from "@cspl/link-button";
import {
  containerVariants,
  helperTextVariants,
  iconVariants,
  inputVariants,
  inputWrapperVariants,
  labelVariants,
} from "./styles";
import type { TextInputProps } from "./types";

const TextInput: React.FC<TextInputProps> = ({
  configuration,
  widgetHeader,
  onChange,
  onFocus,
  onBlur,
  onCtaClick,
}) => {
  const {
    label,
    helperText,
    errorText,
    isDisabled = false,
    isRequired = false,
    error = false,
    placeholder,
    value,
    autoFocus = false,
    type = "text",
    leftIcon,
    leftIconClick,
    leftImageUrl,
    leftImageAlt,
    rightIcon,
    rightIconClick,
    cta,
    size = "medium",
    variant = "default",
  } = configuration || {};

  // Use widgetHeader.title as primary label, fallback to configuration.label
  const displayLabel = widgetHeader?.title || label;

  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e);
  };

  const handleContainerClick = () => {
    // Don't focus if disabled
    if (isDisabled) {
      return;
    }
    inputRef.current?.focus();
  };

  return (
    <div className={cn(containerVariants())} data-testid="text-input-container">
      {displayLabel ? (
        <div className={labelVariants({ disabled: isDisabled, size })}>
          <span>{displayLabel}</span>
          {isRequired && (
            <span aria-hidden className="text-danger-base">
              *
            </span>
          )}
        </div>
      ) : null}

      <div
        className={cn(
          inputWrapperVariants({ disabled: isDisabled, error, size, variant }),
        )}
        onClick={handleContainerClick}
      >
        {/* Left image (for flags, avatars) - takes priority over leftIcon */}
        {leftImageUrl && (
          <div
            className={cn(
              iconVariants({ size }),
              leftIconClick && "cursor-pointer",
              "flex items-center justify-center",
            )}
            onClick={leftIconClick}
            data-testid="left-image"
          >
            <img
              src={leftImageUrl}
              alt={leftImageAlt || ""}
              className="w-5 h-5 object-contain rounded-sm"
            />
          </div>
        )}

        {/* Left icon (only shown if no leftImageUrl) */}
        {!leftImageUrl && leftIcon && (
          <div
            className={cn(
              iconVariants({ size }),
              leftIconClick && "cursor-pointer",
            )}
            onClick={leftIconClick}
          >
            <i className={cn(leftIcon)} />
          </div>
        )}

        <input
          ref={inputRef}
          className={cn(inputVariants({ disabled: isDisabled, size, variant }))}
          placeholder={placeholder}
          disabled={isDisabled}
          value={value || ""}
          type={type}
          autoFocus={autoFocus}
          onChange={handleChange}
          onFocus={(e) => onFocus?.(e, value || "")}
          onBlur={(e) => onBlur?.(e, value || "")}
        />

        {cta ? (
          <div className="ml-2">
            <LinkButton
              size="sm"
              tone="brand"
              disabled={cta.isDisabled}
              widgetHeader={{ cta }}
              onLinkClick={onCtaClick}
            />
          </div>
        ) : (
          rightIcon && (
            <div
              className={cn(
                iconVariants({ size }),
                rightIconClick && "cursor-pointer",
              )}
              onClick={rightIconClick}
              role={rightIconClick && "button"}
            >
              <i className={cn(rightIcon)} />
            </div>
          )
        )}
      </div>

      {(error && errorText) || helperText ? (
        <div className={helperTextVariants({ error })}>
          {(error && errorText) || helperText}
        </div>
      ) : null}
    </div>
  );
};

export default TextInput;
