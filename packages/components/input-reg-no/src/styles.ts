import { cva } from "class-variance-authority";

// Note: Barlow Condensed font is loaded by form-widget component
// and passed via className prop for first-render visibility

export const containerVariants = cva("flex flex-col gap-2 w-full");

export const labelVariants = cva("text-fs-150 font-medium text-slate-900");

export const subContainerVariants = cva("flex flex-col gap-1 w-full");

export const helperTextVariants = cva("text-fs-130 font-normal", {
  variants: {
    error: {
      true: "text-race-flame-700",
      false: "text-slate-500",
    },
  },
  defaultVariants: {
    error: false,
  },
});

// Wrapper around the actual input and icon slots
export const inputWrapperVariants = cva(
  "flex items-stretch w-full bg-white rounded-lego-input-lg border border-slate-400 transition-colors focus-within:border-lego-color-border-brand-primary-rest focus-within:ring-2 focus-within:ring-lego-color-border-brand-primary-focus overflow-hidden",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed bg-lego-color-surface-tertiary-disabled text-lego-color-text-primary-disabled border-lego-color-border-secondary-disabled",
        false: "",
      },
      error: {
        true: "border-race-flame-700 focus-within:border-race-flame-700 focus-within:ring-race-flame-200",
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
  "uppercase flex-1 outline-none px-0 font-semibold text-lg text-slate-900 placeholder:text-slate-300 mx-120 min-h-440 h-auto w-full",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed text-slate-500",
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
  "min-h-440 h-auto flex flex-col gap-1 items-center justify-center text-white px-80 shrink-0 self-stretch",
);

// Right icon slot
export const rightSlotVariants = cva(
  "min-h-440 h-auto flex items-center justify-center shrink-0 text-slate-600 mr-120 cursor-pointer",
);
