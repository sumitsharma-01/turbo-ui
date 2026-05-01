import { cva } from "class-variance-authority";

export const outerWrapperClass = cva(
  "relative flex flex-col w-[288px] shrink-0 rounded-120 overflow-hidden border border-slate-300 bg-slate-50 pb-120",
);

export const innerCardClass = cva(
  "relative z-20 flex flex-col gap-80 bg-white-500 rounded-b-120 overflow-hidden w-full shadow-sm -mb-120 pb-120",
);

export const headerClass = cva(
  "flex items-center gap-80 w-full px-120 py-120 border-b border-dashed border-slate-200",
);

export const headerLeftClass = cva("flex flex-col flex-1 min-w-0");

export const challanIdRowClass = cva(
  "flex items-center gap-40 h-200 min-h-200 w-full",
);

export const challanLabelClass = cva(
  "text-fs-110 font-normal leading-[17px] shrink-0 whitespace-nowrap text-slate-500",
);

export const challanValueClass = cva(
  "text-fs-110 font-normal leading-[17px] shrink-0 whitespace-nowrap text-slate-600",
);

export const issuedDateClass = cva(
  "text-fs-110 font-normal leading-[17px] truncate w-full text-slate-500",
);

export const addButtonClass = cva(
  "flex items-center gap-40 h-[20px] text-brand-blue-400 shrink-0 cursor-pointer",
);

export const addButtonTextClass = cva(
  "text-fs-150 font-semibold leading-[18px] text-brand-blue-400 whitespace-nowrap",
);

export const bodyClass = cva("flex flex-col gap-80 w-full");

export const titleClass = cva(
  "text-fs-150 font-semibold leading-[18px]! text-slate-900 line-clamp-2 h-[36px] px-120",
);

export const dashedDividerClass = cva(
  "w-full border-t border-dashed border-slate-200",
);

export const priceClass = cva(
  "text-fs-190 font-bold leading-[23px]  px-120 text-slate-900",
);
