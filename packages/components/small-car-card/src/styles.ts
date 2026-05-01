import { cva } from "class-variance-authority";

export const containerClass = cva(
  "relative shrink-0 w-1400 bg-slate-50 border-[0.5px] border-slate-300 rounded-2xl overflow-hidden flex flex-col",
);

export const containerDisabledClass = cva("pointer-events-none");

export const containerEnabledClass = cva("cursor-pointer");

export const cornerBadgeClass = cva("absolute top-0 left-0 z-10");

export const imageWrapperClass = cva("relative w-full h-[90px] bg-white");

export const imageDisabledClass = cva("opacity-40");

export const imageClass = cva("object-contain p-120");

export const nativeImageClass = cva(
  "object-contain p-120 absolute inset-0 h-full w-full",
);

export const deleteButtonClass = cva(
  "absolute top-80 right-80 z-20 h-280 w-280 flex items-center justify-center rounded-full bg-brand-blue-25",
);

export const contentClass = cva(
  "p-120 flex flex-col gap-40 bg-slate-50 flex-1",
);

export const titleClass = cva(
  "text-fs-130 font-semibold text-slate-900 leading-tight line-clamp-1",
);

export const subtitleClass = cva(
  "text-fs-110 font-medium text-slate-400 line-clamp-1",
);

export const priceWrapperClass = cva(
  "flex items-baseline gap-40 flex-nowrap min-h-[16px]",
);

export const currentPriceClass = cva(
  "text-fs-110 font-semibold text-slate-900 whitespace-nowrap",
);

export const originalPriceClass = cva(
  "text-fs-90 text-3xs font-medium text-slate-400 line-through whitespace-nowrap",
);
