/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const filtersRowVariants = cva(
  [
    "flex gap-80 items-center",
    "overflow-x-auto",
    "scroll-smooth scrollbar-none",
    "[&::-webkit-scrollbar]:hidden",
    "w-full",
  ],
  {
    variants: {},
    defaultVariants: {},
  },
);

export const dividerVariants = cva(
  "flex items-center justify-center shrink-0 h-full w-140 rotate-90",
  {
    variants: {},
    defaultVariants: {},
  },
);
