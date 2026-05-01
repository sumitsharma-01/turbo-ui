import { cva } from "class-variance-authority";

export const timeSlotVariants = cva(
  "min-w-780 w-full flex items-center gap-1 h-13 rounded-lg justify-center relative cursor-pointer",
  {
    variants: {
      selected: {
        true: "border border-solid border-brand-blue-300 bg-brand-blue-25",
        false: "",
      },
      disabled: {
        true: "overflow-hidden bg-slate-200 cursor-not-allowed",
        false: "",
      },
    },
    compoundVariants: [
      {
        selected: false,
        disabled: false,
        class: "border border-solid border-slate-200 bg-white",
      },
    ],
    defaultVariants: {
      selected: false,
      disabled: false,
    },
  },
);

export const labelVariants = cva(
  "font-medium text-center whitespace-nowrap text-fs-150",
  {
    variants: {
      selected: {
        true: "text-brand-blue-300",
        false: "text-slate-900",
      },
      disabled: {
        true: "text-slate-400",
        false: "",
      },
    },
    compoundVariants: [
      {
        selected: false,
        disabled: true,
        class: "text-slate-400",
      },
    ],
    defaultVariants: {
      selected: false,
      disabled: false,
    },
  },
);
