import { cva } from "class-variance-authority";

export const cardVariants = cva(
  "w-full flex flex-col rounded-lego-card-md bg-lego-color-surface-tertiary-rest overflow-hidden",
  {
    variants: {
      clickable: {
        true: "cursor-pointer clickBlur",
        false: "",
      },
    },
    defaultVariants: {
      clickable: false,
    },
  },
);

export const headerVariants = cva(
  "flex items-center justify-between px-120 py-80",
);

export const contentVariants = cva(
  "flex flex-col bg-white border border-lego-color-border-tertiary-rest rounded-lego-card-md overflow-hidden",
);

export const contentStyle = {
  boxShadow: "0px -2px 6px 0px rgba(0, 0, 0, 0.04)",
} as const;

export const carDetailsSectionVariants = cva("flex items-center gap-240 p-120");

export const carDetailsBorderStyle = {
  borderBottom: "0.5px solid var(--lego-color-border-tertiary-rest, #E2E8F0)",
} as const;

export const carTextColumnVariants = cva("flex flex-1 flex-col gap-20 min-w-0");

export const carImageWrapperVariants = cva(
  "shrink-0 flex items-center justify-center overflow-hidden rounded-80 bg-lego-color-surface-tertiary-rest",
);

export const carImageVariants = cva("object-contain");

export const lowerContentVariants = cva(
  "flex flex-col gap-120 px-120 pt-120 pb-80",
);

export const itemRowVariants = cva(
  "flex items-center justify-center gap-80 w-full",
);

export const dashedDividerVariants = cva(
  "border-b border-dashed border-lego-color-border-tertiary-rest",
);

export const amountRowVariants = cva("flex items-start justify-between w-full");

export const categoryTagVariants = cva(
  "inline-flex items-center gap-40 px-80 py-40 text-fs-110 font-medium leading-160 text-lego-color-text-secondary-rest",
);
