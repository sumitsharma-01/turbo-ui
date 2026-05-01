import { cva } from "class-variance-authority";

export const buttonGroupVariants = cva("flex w-full gap-8", {
  variants: {
    direction: {
      vertical: "flex-col",
      horizontal: "flex-row items-center",
    },
  },
  defaultVariants: {
    direction: "vertical",
  },
});

export const buttonSlotVariants = cva("min-w-0", {
  variants: {
    direction: {
      vertical: "w-full",
      horizontal: "flex-1",
    },
  },
  defaultVariants: {
    direction: "vertical",
  },
});

export const primaryLinkStackVariants = cva("flex w-full flex-col gap-4", {
  variants: {
    size: {
      small: "gap-4",
      medium: "gap-4",
      large: "gap-8",
    },
  },
  defaultVariants: {
    size: "large",
  },
});

export const contextualLabelVariants = cva(
  "text-label-3-medium text-secondary text-center",
);
