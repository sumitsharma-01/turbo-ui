import { cva } from "class-variance-authority";

export const containerClass = cva(
  "flex flex-col rounded-2xl bg-slate-50 p-120 gap-80 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-400 focus-visible:ring-offset-2",
);

export const headerClass = cva("flex items-center gap-120 min-w-0");

export const imageClass = cva(
  "w-[68px] h-480 rounded-80 shrink-0 object-contain overflow-hidden",
);

export const imagePlaceholderClass = cva(
  "w-[68px] h-480 rounded-80 shrink-0 border border-dashed border-slate-300 flex items-center justify-center bg-slate-50",
);

export const titleBadgeContainerClass = cva(
  "flex flex-col gap-20 flex-1 min-w-0 items-start",
);

export const titleClass = cva(
  "text-fs-150 font-semibold text-slate-900 truncate w-full min-w-0",
);

export const descriptionClass = cva(
  "text-fs-130 font-normal text-slate-600 w-fit",
);

export const arrowButtonClass = cva(
  "flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 shrink-0 clickBlur",
);

export const separatorClass = cva(
  "w-full border-t border-dashed border-slate-300 py-40",
);

export const detailsClass = cva("flex flex-col gap-40");

export const detailRowClass = cva(
  "flex items-center justify-between gap-120 text-fs-130 text-slate-900 min-w-0",
);

export const detailLabelClass = cva(
  "text-left truncate flex-1 min-w-0 font-semibold",
);

export const detailValueClass = cva("text-right shrink-0 font-medium");
