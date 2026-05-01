import { cva } from "class-variance-authority";

export const containerVariants = cva("flex flex-col gap-8 w-full");

export const labelVariants = cva("flex items-center gap-4 h-18", {
  variants: {
    disabled: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

export const labelTextVariants = cva("text-label-2-medium text-primary");

export const requiredIndicatorVariants = cva(
  "text-label-2-medium text-danger-base",
);

export const optionalTextVariants = cva("text-label-2-regular text-secondary");

export const messageVariants = cva("text-body-3 text-secondary");

export const messageHighlightVariants = cva(
  "text-label-2-semibold text-primary",
);

export const wrapperVariants = cva(
  "flex items-center gap-8 w-full transition-all cursor-text",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed",
        false: "",
      },
      error: {
        true: "",
        false: "",
      },
      focused: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        error: true,
        focused: true,
        className: "",
      },
    ],
    defaultVariants: {
      disabled: false,
      error: false,
      focused: false,
    },
  },
);

export const slotWrapperVariants = cva(
  "relative flex-none flex items-center justify-center w-40 h-40 rounded-alt-md border bg-primary border-secondary transition-colors hover:border-brand-subtle",
  {
    variants: {
      disabled: {
        true: "bg-disabled border-disabled cursor-not-allowed",
        false: "",
      },
      error: {
        true: "border-danger-base hover:border-danger-base",
        false: "",
      },
      focused: {
        true: "border-brand-base hover:border-brand-base",
        false: "",
      },
    },
    compoundVariants: [
      {
        disabled: true,
        error: true,
        className: "border-disabled",
      },
      {
        disabled: true,
        focused: true,
        className: "border-disabled",
      },
      {
        error: true,
        focused: true,
        className: "border-danger-base hover:border-danger-base",
      },
    ],
    defaultVariants: {
      disabled: false,
      error: false,
      focused: false,
    },
  },
);

export const slotVariants = cva(
  "w-full min-w-0 bg-transparent outline-none text-label-2-semibold text-primary placeholder:text-tertiary placeholder:font-medium text-center transition-colors",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed text-disabled placeholder:text-disabled",
        false: "",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);

export const helperContainerVariants = cva(
  "flex items-start justify-end gap-8 w-full",
);

export const helperTextVariants = cva("text-body-3 flex-1", {
  variants: {
    error: {
      true: "text-danger-base",
      false: "text-secondary",
    },
    disabled: {
      true: "text-disabled",
      false: "",
    },
  },
  defaultVariants: {
    error: false,
    disabled: false,
  },
});
