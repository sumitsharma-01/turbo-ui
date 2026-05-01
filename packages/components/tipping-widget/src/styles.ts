import { cva } from "class-variance-authority";

export const widgetContainerClass = cva("w-full px-120 py-120");

export const containerClass = cva(
  "flex w-full flex-col gap-120 rounded-160 border border-lego-color-border-tertiary-rest bg-lego-color-surface-light-rest p-120",
);

export const ratingSectionClass = cva("flex flex-col gap-80");

export const ratingTitleRowClass = cva("flex items-center gap-40");

export const ratingTitleClass = cva(
  "text-fs-150 font-semibold leading-180 text-lego-color-text-primary-rest",
);

export const requiredAsteriskClass = cva(
  "text-fs-150 font-medium leading-180 text-race-flame-700",
);

export const starRatingWrapperClass = cva("w-full");

export const dividerClass = cva(
  "h-px w-full bg-lego-color-border-tertiary-rest",
);

export const tipSectionClass = cva("flex flex-col gap-80");

export const tipHeaderClass = cva("flex items-start gap-80");

export const mediaIconWrapperClass = cva(
  "flex h-320 w-320 shrink-0 items-center justify-center rounded-120 bg-lego-color-surface-brand-subtle-rest",
);

export const mediaIconClass = cva(
  "text-fs-170 text-lego-color-text-brand-primary-rest",
);

export const tipTextWrapperClass = cva("flex min-w-0 flex-col gap-20");

export const tipTitleClass = cva(
  "text-fs-150 font-semibold leading-180 text-lego-color-text-primary-rest",
);

export const tipSubtitleClass = cva(
  "text-fs-130 font-medium leading-180 text-lego-color-text-secondary-rest",
);

export const chipsGridClass = cva("grid w-full gap-80", {
  variants: {
    columns: {
      1: "grid-cols-1",
      2: "grid-cols-2",
      3: "grid-cols-3",
      4: "grid-cols-4",
    },
  },
  defaultVariants: {
    columns: 4,
  },
});

export const chipClass = cva("w-full justify-center");

export const ctaWrapperClass = cva("w-full");
