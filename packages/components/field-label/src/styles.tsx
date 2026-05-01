import { cva } from "class-variance-authority";
import { Modes } from "@/utils/mode";

export const containerVariants = cva("flex items-center gap-100");

export const labelVariants = cva("text-fs-150 font-semibold", {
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
});

export const requiredAsteriskVariants = cva("text-red-500 font-medium");

export const infoIconVariants = cva("text-slate-400 icon-base");

export const iconWrapperVariants = cva(
  "flex items-center justify-center shrink-0 size-160 p-40",
);
