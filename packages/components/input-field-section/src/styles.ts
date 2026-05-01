import { cva } from "class-variance-authority";
import { Modes } from "@/utils/mode";

export const containerVariants = cva("flex flex-col gap-60 w-full");

export const helperTextContainerVariants = cva(
  "flex items-center justify-between w-full",
);

export const helperTextVariants = cva("text-fs-110 font-normal", {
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

export const characterCounterVariants = cva(
  "text-fs-130 font-normal text-slate-500",
);

export const infoTextVariants = cva("text-fs-130 font-normal text-slate-500");

export const fieldLabelContainerVariants = cva("flex items-center gap-100");

export const fieldLabelTextVariants = cva(
  "text-fs-150 font-semibold flex items-center gap-10",
  {
    variants: {
      disabled: {
        true: "opacity-50",
        false: "",
      },
      mode: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-white-500",
      },
    },
    defaultVariants: {
      disabled: false,
      mode: Modes.Light,
    },
  },
);

export const fieldLabelOptionalVariants = cva("font-normal whitespace-nowrap", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-400",
      [Modes.Dark]: "text-slate-300",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});

export const fieldLabelIconWrapperVariants = cva(
  "flex items-center justify-center shrink-0 size-160 p-40",
);

export const fieldLabelIconVariants = cva("text-slate-400 icon-base");
