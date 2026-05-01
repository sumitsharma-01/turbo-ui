import { cva } from "class-variance-authority";

export const checkboxVariants = cva(
  "relative inline-flex items-center justify-center border border-solid cursor-pointer transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-border-brand-base focus:ring-offset-2 flex-shrink-0",
  {
    variants: {
      state: {
        unchecked: "bg-primary border-tertiary",
        checked: "bg-brand-base border-brand-base",
        indeterminate: "bg-brand-base border-brand-base",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "hover:opacity-90",
      },
      size: {
        sm: "w-16 h-16 rounded-xxs",
        md: "w-20 h-20 rounded-xs",
        lg: "w-24 h-24 rounded-xs",
        xl: "w-32 h-32 rounded-sm",
      },
    },
    compoundVariants: [
      {
        state: "checked",
        disabled: true,
        class: "bg-disabled border-disabled",
      },
      {
        state: "indeterminate",
        disabled: true,
        class: "bg-disabled border-disabled",
      },
      {
        state: "unchecked",
        disabled: true,
        class: "bg-disabled-subtle border-disabled",
      },
      {
        size: "xl",
        class: "border-2",
      },
    ],
    defaultVariants: {
      state: "unchecked",
      disabled: false,
      size: "md",
    },
  },
);

export const labelVariants = cva(
  "text-primary cursor-pointer select-none inline-flex items-center gap-4",
  {
    variants: {
      size: {
        sm: "text-label-2-medium",
        md: "text-label-1-medium",
        lg: "text-label-1-medium",
        xl: "text-label-1-medium",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "hover:text-secondary",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  },
);

export const requiredAsteriskVariants = cva("text-label-1-medium", {
  variants: {
    size: {
      sm: "text-label-2-medium",
      md: "",
      lg: "",
      xl: "",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const iconVariants = cva("transition-all duration-200 absolute", {
  variants: {
    state: {
      checked: "opacity-100",
      unchecked: "opacity-0",
      indeterminate: "opacity-0",
    },
    disabled: {
      true: "icon-disabled",
      false: "icon-primary-inverse",
    },
    size: {
      sm: "w-12 h-12",
      md: "w-16 h-16",
      lg: "w-20 h-20",
      xl: "w-24 h-24",
    },
  },
  defaultVariants: {
    state: "unchecked",
    disabled: false,
    size: "md",
  },
});

export const indeterminateIconVariants = cva(
  "transition-all duration-200 absolute",
  {
    variants: {
      state: {
        checked: "opacity-0",
        unchecked: "opacity-0",
        indeterminate: "opacity-100",
      },
      disabled: {
        true: "icon-disabled",
        false: "icon-primary-inverse",
      },
      size: {
        sm: "w-12 h-12",
        md: "w-16 h-16",
        lg: "w-20 h-20",
        xl: "w-24 h-24",
      },
    },
    defaultVariants: {
      state: "unchecked",
      disabled: false,
      size: "md",
    },
  },
);
