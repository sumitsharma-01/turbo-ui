/* istanbul ignore file */

export type FieldLabelProps = {
  label?: string;
  infoText?: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  info?: {
    icon?: string;
    detail?: string;
    onClick?: () => void;
  };
  className?: string;
  theme?: "light" | "dark" | "LIGHT" | "DARK";
};
