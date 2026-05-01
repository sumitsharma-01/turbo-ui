import { cva } from "class-variance-authority";

export const containerVariants = cva("flex flex-col gap-60 w-full");

export const labelVariants = cva(
  "font-medium text-primary flex items-center gap-4",
  {
    variants: {
      size: {
        large: "text-label-1-medium",
        medium: "text-label-2-medium",
      },
      disabled: {
        true: "text-disabled",
        false: "",
      },
    },
    defaultVariants: {
      size: "medium",
      disabled: false,
    },
  },
);

export const inputWrapperVariants = cva(
  "flex px-12 items-center w-full bg-primary border border-secondary transition-colors focus-within:border-brand-base cursor-text overflow-hidden",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed bg-disabled text-disabled border-disabled",
        false: "",
      },
      error: {
        true: "border-danger-base focus-within:border-danger-base",
        false: "",
      },
      size: {
        large: "rounded-alt-lg",
        medium: "rounded-alt-md",
      },
      variant: {
        default: "",
        primary: "bg-brand-subtler border-brand-base",
      },
    },
    defaultVariants: {
      disabled: false,
      error: false,
      size: "medium",
      variant: "default",
    },
  },
);

export const inputVariants = cva(
  "flex-1 w-full bg-transparent py-8 px-8 outline-none font-regular text-primary placeholder:text-placeholder",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed text-disabled",
        false: "",
      },
      size: {
        large: "text-label-1-medium",
        medium: "text-label-2-medium",
      },
      variant: {
        default: "",
        primary: "",
      },
    },
    defaultVariants: {
      disabled: false,
      size: "medium",
      variant: "default",
    },
  },
);

export const helperTextVariants = cva("text-body-3", {
  variants: {
    error: {
      true: "text-danger-base",
      false: "text-secondary",
    },
  },
  defaultVariants: {
    error: false,
  },
});

export const iconVariants = cva("flex items-center gap-4", {
  variants: {
    size: {
      large: "text-2xl",
      medium: "text-lg",
    },
  },
  defaultVariants: {
    size: "medium",
  },
});
