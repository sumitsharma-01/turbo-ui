import { cva } from "class-variance-authority";
import { commonBorderStyles } from "@cspl/theme";

export const containerClass = cva(
  "flex flex-col gap-120 p-120 rounded-2xl bg-white-500 border-[0.5px] shadow-[0_4px_12px_0_rgba(0,0,0,0.08)]",
);

export const cardBodyClass = cva("flex gap-80");
export const cardContentClass = cva(
  "flex flex-col flex-1 min-w-0 justify-center",
);
export const badgeClass = cva("mb-40 w-full h-200");
export const titleClass = cva(
  "text-fs-190 font-bold text-ellipsis whitespace-nowrap overflow-hidden",
);
export const subtitleClass = cva(
  "text-fs-130 mt-20 font-regular text-ellipsis whitespace-nowrap overflow-hidden",
);

export const separatorClass = cva(
  [commonBorderStyles["dashed-top"], "w-full h-0.5"].join(" "),
);

export const mediaWrapperClass = cva("w-[76px] h-[90px] rounded-lg");

export const ctaWrapperClass = cva("flex gap-120");

export const infoContainerClass = cva(
  "flex items-center justify-between w-full",
);

export const infoItemClass = cva("flex items-center gap-80 flex-1");

export const infoIconWrapperClass = cva(
  "w-400 h-400 flex items-center justify-center rounded-120",
);

export const infoVerticalDividerClass = cva("w-px h-320 bg-slate-200 mx-120");

export const infoTitleClass = cva("text-fs-130 font-medium leading-tight");
export const infoSubtitleClass = cva(
  "text-fs-110 font-regular text-slate-700 leading-tight",
);
