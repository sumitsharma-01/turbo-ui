import { cva } from "class-variance-authority";

// Note: Barlow Condensed font is loaded by form-widget component
// and passed via className prop for first-render visibility

export const containerVariants = cva("flex flex-col gap-2 w-full");

export const labelVariants = cva("text-label-2-medium text-primary");

export const subContainerVariants = cva("flex flex-col gap-4 w-full");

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

// Wrapper around the actual input and icon slots
export const inputWrapperVariants = cva(
  "flex items-stretch w-full bg-primary rounded-alt-md border border-secondary transition-colors hover:border-tertiary-hover focus-within:border-brand-base focus-within:ring-2 focus-within:ring-border-brand-base overflow-hidden",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed bg-disabled-subtle text-disabled border-disabled hover:border-disabled",
        false: "",
      },
      error: {
        true: "border-danger-base focus-within:border-danger-base focus-within:ring-border-danger-subtle hover:border-danger-base",
        false: "",
      },
    },
    defaultVariants: {
      disabled: false,
      error: false,
    },
  },
);

// Input field styling
export const inputVariants = cva(
  "uppercase flex-1 outline-none px-12 text-heading-2-semibold text-primary placeholder:text-tertiary min-h-44 h-auto w-full",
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

// Left colored slot that contains the left icon
export const leftSlotVariants = cva(
  "min-h-44 h-auto flex flex-col gap-1 items-center justify-center icon-primary-inverse px-8 shrink-0 self-stretch",
);

// Right icon slot
export const rightSlotVariants = cva(
  "min-h-44 h-auto flex items-center justify-center shrink-0 icon-secondary hover:icon-hover mr-12 cursor-pointer",
);
