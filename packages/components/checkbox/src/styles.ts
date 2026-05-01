import { cva } from "class-variance-authority";

export const checkboxVariants = cva(
  "relative inline-flex items-center justify-center rounded-60 border-1 border-solid cursor-pointer transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-lego-color-surface-brand-primary-rest focus:ring-offset-2 flex-shrink-0",
  {
    variants: {
      state: {
        unchecked: "bg-white border-lego-color-border-secondary-rest",
        checked:
          "bg-lego-color-surface-brand-primary-rest border-lego-color-border-brand-primary-rest",
        indeterminate:
          "bg-lego-color-surface-brand-primary-rest border-lego-color-border-brand-primary-rest",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "hover:opacity-90",
      },
      size: {
        sm: "w-160 h-160",
        md: "w-200 h-200",
        lg: "w-240 h-240",
        xl: "w-320 h-320",
      },
    },
    compoundVariants: [
      {
        state: "checked",
        disabled: true,
        class:
          "bg-lego-color-surface-brand-primary-disabled border-lego-color-border-brand-primary-disabled",
      },
      {
        state: "indeterminate",
        disabled: true,
        class:
          "bg-lego-color-surface-brand-primary-disabled border-lego-color-border-brand-primary-disabled",
      },
      {
        state: "unchecked",
        disabled: true,
        class:
          "bg-lego-color-surface-subtle-rest border-lego-color-border-secondary-rest",
      },
      {
        size: "xl",
        class: "border-2",
      },
      {
        size: "xl",
        state: "unchecked",
        class: "border-lego-color-border-primary-rest",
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
  "text-slate-700 text-sm font-medium cursor-pointer select-none",
  {
    variants: {
      size: {
        sm: "text-140 leading-160",
        md: "text-160 leading-200",
        lg: "text-180 leading-240",
        xl: "text-200 leading-280",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "hover:text-slate-800",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  },
);

export const requiredAsteriskVariants = cva("font-medium", {
  variants: {
    size: {
      sm: "text-140",
      md: "text-160",
      lg: "text-180",
      xl: "text-200",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const iconVariants = cva(
  "text-white transition-all duration-200 absolute",
  {
    variants: {
      state: {
        checked: "opacity-100",
        unchecked: "opacity-0",
        indeterminate: "opacity-0",
      },
      size: {
        sm: "w-120 h-120",
        md: "w-160 h-160",
        lg: "w-200 h-200",
        xl: "w-240 h-240",
      },
    },
    defaultVariants: {
      state: "unchecked",
      size: "md",
    },
  },
);

export const indeterminateIconVariants = cva(
  "text-white transition-all duration-200 absolute",
  {
    variants: {
      state: {
        checked: "opacity-0",
        unchecked: "opacity-0",
        indeterminate: "opacity-100",
      },
      size: {
        sm: "w-120 h-120",
        md: "w-160 h-160",
        lg: "w-200 h-200",
        xl: "w-240 h-240",
      },
    },
    defaultVariants: {
      state: "unchecked",
      size: "md",
    },
  },
);
