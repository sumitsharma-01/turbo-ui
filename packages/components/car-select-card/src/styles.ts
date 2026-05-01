import { cva } from "class-variance-authority";

export const cardContainerClass = cva(
  "overflow-y-auto p-120 flex flex-col gap-160",
);
export const cardContentClass = cva("flex flex-col gap-120");

export const headerClass = cva("flex items-center justify-between");
export const headerLabelClass = cva("text-fs-130 font-medium text-slate-900");

export const containerClass = cva(
  "flex rounded-120 bg-white border border-slate-200",
);

export const imageContainerClass = cva(
  "flex items-center justify-center w-840 bg-slate-100 py-160 flex-shrink-0 rounded-l-120",
);

export const contentWrapperClass = cva("flex w-full justify-between min-w-0");
export const contentClass = cva(
  "flex flex-col justify-center px-120 h-full flex-1 min-w-0 box-border py-160",
);
export const titleClass = cva(
  "block text-fs-150 font-semibold text-slate-900 line-clamp-2 leading-[18px]",
);
export const subtitleClass = cva(
  "block text-fs-130 font-normal text-slate-500 leading-[18px] line-clamp-2",
);
export const priceWrapperClass = cva("flex items-center gap-20");
export const discountedPriceClass = cva(
  "text-fs-130 font-semibold text-slate-900",
);
export const originalPriceClass = cva(
  "text-fs-110 font-normal text-slate-400 line-through",
);
export const actionContainerClass = cva(
  "flex items-center justify-center h-full pr-120",
);
export const imageClass = cva("object-cover w-840 h-[54px]");
