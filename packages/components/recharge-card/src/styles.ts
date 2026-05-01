import { cva } from "class-variance-authority";

export const containerClass = cva(
  "w-full rounded-120 border border-solid border-lego-color-border-tertiary-rest inline-flex flex-col justify-start items-center overflow-clip bg-lego-color-surface-subtle-rest",
);

export const headerWrapperClass = cva("w-full");

export const balanceSectionClass = cva(
  "w-full px-120 py-140 inline-flex justify-between items-center bg-white",
);

export const balanceTextClass = cva("text-fs-150 font-semibold", {
  variants: {
    isLowBalance: {
      true: "text-lego-color-text-feedback-error-rest",
      false: "text-lego-color-text-primary-rest",
    },
  },
  defaultVariants: {
    isLowBalance: false,
  },
});

export const balanceValueWrapperClass = cva("flex justify-end items-center");

export const balanceIconClass = cva("text-lego-color-icon-brand-primary-rest");

export const rechargeContentClass = cva(
  "w-full bg-lego-color-surface-subtle-rest flex flex-col justify-start items-start gap-160 px-120 py-160",
);

export const chipsWrapperClass = cva(
  "self-stretch inline-flex gap-120 items-center",
);

export const errorContentClass = cva(
  "self-stretch py-240 bg-white flex flex-col justify-start items-center gap-160",
);

export const errorImageWrapperClass = cva(
  "relative overflow-clip rounded-120 w-[232px]",
);

export const errorImageClass = cva("w-full h-full block", {
  variants: {
    objectProperty: {
      cover: "object-cover",
      contain: "object-contain",
      fill: "object-fill",
      none: "object-none",
      "scale-down": "object-scale-down",
    },
  },
  defaultVariants: {
    objectProperty: "cover",
  },
});

export const errorTextWrapperClass = cva(
  "self-stretch px-160 flex flex-col justify-start items-center gap-120",
);

export const errorTitleClass = cva(
  "self-stretch text-center text-lego-color-text-primary-rest text-fs-170 font-semibold",
);

export const errorDescriptionClass = cva(
  "self-stretch text-center text-lego-color-text-secondary-rest text-fs-130 font-normal",
);
