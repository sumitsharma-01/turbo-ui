import { cva } from "class-variance-authority";

export const cardClass = cva(
  "flex flex-col w-full bg-white rounded-120 px-120 py-80",
);

export const lineItemClass = cva(
  "flex items-center justify-between py-120 w-full",
);

export const lineItemLeftClass = cva(
  "flex flex-1 gap-100 items-center min-w-0",
);

export const lineItemLabelRowClass = cva("flex gap-40 items-center flex-wrap");

export const lineItemLabelClass = cva(
  "text-fs-130 font-semibold leading-[16px]! whitespace-nowrap cursor-pointer",
  {
    variants: {
      selected: {
        true: "text-brand-blue-300",
        false: "text-slate-950",
      },
    },
    defaultVariants: { selected: false },
  },
);

export const lineItemPriceClass = cva(
  "text-fs-130 font-semibold leading-[16px]! whitespace-nowrap shrink-0",
  {
    variants: {
      selected: {
        true: "text-brand-blue-300",
        false: "text-slate-950",
      },
    },
    defaultVariants: { selected: false },
  },
);

export const dividerClass = cva("w-full h-px bg-slate-200 shrink-0");
