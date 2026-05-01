/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const containerVariants = cva("flex gap-120 items-center w-full", {
  variants: {
    insideCard: {
      true: "bg-lego-color-surface-light-rest border border-lego-color-border-tertiary-rest rounded-2xl p-120",
      false: "",
    },
  },
  defaultVariants: {
    insideCard: false,
  },
});

export const leftSideVariants = cva(
  "shrink-0 flex items-center justify-center overflow-hidden",
  {
    variants: {
      type: {
        avatar: "size-480 rounded-full",
        media: "size-640 rounded-lg",
        icon: "size-240",
        "icon-container": "size-480 rounded-full",
      },
    },
    defaultVariants: {
      type: "media",
    },
  },
);

export const infoMessageVariants = cva(
  "text-fs-130 font-normal leading-[18px]",
  {
    variants: {
      type: {
        negative: "text-lego-color-text-feedback-error-rest",
        positive: "text-mint-green-900",
        neutral: "text-lego-color-text-secondary-rest",
      },
    },
    defaultVariants: {
      type: "negative",
    },
  },
);
