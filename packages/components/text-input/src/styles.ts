import { cva } from "class-variance-authority";

export const containerVariants = cva("flex flex-col gap-1.5 w-full");

export const labelVariants = cva(
  "text-fs-150 font-normal text-slate-900 flex items-center gap-1",
  {
    variants: {
      disabled: {
        true: "opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);

export const inputWrapperVariants = cva(
  "flex px-80 items-center w-full bg-white border border-slate-300 transition-colors focus-within:border-lego-color-border-brand-primary-rest cursor-text overflow-hidden",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed bg-slate-50 text-slate-400 border-slate-200",
        false: "",
      },
      error: {
        true: "border-red-500 focus-within:border-red-500",
        false: "",
      },
      size: {
        large: "px-120 rounded-lego-input-lg",
        medium: "rounded-lego-input-sm",
      },
      variant: {
        default: "",
        primary:
          "bg-lego-color-surface-brand-subtle-rest border-lego-color-border-brand-primary-focus",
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
  "flex-1 w-full bg-transparent py-80 px-80 outline-none font-normal text-slate-900 placeholder:text-slate-400",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed text-slate-500",
        false: "",
      },
      size: {
        large: "text-fs-170",
        medium: "text-fs-150",
      },
      variant: {
        default: "",
        primary: "placeholder:text-slate-500",
      },
    },
    defaultVariants: {
      disabled: false,
      size: "medium",
      variant: "default",
    },
  },
);

export const helperTextVariants = cva("text-fs-130 font-normal", {
  variants: {
    error: {
      true: "text-red-500",
      false: "text-slate-500",
    },
  },
  defaultVariants: {
    error: false,
  },
});

export const iconVariants = cva("flex items-center gap-1", {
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
