import { cva } from "class-variance-authority";

export const containerVariants = cva("flex flex-col gap-80 w-full");

export const labelVariants = cva("flex items-center gap-40 h-240", {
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

export const labelTextVariants = cva("text-fs-150 font-medium text-slate-900");

export const requiredIndicatorVariants = cva(
  "text-fs-140 font-normal text-red-500",
);

export const optionalTextVariants = cva(
  "text-fs-150 font-normal text-slate-500",
);

export const messageVariants = cva("text-fs-150 font-normal text-slate-900");

export const messageHighlightVariants = cva("font-semibold text-slate-900");

export const wrapperVariants = cva(
  "flex items-center w-full bg-white rounded-140 border border-slate-300 shadow-xs p-80 transition-all cursor-text hover:bg-slate-50 hover:border-slate-200",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed border-slate-200 hover:bg-white hover:border-slate-200",
        false: "",
      },
      error: {
        true: "border-red-600",
        false: "",
      },
      focused: {
        true: "border-brand-blue-500 shadow-[0px_0px_0px_1px_white,0px_0px_0px_4px_var(--color-brand-blue-200)] hover:bg-white",
        false: "",
      },
    },
    compoundVariants: [
      {
        error: true,
        focused: true,
        className:
          "border-red-600 shadow-[0px_0px_0px_1px_white,0px_0px_0px_4px_var(--color-red-200)]",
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
  "relative flex-1 flex justify-center min-w-0",
);

export const slotVariants = cva(
  "flex-1 min-w-0 flex justify-center bg-transparent outline-none font-semibold text-slate-900 placeholder:text-slate-400 text-fs-180 text-center transition-colors",
  {
    variants: {
      disabled: {
        true: "cursor-not-allowed text-slate-400",
        false: "",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);

export const helperContainerVariants = cva(
  "flex items-start justify-end gap-80 w-full",
);

export const helperTextVariants = cva("text-fs-130 font-normal flex-1", {
  variants: {
    error: {
      true: "text-red-500",
      false: "text-slate-500",
    },
    disabled: {
      true: "text-slate-400",
      false: "",
    },
  },
  defaultVariants: {
    error: false,
    disabled: false,
  },
});
