/* istanbul ignore file */
import type { IconName } from "@cspl/theme";
import type { WidgetHeader, ListCTA } from "@/utils/widget-header";

export type TextInputConfiguration = {
  // Field meta
  label?: string;
  helperText?: string;
  errorText?: string;

  // States
  isDisabled?: boolean;
  isRequired?: boolean;
  error?: boolean;

  // Input attributes
  placeholder?: string;
  value: string;
  autoFocus?: boolean;
  type?: React.HTMLInputTypeAttribute;

  // Icons
  leftIcon?: IconName;
  leftIconClick?: () => void;
  rightIcon?: IconName;
  rightIconClick?: () => void;

  // Image URL (for flags, avatars, etc.) - renders an image instead of an icon
  leftImageUrl?: string;
  leftImageAlt?: string;

  cta?: ListCTA & { isDisabled?: boolean };
  size?: "large" | "medium";
  variant?: "default" | "primary";
};

export type TextInputProps = {
  configuration?: TextInputConfiguration;
  widgetHeader?: WidgetHeader;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent, value: string) => void;
  onBlur?: (e: React.FocusEvent, value: string) => void;
  onCtaClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};
