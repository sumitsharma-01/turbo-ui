/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const carCardChipVariants = cva(
  "inline-flex items-center justify-center gap-20 rounded-2xl transition-colors whitespace-nowrap focus:outline-none shrink-0 font-medium py-20 px-40 clickBlur",
  {
    variants: {
      size: {
        small: "h-[18px]",
        large: "h-[21px]",
      },
    },
    defaultVariants: {
      size: "large",
    },
  },
);

export const chipTextVariants = cva("font-medium", {
  variants: {
    size: {
      small: "text-fs-90",
      large: "text-fs-110",
    },
  },
  defaultVariants: {
    size: "large",
  },
});

export const chipIconVariants = cva("object-contain", {
  variants: {
    size: {
      small: "w-100 h-100",
      large: "w-120 h-120",
    },
  },
  defaultVariants: {
    size: "large",
  },
});
