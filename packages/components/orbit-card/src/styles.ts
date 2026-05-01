/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const wrapperClass = cva("relative w-full py-160 z-1", {
  variants: {
    hasHeader: {
      true: "h-fit",
      false: "h-fit",
    },
  },
});

export const headerVariants = cva(
  "mb-100 px-120 flex items-center gap-240 justify-between",
  {
    variants: {
      hasTag: {
        true: "relative",
        false: "",
      },
    },
    defaultVariants: {
      hasTag: false,
    },
  },
);

export const imageClass = cva("", {
  variants: {
    hasHeader: {
      true: "w-44 h-24.5 object-contain",
      false: "w-22 h-10",
    },
  },
});

export const bgWrapperClass = cva(
  "absolute -top-[20%] left-0 object-cover w-full -z-1 h-full",
  {
    variants: {
      hasHeader: {
        true: "",
        false: "-top-[30%]",
      },
    },
  },
);

export const sliderItemsClass = cva(
  "w-70 mx-auto flex items-center justify-between",
  {
    variants: {
      hasHeader: {
        true: "h-24.5",
        false: "h-600",
      },
    },
  },
);
