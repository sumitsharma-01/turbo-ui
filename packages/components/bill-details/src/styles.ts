import { cva } from "class-variance-authority";

export const containerClass = cva(
  "inline-flex w-full flex-col items-start justify-start gap-120 rounded-120 bg-white p-120 outline outline-1 -outline-offset-1 outline-slate-200",
);

export const titleWrapperClass = cva(
  "inline-flex h-200 items-center justify-start gap-80 self-stretch",
);

export const titleClass = cva(
  "text-fs-150 font-semibold leading-180 text-slate-900",
);

export const listContainerClass = cva(
  "flex flex-col items-start justify-start gap-80 self-stretch",
);

export const separatorClass = cva("h-[1px] self-stretch bg-slate-200");

export const listItemClass = cva(
  "inline-flex items-center justify-between self-stretch",
  {
    variants: {
      hasTopDivider: {
        true: "pt-40",
        false: "",
      },
    },
    defaultVariants: {
      hasTopDivider: false,
    },
  },
);

export const labelWrapperClass = cva(
  "flex h-180 shrink-0 items-center justify-start gap-80",
);

export const valueWrapperClass = cva(
  "flex flex-1 items-center justify-end gap-40",
);

export const lineItemTextClass = cva("", {
  variants: {
    state: {
      bold: "text-fs-150 font-semibold leading-180 text-slate-900",
      success: "text-fs-130 font-normal leading-200 text-mint-green-900",
      default: "text-fs-130 font-normal leading-200",
    },
    isLabel: {
      true: "",
      false: "font-medium",
    },
  },
  compoundVariants: [
    {
      state: "default",
      isLabel: true,
      className: "text-slate-500",
    },
    {
      state: "default",
      isLabel: false,
      className: "text-slate-900",
    },
  ],
  defaultVariants: {
    state: "default",
    isLabel: true,
  },
});
