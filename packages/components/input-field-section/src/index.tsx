/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import { Modes, type Mode } from "@/utils/mode";
import Tooltip, { TooltipDirection, TooltipAlignment } from "@cspl/tooltip";
import TextArea from "@cspl/text-area";
import TextInput from "@cspl/text-input";
import {
  containerVariants,
  helperTextVariants,
  helperTextContainerVariants,
  characterCounterVariants,
  fieldLabelContainerVariants,
  fieldLabelTextVariants,
  fieldLabelOptionalVariants,
  fieldLabelIconWrapperVariants,
  fieldLabelIconVariants,
} from "./styles";
import type { InputFieldSectionProps } from "./types";
import FieldLabel from "@cspl/field-label";
import { INPUT_TYPES } from "./constants";

const InputFieldSection: React.FC<InputFieldSectionProps> = ({
  configuration,
  properties,
  widgetHeader,
  onChange,
  onFocus,
  onBlur,
  className,
}) => {
  const {
    theme = Modes.Light,
    backgroundColor,
    addExtraPadding = false,
    isRequired = false,
    isDisabled = false,
    error = false,
    value,
    autoFocus = false,
    rows = 4,
    inputType = INPUT_TYPES.SHORT_ANSWER,
  } = configuration || {};

  const {
    header,
    placeholder,
    regex,
    helperText,
    max = 300,
    errorMessage,
    startIcon,
    endIcon,
  } = properties || {};

  const mainTitle = widgetHeader?.title || "";
  const fieldLabel = header?.label || "";

  const displayHelperText = error && errorMessage ? errorMessage : helperText;
  const displayError = error && !!errorMessage;

  const handleTextInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (regex && e.target.value) {
      const regexPattern = new RegExp(regex);
      if (!regexPattern.test(e.target.value)) {
        return;
      }
    }
    onChange?.(e);
  };

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (regex && e.target.value) {
      const regexPattern = new RegExp(regex);
      if (!regexPattern.test(e.target.value)) {
        return;
      }
    }
    onChange?.(e);
  };

  const currentLength = value?.length || 0;
  const showCharacterCounter =
    max > 0 && inputType === INPUT_TYPES.SHORT_ANSWER;
  const mode: Mode = theme === Modes.Dark ? Modes.Dark : Modes.Light;
  const isSingleLine = inputType === INPUT_TYPES.SINGLE_LINE;

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: mode,
          addExtraPadding,
          padding: "custom",
        }),
        "px-120 py-120",
        className,
      )}
      style={{ backgroundColor: backgroundColor }}
      data-testid="input-field-section-container"
    >
      <div className={cn(containerVariants())}>
        {mainTitle ? (
          <FieldLabel
            label={mainTitle}
            isRequired={isRequired}
            isDisabled={isDisabled}
            theme={mode}
          />
        ) : null}

        {fieldLabel ? (
          <div
            className={cn(fieldLabelContainerVariants())}
            data-testid="field-label-container"
          >
            <div
              className={cn(
                fieldLabelTextVariants({
                  disabled: isDisabled,
                  mode,
                }),
              )}
            >
              <span className="whitespace-nowrap">{fieldLabel}</span>
              {header?.infoText && (
                <span className={cn(fieldLabelOptionalVariants({ mode }))}>
                  {header.infoText}
                </span>
              )}
            </div>
            {header?.info && header.info.detail ? (
              <div
                className={cn(fieldLabelIconWrapperVariants())}
                data-testid="field-label-info"
              >
                <Tooltip
                  content={header.info.detail}
                  direction={TooltipDirection.Top}
                  alignment={TooltipAlignment.Center}
                  offset={8}
                >
                  <i
                    className={cn(
                      header.info.icon?.trim(),
                      fieldLabelIconVariants(),
                    )}
                  />
                </Tooltip>
              </div>
            ) : header?.info ? (
              <div
                className={cn(fieldLabelIconWrapperVariants())}
                data-testid="field-label-info"
              >
                <i
                  className={cn(
                    header.info.icon?.trim(),
                    fieldLabelIconVariants(),
                  )}
                />
              </div>
            ) : null}
          </div>
        ) : null}

        {isSingleLine ? (
          <TextInput
            configuration={{
              placeholder,
              value: value || "",
              isDisabled,
              error,
              autoFocus,
              ...(startIcon && { leftIcon: startIcon }),
              ...(endIcon && { rightIcon: endIcon }),
            }}
            onChange={handleTextInputChange}
            onFocus={(e) => {
              const inputEvent = e as React.FocusEvent<HTMLInputElement>;
              onFocus?.(inputEvent, value || "");
            }}
            onBlur={(e) => {
              const inputEvent = e as React.FocusEvent<HTMLInputElement>;
              onBlur?.(inputEvent, value || "");
            }}
          />
        ) : (
          <TextArea
            configuration={{
              placeholder,
              value: value || "",
              isDisabled,
              error,
              autoFocus,
              rows,
              maxLength: max > 0 ? max : undefined,
              minLength:
                properties?.min && properties.min > 0
                  ? properties.min
                  : undefined,
              showCharacterCounter: false,
            }}
            onChange={handleTextAreaChange}
            onFocus={(e) => onFocus?.(e, value || "")}
            onBlur={(e) => onBlur?.(e, value || "")}
          />
        )}

        {(displayError && errorMessage) ||
        displayHelperText ||
        showCharacterCounter ? (
          <div className={cn(helperTextContainerVariants())}>
            <div className={cn(helperTextVariants({ error: displayError }))}>
              {(displayError && errorMessage) || displayHelperText || ""}
            </div>
            {showCharacterCounter && (
              <div className={cn(characterCounterVariants())}>
                {currentLength}/{max}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default InputFieldSection;
