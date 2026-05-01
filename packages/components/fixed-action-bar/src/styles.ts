import { cva } from "class-variance-authority";

export const fixedActionBarVariants = cva(
  "bg-white p-120 flex items-center gap-80 z-50 rounded-t-xl shadow-footer",
  {
    variants: {},
    defaultVariants: {},
  },
);
