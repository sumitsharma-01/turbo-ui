/* istanbul ignore file */
import { cva } from "class-variance-authority";
import { Modes } from "@/utils/mode";

export const containerVariants = cva("flex flex-col gap-120 w-full", {
  variants: {
    mode: {
      [Modes.Light]: "bg-white",
      [Modes.Dark]: "bg-transparent",
    },
    padding: {
      default: "p-120",
      extra: "p-120 pt-240 pb-240",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
    padding: "default",
  },
});

export const itemsContainerVariants = cva(
  "flex flex-col gap-80 items-start relative shrink-0 w-full",
);

export const itemVariants = cva(
  "flex gap-120 items-center overflow-clip p-120 relative rounded-120 shrink-0 w-full h-600 cursor-pointer transition-colors",
  {
    variants: {
      mode: {
        [Modes.Light]:
          "bg-white border border-slate-200 hover:border-slate-300",
        [Modes.Dark]: "bg-white border border-white/20 hover:border-white/30",
      },
      checked: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        mode: Modes.Light,
        checked: true,
        class: "bg-brand-blue-25 border-brand-blue-300",
      },
      {
        mode: Modes.Dark,
        checked: true,
        class: "bg-white border-brand-blue-300",
      },
    ],
    defaultVariants: {
      mode: Modes.Light,
      checked: false,
    },
  },
);

export const itemLabelVariants = cva(
  "flex-1 font-medium text-fs-130 min-h-0 min-w-0 relative truncate",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-slate-900",
      },
      disabled: {
        true: "opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
      disabled: false,
    },
  },
);

export const helperTextVariants = cva(
  "flex-1 font-normal text-fs-110 min-h-0 min-w-0 relative whitespace-pre-wrap",
  {
    variants: {
      mode: {
        [Modes.Light]: "text-slate-500",
        [Modes.Dark]: "text-white-alpha-70",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);
