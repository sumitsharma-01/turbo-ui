import { cva } from "class-variance-authority";

export const radioVariants = cva(
  "relative inline-flex items-center justify-center rounded-full border border-solid cursor-pointer transition-colors duration-200 flex-shrink-0",
  {
    variants: {
      state: {
        unchecked: "bg-primary border-tertiary",
        checked: "bg-brand-base-alt border-brand-base-alt",
      },
      disabled: {
        true: "opacity-90 cursor-not-allowed",
        false: "hover:opacity-90",
      },
      size: {
        sm: "w-16 h-16",
        md: "w-20 h-20",
        lg: "w-24 h-24",
      },
    },
    compoundVariants: [
      {
        state: "checked",
        disabled: true,
        class: "bg-disabled-subtle border-disabled",
      },
      {
        state: "unchecked",
        disabled: true,
        class: "bg-disabled-subtle border-disabled",
      },
    ],
    defaultVariants: {
      state: "unchecked",
      disabled: false,
      size: "md",
    },
  },
);

export const labelVariants = cva("text-primary cursor-pointer select-none", {
  variants: {
    size: {
      sm: "text-label-4-medium",
      md: "text-label-3-medium",
      lg: "text-label-2-medium",
    },
    disabled: {
      true: "opacity-50 cursor-not-allowed",
      false: "",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
  },
});

export const requiredAsteriskVariants = cva("", {
  variants: {
    size: {
      sm: "text-label-4-medium",
      md: "text-label-3-medium",
      lg: "text-label-2-medium",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const dotIconVariants = cva("transition-all duration-200 absolute", {
  variants: {
    state: {
      checked: "opacity-100",
      unchecked: "opacity-0",
    },
    disabled: {
      true: "icon-disabled-subtle",
      false: "icon-primary-inverse",
    },
    size: {
      sm: "w-8 h-8",
      md: "w-12 h-12",
      lg: "w-16 h-16",
    },
  },
  defaultVariants: {
    state: "unchecked",
    disabled: false,
    size: "md",
  },
});
