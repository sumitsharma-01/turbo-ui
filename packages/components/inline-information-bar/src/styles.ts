import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "flex items-center justify-center gap-80 py-80 px-0 w-full",
  {
    variants: {},
    defaultVariants: {},
  },
);

export const labelVariants = cva(
  "font-medium leading-4 shrink-0 text-fs-110 text-white whitespace-nowrap",
  {
    variants: {},
    defaultVariants: {},
  },
);
