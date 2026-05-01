/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const dividerVariants = cva(
  "flex items-center justify-center shrink-0 h-full w-140 rotate-90",
  {
    variants: {},
    defaultVariants: {},
  },
);
