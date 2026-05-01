/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  containerVariants,
  helperContainerVariants,
  helperTextVariants,
  labelTextVariants,
  labelVariants,
  messageHighlightVariants,
  messageVariants,
  optionalTextVariants,
  requiredIndicatorVariants,
  slotVariants,
  slotWrapperVariants,
  wrapperVariants,
} from "./styles";
import type { OtpInputProps } from "./types";

const OtpInput: React.FC<OtpInputProps> = ({
  configuration,
  widgetHeader,
  className,
  onChange,
  onFocus,
  onBlur,
  onComplete,
}) => {
  const {
    value = "",
    digits = 6,
    contactIdentifier,
    messageText,
    helperText,
    errorText,
    optionalText,
    isDisabled = false,
    isRequired = false,
    error = false,
    placeholder = "-",
    autoFocus = false,
  } = configuration || {};

  const idPrefix = React.useId();
  const [isFocused, setIsFocused] = React.useState(false);
  const [focusedIndex, setFocusedIndex] = React.useState<number | null>(null);

  const slotId = (index: number) => `${idPrefix}-otp-slot-${index}`;

  const digitsArray = React.useMemo(() => {
    const arr = value.split("").slice(0, digits);
    while (arr.length < digits) {
      arr.push("");
    }
    return arr.slice(0, digits);
  }, [value, digits]);

  const displayMessage =
    messageText ??
    (contactIdentifier ? `OTP sent to ${contactIdentifier}` : undefined);
  const showLabel = widgetHeader?.title && !displayMessage;
  const helperMessage = (error && errorText) || helperText;

  const handleChange = (index: number, inputValue: string) => {
    if (isDisabled) return;
    // Reject when non-empty but contains no digits (e.g. typed "a")
    if (inputValue !== "" && inputValue.replace(/\D/g, "") === "") return;
    const digitOnly =
      inputValue === "" ? "" : inputValue.replace(/\D/g, "").slice(-1);
    const newDigits = [...digitsArray];
    newDigits[index] = digitOnly;
    const newValue = newDigits.join("");
    onChange?.(newValue);
    if (newValue.length === digits) {
      onComplete?.(newValue);
    }
    if (digitOnly && index < digits - 1) {
      const next = document.getElementById(slotId(index + 1));
      next?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !digitsArray[index] && index > 0) {
      e.preventDefault();
      const prev = document.getElementById(slotId(index - 1));
      prev?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (isDisabled) return;
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    const toFill = pasted.slice(0, digits).split("");
    const newDigits = [...digitsArray];
    toFill.forEach((char, i) => {
      if (i < newDigits.length) {
        newDigits[i] = char;
      }
    });
    const newValue = newDigits.join("");
    onChange?.(newValue);
    if (newValue.length === digits) {
      onComplete?.(newValue);
    }
    const lastIdx = Math.min(toFill.length, digits) - 1;
    const next = document.getElementById(slotId(lastIdx));
    next?.focus();
  };

  const handleSlotFocus =
    (index: number) => (e: React.FocusEvent<HTMLInputElement>) => {
      setFocusedIndex(index);
      setIsFocused(true);
      onFocus?.(e);
    };

  const handleSlotBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocusedIndex(null);
    setIsFocused(false);
    onBlur?.(e);
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    const first = document.getElementById(slotId(0));
    first?.focus();
  };

  const hasFocus = isFocused || focusedIndex !== null;

  return (
    <div
      className={cn(containerVariants(), className)}
      data-testid="otp-input-container"
    >
      {showLabel && (
        <div className={labelVariants({ disabled: isDisabled })}>
          <span className={labelTextVariants()}>{widgetHeader?.title}</span>
          {optionalText && (
            <span
              className={optionalTextVariants()}
            >{`(${optionalText})`}</span>
          )}
          {isRequired && (
            <span aria-hidden className={requiredIndicatorVariants()}>
              *
            </span>
          )}
        </div>
      )}

      {displayMessage && (
        <p className={messageVariants()} data-testid="otp-input-message">
          {contactIdentifier && !messageText ? (
            <>
              OTP sent to{" "}
              <span className={messageHighlightVariants()}>
                {contactIdentifier}
              </span>
            </>
          ) : (
            displayMessage
          )}
        </p>
      )}

      <div
        className={cn(
          wrapperVariants({
            disabled: isDisabled,
            error,
            focused: hasFocus,
          }),
        )}
        onClick={handleContainerClick}
      >
        {digitsArray.map((digit, index) => (
          <div
            key={`slot-${index}`}
            className={slotWrapperVariants({
              disabled: isDisabled,
              error,
              focused: hasFocus,
            })}
          >
            <input
              id={slotId(index)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              value={digit}
              placeholder={placeholder}
              disabled={isDisabled}
              autoFocus={autoFocus && index === 0}
              className={cn(slotVariants({ disabled: isDisabled }))}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              onFocus={handleSlotFocus(index)}
              onBlur={handleSlotBlur}
              aria-label={`Digit ${index + 1} of ${digits}`}
              data-testid={`otp-input-slot-${index}`}
            />
          </div>
        ))}
      </div>

      {helperMessage && (
        <div className={helperContainerVariants()}>
          <div
            className={helperTextVariants({
              error,
              disabled: isDisabled,
            })}
          >
            {helperMessage}
          </div>
        </div>
      )}
    </div>
  );
};

export default OtpInput;
export type { OtpInputConfiguration, OtpInputProps } from "./types";
