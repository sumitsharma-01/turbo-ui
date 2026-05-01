import { cva } from "class-variance-authority";

export const overlayVariants = cva(
  "fixed inset-0 z-9999 flex justify-center items-center",
  {
    variants: {
      isOpen: {
        true: "animate-fade-in",
        false: "animate-fade-out opacity-0",
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const contentVariants = cva("relative bg-white-500 rounded-2xl", {
  variants: {
    isOpen: {
      true: "animate-fade-in",
      false: "animate-fade-out opacity-0",
    },
  },
  defaultVariants: {
    isOpen: false,
  },
});

export const backdropVariants = "absolute inset-0 bg-neutral-950 opacity-60";
