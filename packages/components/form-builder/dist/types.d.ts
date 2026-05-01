import type { ButtonCTA } from "@cspl/button";
export type FormBuilderFieldType = "text" | "textarea" | "checkbox" | "radio";
export type FormBuilderValue = string | number | boolean | null;
export interface FormBuilderOption {
    value: string;
    label: string;
}
export interface FormBuilderFieldProps {
    default?: FormBuilderValue;
    placeholder?: string;
    rows?: number;
    helperText?: string;
    options?: FormBuilderOption[];
    isRequired?: boolean;
    isDisabled?: boolean;
    maxLength?: number;
}
export interface FormBuilderVisibilityLeafCondition {
    field: string;
    equals?: FormBuilderValue;
    notEquals?: FormBuilderValue;
    in?: FormBuilderValue[];
    exists?: boolean;
}
export interface FormBuilderVisibilityAnyCondition {
    any: FormBuilderVisibilityCondition[];
}
export interface FormBuilderVisibilityAllCondition {
    all: FormBuilderVisibilityCondition[];
}
export type FormBuilderVisibilityCondition = FormBuilderVisibilityLeafCondition | FormBuilderVisibilityAnyCondition | FormBuilderVisibilityAllCondition;
export interface FormBuilderVisibilityRule {
    when?: FormBuilderVisibilityCondition;
}
export interface FormBuilderValidationRule {
    regex?: string;
    message?: string;
}
export interface FormBuilderDisabledRule {
    when?: FormBuilderVisibilityCondition;
    value?: boolean;
}
export interface FormBuilderField {
    id: string;
    type: FormBuilderFieldType;
    label: string;
    configuration?: FormBuilderFieldProps;
    visibility?: FormBuilderVisibilityRule;
    validation?: FormBuilderValidationRule;
}
export interface FormBuilderFieldRule {
    visibility?: FormBuilderVisibilityRule;
    disabled?: FormBuilderDisabledRule;
}
export interface FormBuilderSchema {
    id?: string;
    fields?: FormBuilderField[];
}
export interface FormBuilderCta extends Omit<ButtonCTA, "type"> {
    text: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    isLoading?: boolean;
    loadingText?: string;
}
export interface FormBuilderState {
    values: Record<string, FormBuilderValue>;
    touched: Record<string, boolean>;
    errors: Record<string, string | null>;
    visible: Record<string, boolean>;
}
export interface FormBuilderSubmitPayload {
    values: Record<string, FormBuilderValue>;
    visibleValues: Record<string, FormBuilderValue>;
    touched: Record<string, boolean>;
    errors: Record<string, string | null>;
    isValid: boolean;
}
export interface FormBuilderProps {
    schema: string;
    fieldRules?: Record<string, FormBuilderFieldRule>;
    initialValues?: Record<string, FormBuilderValue>;
    clearHiddenFields?: boolean;
    primaryCta?: FormBuilderCta;
    secondaryCta?: FormBuilderCta;
    className?: string;
    onChange?: (values: Record<string, FormBuilderValue>, visibleValues: Record<string, FormBuilderValue>) => void;
    onSubmit?: (payload: FormBuilderSubmitPayload) => void;
    onPrimaryCtaClick?: (payload: FormBuilderSubmitPayload) => void;
    onSecondaryCtaClick?: (payload: FormBuilderSubmitPayload) => void;
}
//# sourceMappingURL=types.d.ts.map