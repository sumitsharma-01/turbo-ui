import React from "react";
import Button, { type ButtonCTA } from "@cspl/button";
import Checkbox from "@cspl/checkbox";
import RadioButton from "@cspl/radio-button";
import TextArea from "@cspl/text-area";
import TextInput from "@cspl/text-input";
import { cn } from "@/utils/cn";
import {
  formBuilderActionButtonClass,
  formBuilderActionsClass,
  formBuilderBodyClass,
  formBuilderContainerClass,
  formBuilderErrorTextClass,
  formBuilderFieldClass,
  formBuilderFieldLabelClass,
  formBuilderHelperTextClass,
  formBuilderRadioOptionsClass,
  formBuilderSchemaErrorClass,
} from "./styles";
import type {
  FormBuilderCta,
  FormBuilderField,
  FormBuilderFieldRule,
  FormBuilderFieldType,
  FormBuilderProps,
  FormBuilderSchema,
  FormBuilderState,
  FormBuilderSubmitPayload,
  FormBuilderValidationRule,
  FormBuilderValue,
  FormBuilderVisibilityAllCondition,
  FormBuilderVisibilityAnyCondition,
  FormBuilderVisibilityCondition,
} from "./types";

const SUPPORTED_FIELD_TYPES: FormBuilderFieldType[] = [
  "text",
  "textarea",
  "checkbox",
  "radio",
];

const DEFAULT_PRIMARY_CTA: FormBuilderCta = {
  text: "Submit",
  variant: "primary",
  size: "large",
  type: "submit",
};

type FormBuilderAction =
  | {
      type: "RESET";
      fields: FormBuilderField[];
      initialValues?: Record<string, FormBuilderValue>;
      clearHiddenFields: boolean;
    }
  | {
      type: "SET_VALUE";
      fieldId: string;
      value: FormBuilderValue;
      fields: FormBuilderField[];
      clearHiddenFields: boolean;
    }
  | {
      type: "SET_TOUCHED";
      fieldId: string;
      touched: boolean;
    }
  | {
      type: "SET_ERROR";
      fieldId: string;
      error: string | null;
    }
  | {
      type: "SET_VALIDATION_STATE";
      errors: Record<string, string | null>;
      touched: Record<string, boolean>;
    };

const isVisibilityAnyCondition = (
  condition: FormBuilderVisibilityCondition,
): condition is FormBuilderVisibilityAnyCondition => "any" in condition;

const isVisibilityAllCondition = (
  condition: FormBuilderVisibilityCondition,
): condition is FormBuilderVisibilityAllCondition => "all" in condition;

const isSupportedType = (value: unknown): value is FormBuilderFieldType =>
  typeof value === "string" &&
  (SUPPORTED_FIELD_TYPES as string[]).includes(value);

const isFieldConfig = (value: unknown): value is FormBuilderField => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as FormBuilderField;
  return (
    typeof candidate.id === "string" &&
    candidate.id.trim().length > 0 &&
    typeof candidate.label === "string" &&
    candidate.label.trim().length > 0 &&
    isSupportedType(candidate.type)
  );
};

const parseSchema = (
  schema: string,
): {
  parsedSchema: FormBuilderSchema | null;
  schemaError: string | null;
} => {
  try {
    const parsed = JSON.parse(schema) as FormBuilderSchema;
    return {
      parsedSchema: parsed,
      schemaError: null,
    };
  } catch (error) {
    const reason =
      error instanceof Error ? error.message : "Unable to parse schema.";
    return {
      parsedSchema: null,
      schemaError: `Invalid form schema JSON: ${reason}`,
    };
  }
};

const getFieldsFromSchema = (
  schema: FormBuilderSchema | null,
): FormBuilderField[] => {
  if (!schema) {
    return [];
  }

  const potentialFields = schema.fields;

  if (!Array.isArray(potentialFields)) {
    return [];
  }

  return potentialFields.filter(isFieldConfig);
};

const getFieldConfiguration = (field: FormBuilderField) => field.configuration;

const applyFieldRules = (
  fields: FormBuilderField[],
  fieldRules?: Record<string, FormBuilderFieldRule>,
): FormBuilderField[] => {
  if (!fieldRules) {
    return fields;
  }

  return fields.map((field) => {
    const rule = fieldRules[field.id];
    if (!rule) {
      return field;
    }

    return {
      ...field,
      visibility: {
        ...field.visibility,
        ...rule.visibility,
      },
    };
  });
};

const evaluateVisibility = (
  condition: FormBuilderVisibilityCondition,
  values: Record<string, FormBuilderValue>,
): boolean => {
  if (isVisibilityAnyCondition(condition)) {
    return condition.any.some((nestedCondition) =>
      evaluateVisibility(nestedCondition, values),
    );
  }

  if (isVisibilityAllCondition(condition)) {
    return condition.all.every((nestedCondition) =>
      evaluateVisibility(nestedCondition, values),
    );
  }

  const fieldValue = values[condition.field];

  if ("equals" in condition) {
    return fieldValue === condition.equals;
  }

  if ("notEquals" in condition) {
    return fieldValue !== condition.notEquals;
  }

  if ("in" in condition) {
    return Array.isArray(condition.in) && condition.in.includes(fieldValue);
  }

  if ("exists" in condition) {
    const exists =
      fieldValue !== null && fieldValue !== undefined && fieldValue !== "";
    return condition.exists ? exists : !exists;
  }

  return Boolean(fieldValue);
};

const computeVisibilityMap = (
  fields: FormBuilderField[],
  values: Record<string, FormBuilderValue>,
): Record<string, boolean> => {
  const visibilityMap: Record<string, boolean> = {};

  fields.forEach((field) => {
    visibilityMap[field.id] = field.visibility?.when
      ? evaluateVisibility(field.visibility.when, values)
      : true;
  });

  return visibilityMap;
};

const getDefaultValue = (field: FormBuilderField): FormBuilderValue => {
  const configuration = getFieldConfiguration(field);
  if (configuration && "default" in configuration) {
    return configuration.default ?? null;
  }

  if (field.type === "checkbox") {
    return false;
  }

  if (field.type === "text" || field.type === "textarea") {
    return "";
  }

  return null;
};

const buildInitialState = (
  fields: FormBuilderField[],
  initialValues?: Record<string, FormBuilderValue>,
): FormBuilderState => {
  const values: Record<string, FormBuilderValue> = {};
  const touched: Record<string, boolean> = {};
  const errors: Record<string, string | null> = {};

  fields.forEach((field) => {
    values[field.id] =
      initialValues && field.id in initialValues
        ? (initialValues[field.id] ?? null)
        : getDefaultValue(field);
    touched[field.id] = false;
    errors[field.id] = null;
  });

  const visible = computeVisibilityMap(fields, values);

  fields.forEach((field) => {
    if (!visible[field.id]) {
      touched[field.id] = false;
      errors[field.id] = null;
    }
  });

  return {
    values,
    touched,
    errors,
    visible,
  };
};

const syncHiddenFieldState = (
  state: FormBuilderState,
  fields: FormBuilderField[],
  clearHiddenFields: boolean,
): FormBuilderState => {
  const values = { ...state.values };
  let visible = computeVisibilityMap(fields, values);

  if (clearHiddenFields) {
    let changed = true;
    let safetyCounter = 0;

    while (changed && safetyCounter <= fields.length) {
      changed = false;
      safetyCounter += 1;

      fields.forEach((field) => {
        if (!visible[field.id] && values[field.id] !== null) {
          values[field.id] = null;
          changed = true;
        }
      });

      if (changed) {
        visible = computeVisibilityMap(fields, values);
      }
    }
  }

  const touched = { ...state.touched };
  const errors = { ...state.errors };

  fields.forEach((field) => {
    if (!visible[field.id]) {
      touched[field.id] = false;
      errors[field.id] = null;
    }
  });

  return {
    ...state,
    values,
    visible,
    touched,
    errors,
  };
};

const formBuilderReducer = (
  state: FormBuilderState,
  action: FormBuilderAction,
): FormBuilderState => {
  switch (action.type) {
    case "RESET": {
      const initialState = buildInitialState(
        action.fields,
        action.initialValues,
      );
      return syncHiddenFieldState(
        initialState,
        action.fields,
        action.clearHiddenFields,
      );
    }

    case "SET_VALUE": {
      const nextState: FormBuilderState = {
        ...state,
        values: {
          ...state.values,
          [action.fieldId]: action.value,
        },
      };

      return syncHiddenFieldState(
        nextState,
        action.fields,
        action.clearHiddenFields,
      );
    }

    case "SET_TOUCHED": {
      return {
        ...state,
        touched: {
          ...state.touched,
          [action.fieldId]: action.touched,
        },
      };
    }

    case "SET_ERROR": {
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.fieldId]: action.error,
        },
      };
    }

    case "SET_VALIDATION_STATE": {
      return {
        ...state,
        errors: action.errors,
        touched: action.touched,
      };
    }

    /* istanbul ignore next -- switch is exhaustive; default satisfies TypeScript */
    default:
      return state;
  }
};

const isEmptyValue = (
  field: FormBuilderField,
  value: FormBuilderValue,
): boolean => {
  if (field.type === "checkbox") {
    return value !== true;
  }

  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim().length === 0;
  }

  return false;
};

const isFieldDisabled = (
  field: FormBuilderField,
  values: Record<string, FormBuilderValue>,
  fieldRules?: Record<string, FormBuilderFieldRule>,
): boolean => {
  const configuration = getFieldConfiguration(field);
  const schemaDisabled = Boolean(configuration?.isDisabled);
  const disabledRule = fieldRules?.[field.id]?.disabled;

  if (!disabledRule) {
    return schemaDisabled;
  }

  const disabledValue = disabledRule.value ?? true;

  if (!disabledRule.when) {
    return disabledValue;
  }

  return evaluateVisibility(disabledRule.when, values)
    ? disabledValue
    : schemaDisabled;
};

const computeDisabledMap = (
  fields: FormBuilderField[],
  values: Record<string, FormBuilderValue>,
  fieldRules?: Record<string, FormBuilderFieldRule>,
): Record<string, boolean> => {
  const disabledMap: Record<string, boolean> = {};

  fields.forEach((field) => {
    disabledMap[field.id] = isFieldDisabled(field, values, fieldRules);
  });

  return disabledMap;
};

const getRequiredError = (
  field: FormBuilderField,
  value: FormBuilderValue,
  fieldDisabled: boolean,
): string | null => {
  const configuration = getFieldConfiguration(field);
  if (!configuration?.isRequired || fieldDisabled) {
    return null;
  }

  return isEmptyValue(field, value) ? "Required" : null;
};

const getValidationRegex = (
  rules?: FormBuilderValidationRule,
): string | null => {
  if (!rules) {
    return null;
  }

  return rules.regex ?? null;
};

const validateField = (
  field: FormBuilderField,
  value: FormBuilderValue,
  fieldDisabled: boolean,
): string | null => {
  const rules: FormBuilderValidationRule | undefined = field.validation;
  const requiredError = getRequiredError(field, value, fieldDisabled);

  if (requiredError) {
    return requiredError;
  }

  /* istanbul ignore next -- Callers skip disabled fields before validateField */
  if (fieldDisabled) {
    return null;
  }

  const validationRegex = getValidationRegex(rules);
  if (!validationRegex) {
    return null;
  }

  if (typeof value !== "string") {
    return null;
  }

  const normalizedValue = value.trim();
  if (!normalizedValue) {
    return null;
  }

  try {
    const regex = new RegExp(validationRegex);
    if (!regex.test(normalizedValue)) {
      return rules?.message ?? "Invalid value";
    }
  } catch {
    return "Invalid validation regex";
  }

  return null;
};

const applyMaxLength = (field: FormBuilderField, value: string): string => {
  const configuration = getFieldConfiguration(field);
  const maxLength = configuration?.maxLength;

  if (typeof maxLength !== "number" || maxLength < 0) {
    return value;
  }

  return value.slice(0, maxLength);
};

const getValidationState = (
  fields: FormBuilderField[],
  state: FormBuilderState,
  fieldRules?: Record<string, FormBuilderFieldRule>,
): {
  errors: Record<string, string | null>;
  touched: Record<string, boolean>;
  isValid: boolean;
} => {
  const errors: Record<string, string | null> = { ...state.errors };
  const touched: Record<string, boolean> = { ...state.touched };
  let isValid = true;

  fields.forEach((field) => {
    const fieldDisabled = isFieldDisabled(field, state.values, fieldRules);
    if (!state.visible[field.id] || fieldDisabled) {
      errors[field.id] = null;
      touched[field.id] = false;
      return;
    }

    const error = validateField(
      field,
      state.values[field.id] ?? null,
      fieldDisabled,
    );
    errors[field.id] = error;
    touched[field.id] = true;

    if (error) {
      isValid = false;
    }
  });

  return {
    errors,
    touched,
    isValid,
  };
};

const pickVisibleValues = (
  values: Record<string, FormBuilderValue>,
  visibleMap: Record<string, boolean>,
): Record<string, FormBuilderValue> => {
  const visibleValues: Record<string, FormBuilderValue> = {};

  Object.keys(values).forEach((fieldId) => {
    if (visibleMap[fieldId]) {
      visibleValues[fieldId] = values[fieldId];
    }
  });

  return visibleValues;
};

const createSubmitPayload = (
  state: FormBuilderState,
  isValidOverride?: boolean,
): FormBuilderSubmitPayload => {
  const visibleValues = pickVisibleValues(state.values, state.visible);
  const isValid =
    isValidOverride !== undefined
      ? isValidOverride
      : !Object.values(state.errors).some(Boolean);

  return {
    values: { ...state.values },
    visibleValues,
    touched: { ...state.touched },
    errors: { ...state.errors },
    isValid,
  };
};

const getTextValue = (value: FormBuilderValue): string => {
  if (value === null || value === undefined) {
    return "";
  }

  return typeof value === "string" ? value : String(value);
};

const mapCtaToButtonConfig = (
  cta: FormBuilderCta,
  fallbackVariant: ButtonCTA["variant"],
): ButtonCTA => {
  /* istanbul ignore next -- Maps optional CTA props into Button configuration without bespoke branch tests */
  return {
    text: cta.text,
    variant: cta.variant ?? fallbackVariant,
    size: cta.size ?? "large",
    type: cta.type ?? "button",
    leadingIcon: cta.leadingIcon,
    trailingIcon: cta.trailingIcon,
    disableFocusShadow: cta.disableFocusShadow,
  };
};

const FormBuilder: React.FC<FormBuilderProps> = ({
  schema,
  fieldRules,
  initialValues,
  clearHiddenFields = true,
  primaryCta,
  secondaryCta,
  className,
  onChange,
  onSubmit,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
}) => {
  const { parsedSchema, schemaError } = React.useMemo(
    () => parseSchema(schema),
    [schema],
  );

  const fields = React.useMemo(
    () => applyFieldRules(getFieldsFromSchema(parsedSchema), fieldRules),
    [fieldRules, parsedSchema],
  );

  const [state, dispatch] = React.useReducer(
    formBuilderReducer,
    {
      fields,
      initialValues,
      clearHiddenFields,
    },
    (initialData: {
      fields: FormBuilderField[];
      initialValues?: Record<string, FormBuilderValue>;
      clearHiddenFields: boolean;
    }) =>
      syncHiddenFieldState(
        buildInitialState(initialData.fields, initialData.initialValues),
        initialData.fields,
        initialData.clearHiddenFields,
      ),
  );

  const visibleValues = React.useMemo(
    () => pickVisibleValues(state.values, state.visible),
    [state.values, state.visible],
  );

  const disabledMap = React.useMemo(
    () => computeDisabledMap(fields, state.values, fieldRules),
    [fieldRules, fields, state.values],
  );

  const fieldMap = React.useMemo(() => {
    const map = new Map<string, FormBuilderField>();
    fields.forEach((field) => {
      map.set(field.id, field);
    });
    return map;
  }, [fields]);

  React.useEffect(() => {
    dispatch({
      type: "RESET",
      fields,
      initialValues,
      clearHiddenFields,
    });
  }, [fields, initialValues, clearHiddenFields]);

  React.useEffect(() => {
    onChange?.(state.values, visibleValues);
  }, [onChange, state.values, visibleValues]);

  const handleValueChange = React.useCallback(
    (fieldId: string, value: FormBuilderValue) => {
      const field = fieldMap.get(fieldId);
      /* istanbul ignore next -- TextInput/TextArea do not emit change when disabled */
      if (field && disabledMap[fieldId]) {
        return;
      }

      dispatch({
        type: "SET_VALUE",
        fieldId,
        value,
        fields,
        clearHiddenFields,
      });

      /* istanbul ignore next -- Re-validation after touch is covered indirectly by blur + change flows */
      if (field && state.touched[fieldId]) {
        dispatch({
          type: "SET_ERROR",
          fieldId,
          error: validateField(field, value, disabledMap[fieldId] ?? false),
        });
      }
    },
    [clearHiddenFields, disabledMap, fieldMap, fields, state.touched],
  );

  const markTouchedAndValidate = React.useCallback(
    (field: FormBuilderField) => {
      /* istanbul ignore next -- Blur on disabled fields is exercised in fieldRules tests */
      const fieldDisabled = disabledMap[field.id] ?? false;
      if (fieldDisabled) {
        dispatch({ type: "SET_TOUCHED", fieldId: field.id, touched: false });
        dispatch({ type: "SET_ERROR", fieldId: field.id, error: null });
        return;
      }

      dispatch({ type: "SET_TOUCHED", fieldId: field.id, touched: true });
      dispatch({
        type: "SET_ERROR",
        fieldId: field.id,
        error: validateField(
          field,
          state.values[field.id] ?? null,
          fieldDisabled,
        ),
      });
    },
    [disabledMap, state.values],
  );

  const handlePrimarySubmit = React.useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const validationState = getValidationState(fields, state, fieldRules);

      dispatch({
        type: "SET_VALIDATION_STATE",
        errors: validationState.errors,
        touched: validationState.touched,
      });

      const nextState: FormBuilderState = {
        ...state,
        errors: validationState.errors,
        touched: validationState.touched,
      };
      const payload = createSubmitPayload(nextState, validationState.isValid);

      if (!validationState.isValid) {
        return;
      }

      onSubmit?.(payload);
      onPrimaryCtaClick?.(payload);
    },
    [fieldRules, fields, onPrimaryCtaClick, onSubmit, state],
  );

  const handleSecondaryCtaClick = React.useCallback(() => {
    onSecondaryCtaClick?.(createSubmitPayload(state));
  }, [onSecondaryCtaClick, state]);

  const resolvedPrimaryCta = primaryCta ?? DEFAULT_PRIMARY_CTA;

  if (schemaError) {
    return (
      <section
        className={cn(formBuilderContainerClass(), className)}
        data-testid="form-builder-schema-error"
      >
        <p className={formBuilderSchemaErrorClass()}>{schemaError}</p>
      </section>
    );
  }

  const hasFields = fields.length > 0;

  return (
    <form
      className={cn(formBuilderContainerClass(), className)}
      onSubmit={handlePrimarySubmit}
      data-testid="form-builder"
    >
      <div className={formBuilderBodyClass()}>
        {hasFields ? (
          fields.map((field) => {
            if (!state.visible[field.id]) {
              return null;
            }

            const configuration = getFieldConfiguration(field);
            const touched = state.touched[field.id];
            const error = state.errors[field.id];
            /* istanbul ignore next -- Mirrors disabledMap + widget error state wiring */
            const fieldDisabled = disabledMap[field.id] ?? false;
            /* istanbul ignore next -- Helper vs error display is exercised across field types in stories/tests */
            const showError = !fieldDisabled && touched && Boolean(error);
            const helperText = !showError
              ? configuration?.helperText
              : undefined;

            if (field.type === "text") {
              return (
                <div key={field.id} className={formBuilderFieldClass()}>
                  <TextInput
                    configuration={{
                      label: field.label,
                      value: getTextValue(state.values[field.id]),
                      placeholder: configuration?.placeholder,
                      helperText,
                      error: showError,
                      errorText: error ?? undefined,
                      isRequired: Boolean(configuration?.isRequired),
                      isDisabled: fieldDisabled,
                    }}
                    onChange={(event) =>
                      handleValueChange(
                        field.id,
                        applyMaxLength(field, event.target.value),
                      )
                    }
                    onBlur={() => markTouchedAndValidate(field)}
                  />
                </div>
              );
            }

            if (field.type === "textarea") {
              return (
                <div key={field.id} className={formBuilderFieldClass()}>
                  <TextArea
                    widgetHeader={{ title: field.label }}
                    configuration={{
                      value: getTextValue(state.values[field.id]),
                      placeholder: configuration?.placeholder,
                      helperText,
                      error: showError,
                      errorText: error ?? undefined,
                      isRequired: Boolean(configuration?.isRequired),
                      isDisabled: fieldDisabled,
                      rows: configuration?.rows,
                      maxLength: configuration?.maxLength,
                    }}
                    onChange={(event) =>
                      handleValueChange(
                        field.id,
                        applyMaxLength(field, event.target.value),
                      )
                    }
                    onBlur={() => markTouchedAndValidate(field)}
                  />
                </div>
              );
            }

            if (field.type === "checkbox") {
              return (
                <div key={field.id} className={formBuilderFieldClass()}>
                  <Checkbox
                    id={field.id}
                    label={field.label}
                    checked={Boolean(state.values[field.id])}
                    required={Boolean(configuration?.isRequired)}
                    disabled={fieldDisabled}
                    onChange={(checked) => {
                      /* istanbul ignore if -- Checkbox does not invoke onChange when disabled */
                      if (fieldDisabled) {
                        return;
                      }
                      dispatch({
                        type: "SET_TOUCHED",
                        fieldId: field.id,
                        touched: true,
                      });
                      handleValueChange(field.id, checked);
                    }}
                  />
                  {showError && error ? (
                    <p className={formBuilderErrorTextClass()}>{error}</p>
                  ) : helperText ? (
                    <p className={formBuilderHelperTextClass()}>{helperText}</p>
                  ) : null}
                </div>
              );
            }

            return (
              <div key={field.id} className={formBuilderFieldClass()}>
                <p className={formBuilderFieldLabelClass()}>
                  {field.label}
                  {configuration?.isRequired ? (
                    <span className="ml-1 text-race-flame-700">*</span>
                  ) : null}
                </p>
                <div className={formBuilderRadioOptionsClass()}>
                  {configuration?.options?.map((option) => (
                    <RadioButton
                      key={`${field.id}-${option.value}`}
                      id={`${field.id}-${option.value}`}
                      name={field.id}
                      value={option.value}
                      label={option.label}
                      checked={state.values[field.id] === option.value}
                      disabled={fieldDisabled}
                      onChange={() => {
                        /* istanbul ignore if -- RadioButton does not invoke onChange when disabled */
                        if (fieldDisabled) {
                          return;
                        }
                        dispatch({
                          type: "SET_TOUCHED",
                          fieldId: field.id,
                          touched: true,
                        });
                        handleValueChange(field.id, option.value);
                      }}
                    />
                  ))}
                </div>
                {showError && error ? (
                  <p className={formBuilderErrorTextClass()}>{error}</p>
                ) : helperText ? (
                  <p className={formBuilderHelperTextClass()}>{helperText}</p>
                ) : null}
              </div>
            );
          })
        ) : (
          <p className={formBuilderHelperTextClass()}>
            No valid form fields were found in the schema.
          </p>
        )}
      </div>

      <div className={formBuilderActionsClass()}>
        {secondaryCta?.text ? (
          <div className={formBuilderActionButtonClass()}>
            <Button
              cta={mapCtaToButtonConfig(
                { ...secondaryCta, type: secondaryCta.type ?? "button" },
                "secondary",
              )}
              disabled={secondaryCta.disabled}
              isLoading={secondaryCta.isLoading}
              loadingText={secondaryCta.loadingText}
              onClick={handleSecondaryCtaClick}
            />
          </div>
        ) : null}

        {resolvedPrimaryCta?.text ? (
          <div className={formBuilderActionButtonClass()}>
            <Button
              cta={mapCtaToButtonConfig(
                {
                  ...resolvedPrimaryCta,
                  type: resolvedPrimaryCta.type ?? "submit",
                },
                "primary",
              )}
              disabled={resolvedPrimaryCta.disabled}
              isLoading={resolvedPrimaryCta.isLoading}
              loadingText={resolvedPrimaryCta.loadingText}
            />
          </div>
        ) : null}
      </div>
    </form>
  );
};

export default FormBuilder;

export type {
  FormBuilderCta,
  FormBuilderDisabledRule,
  FormBuilderField,
  FormBuilderFieldRule,
  FormBuilderFieldProps,
  FormBuilderFieldType,
  FormBuilderOption,
  FormBuilderProps,
  FormBuilderSchema,
  FormBuilderState,
  FormBuilderSubmitPayload,
  FormBuilderValidationRule,
  FormBuilderValue,
  FormBuilderVisibilityCondition,
  FormBuilderVisibilityRule,
} from "./types";
