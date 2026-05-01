/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  containerVariants,
  labelVariants,
  labelTextVariants,
  optionalTextVariants,
  requiredIndicatorVariants,
  textareaWrapperVariants,
  textareaVariants,
  helperContainerVariants,
  helperTextVariants,
  characterCounterVariants,
} from "./styles";
import type { TextAreaProps } from "./types";

const TextArea: React.FC<TextAreaProps> = ({
  configuration,
  widgetHeader,
  className,
  onChange,
  onFocus,
  onBlur,
}) => {
  const {
    helperText,
    errorText,
    optionalText,
    isDisabled = false,
    isRequired = false,
    error = false,
    placeholder,
    value,
    autoFocus = false,
    rows,
    maxLength,
    minLength,
    showCharacterCounter = false,
  } = configuration || {};

  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const handleContainerClick = () => {
    // Don't focus if disabled
    if (isDisabled) {
      return;
    }
    textareaRef.current?.focus();
  };

  const currentLength = value?.length || 0;
  const characterCounterText = maxLength
    ? `${currentLength}/${maxLength}`
    : `${currentLength}`;

  const helperMessage = (error && errorText) || helperText;
  const showHelper = helperMessage || showCharacterCounter;

  return (
    <div
      className={cn(containerVariants(), className)}
      data-testid="text-area-container"
    >
      {widgetHeader?.title ? (
        <div className={labelVariants({ disabled: isDisabled })}>
          <span className={labelTextVariants()}>{widgetHeader.title}</span>
          {optionalText && (
            <span className={optionalTextVariants()}>{optionalText}</span>
          )}
          {isRequired && (
            <span aria-hidden className={requiredIndicatorVariants()}>
              *
            </span>
          )}
        </div>
      ) : null}

      <div
        className={cn(
          textareaWrapperVariants({
            disabled: isDisabled,
            error,
            focused: isFocused,
          }),
        )}
        onClick={handleContainerClick}
      >
        <textarea
          ref={textareaRef}
          className={cn(textareaVariants({ disabled: isDisabled }))}
          placeholder={placeholder}
          disabled={isDisabled}
          value={value || ""}
          autoFocus={autoFocus}
          rows={rows}
          maxLength={maxLength}
          minLength={minLength}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>

      {showHelper ? (
        <div className={helperContainerVariants()}>
          {helperMessage && (
            <div
              className={helperTextVariants({ error, disabled: isDisabled })}
            >
              {helperMessage}
            </div>
          )}
          {showCharacterCounter && (
            <div className={characterCounterVariants({ disabled: isDisabled })}>
              {characterCounterText}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default TextArea;
export type { TextAreaProps, TextAreaConfiguration } from "./types";
