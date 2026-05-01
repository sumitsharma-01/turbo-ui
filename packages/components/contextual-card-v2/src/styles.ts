import { cva } from "class-variance-authority";

export const cardVariants = cva(
  "flex flex-col gap-80 rounded-lego-card-md bg-white-500 p-120 shadow-sm overflow-hidden h-full",
  {
    variants: {
      clickable: {
        true: "cursor-pointer clickBlur",
        false: "",
      },
      showBorder: {
        true: "border border-1 border-slate-200",
        false: "",
      },
      isSingleCard: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      clickable: false,
      showBorder: true,
      isSingleCard: true,
    },
  },
);

export const contentRowVariants = cva(
  "flex flex-row items-start justify-between gap-80 min-h-[97px]",
);

export const textColumnVariants = cva("flex flex-1 flex-col min-w-0 gap-[4px]");

export const textGroupVariants = cva("flex flex-col gap-[2px] w-full");

export const highlightTextVariants = cva(
  "font-semibold tracking-wide text-lego-color-text-brand-primary-rest",
);

export const titleVariants = cva(
  "font-semibold text-fs-150 text-lego-color-text-primary-rest line-clamp-2",
);

export const subTextVariants = cva(
  "text-fs-110 text-lego-color-text-secondary-rest line-clamp-1",
);

export const imageColumnVariants = cva(
  "relative flex shrink-0 flex-col items-center justify-center",
);

export const imageWrapperVariants = cva(
  "flex shrink-0 items-center justify-center overflow-hidden rounded-lego-card-md bg-lego-color-surface-tertiary-rest",
);

export const badgesRowVariants = cva(
  "flex flex-row items-start gap-[4px] flex-wrap",
);
