import { cva } from "class-variance-authority";

export const dateSlotVariants = cva(
  "flex flex-col items-center h-14 rounded-lg justify-center relative transition-colors w-860 min-w-860 flex-shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default: "p-2.5",
        "view-all":
          "gap-0.5 p-2.5 border border-solid border-slate-200 bg-white",
      },
      selected: {
        true: "border border-solid border-brand-blue-300 bg-brand-blue-25 inline-flex overflow-hidden",
        false: "",
      },
      disabled: {
        true: "px-3 py-2.5 bg-slate-200 overflow-hidden",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "default",
        selected: false,
        disabled: false,
        class: "border border-solid border-slate-200 bg-white",
      },
    ],
    defaultVariants: {
      variant: "default",
      selected: false,
      disabled: false,
    },
  },
);

export const labelVariants = cva(
  "w-full relative font-normal text-center text-fs-130",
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

export const dateVariants = cva(
  "w-full relative font-medium text-center text-fs-150",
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
