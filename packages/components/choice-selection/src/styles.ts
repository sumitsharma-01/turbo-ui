/* istanbul ignore file */
import { cva } from "class-variance-authority";
import { Modes } from "@/utils/mode";

export const containerVariants = cva(
  "flex flex-col w-90 items-start transition-all duration-300",
  {
    variants: {
      mode: {
        [Modes.Light]: "bg-white text-slate-900",
        [Modes.Dark]: "bg-slate-900 text-white",
      },
      addExtraPadding: {
        true: "p-120 gap-120",
        false: "p-120 gap-120",
      },
    },
    compoundVariants: [
      {
        mode: Modes.Dark,
        className: "py-240",
      },
    ],
    defaultVariants: {
      mode: Modes.Light,
      addExtraPadding: true,
    },
  },
);

export const contentWrapperVariants = cva(
  "flex flex-col items-start gap-80 self-stretch",
  {
    variants: {
      mode: {
        [Modes.Light]: "",
        [Modes.Dark]: "",
      },
    },
    defaultVariants: {
      mode: Modes.Light,
    },
  },
);

export const chipContainerVariants = cva(
  "flex flex-wrap items-center content-center gap-80 self-stretch",
  {
    variants: {
      isMultiple: {
        true: "",
        false: "",
      },
    },
  },
);

export const helperTextVariants = cva("text-fs-110 font-normal", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-500",
      [Modes.Dark]: "text-slate-400",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});
