import { cva } from "class-variance-authority";

export const containerClass = cva(
  "flex flex-col rounded-2xl bg-white-500 border-[0.5px] shadow-[0_4px_12px_0_rgba(0,0,0,0.08)] overflow-hidden",
);

export const headerClass = cva("flex gap-120 items-center p-120");

export const leftImageClass = cva(
  "w-480 h-480 object-cover rounded-xl overflow-hidden flex-shrink-0",
);

export const rightImageClass = cva(
  "ml-auto flex-shrink-0 rounded-lg overflow-hidden w-[54px] h-[41px] flex items-center justify-center",
);

export const contentClass = cva("flex flex-col flex-1 min-w-0 justify-center");

export const titleClass = cva(
  "text-fs-150 font-semibold text-slate-700 text-ellipsis whitespace-nowrap overflow-hidden leading-tight",
);

export const subtitleClass = cva(
  "text-fs-110 font-medium text-slate-400 text-ellipsis whitespace-nowrap overflow-hidden mt-20",
);

export const detailDividerClass = cva(
  "w-[1px] bg-slate-200 mx-160 self-stretch",
);

export const detailItemTitleClass = cva(
  "text-fs-110 font-semibold text-brand-blue-600 leading-snug",
);

export const detailItemSubtitleClass = cva(
  "text-fs-110 font-medium text-slate-700 leading-snug",
);

export const detailWrapperClass = cva("flex items-stretch");

export const detailItemClass = cva("flex gap-120 flex-1 items-center");

export const detailItemLeftIconClass = cva(
  "w-320 h-320 object-cover rounded-lg flex items-center justify-center flex-shrink-0",
);

export const ctaWrapperClass = cva(
  "flex gap-120 p-120 border-t border-slate-200",
);
export const rightBadgeClass = cva("flex flex-top ml-auto");
