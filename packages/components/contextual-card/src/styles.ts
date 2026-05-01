/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const plateVariants = cva(
  "px-0.5 py-0.75 h-full flex items-center justify-center",
  {
    variants: {
      type: {
        price: "bg-[#2A6B4A]",
        reg: "bg-slate-950",
      },
    },
    defaultVariants: {
      type: "price",
    },
  },
);

export const plateTextVariants = cva("font-medium text-slate-900 px-0.75", {
  variants: {
    type: {
      price: "text-2xs",
      reg: "text-3xs",
    },
  },
  defaultVariants: {
    type: "price",
  },
});
