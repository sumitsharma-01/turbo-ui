/* istanbul ignore file */
import type { WidgetHeader } from "@/utils/widget-header";

export type TextAreaConfiguration = {
  // Field meta
  helperText?: string;
  errorText?: string;
  optionalText?: string;

  // States
  isDisabled?: boolean;
  isRequired?: boolean;
  error?: boolean;

  // Textarea attributes
  placeholder?: string;
  value: string;
  autoFocus?: boolean;
  rows?: number;

  // Character counter
  maxLength?: number;
  minLength?: number;
  showCharacterCounter?: boolean;
};

export type TextAreaProps = {
  configuration?: TextAreaConfiguration;
  widgetHeader?: WidgetHeader;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
};
