import { cva } from "class-variance-authority";
import { commonBorderStyles } from "@cspl/theme";

export const containerClass = cva(
  "flex flex-col rounded-2xl bg-white-500 border-[0.5px]",
  {
    variants: {
      showShadow: {
        true: "shadow-[0_4px_12px_0_rgba(0,0,0,0.08)]",
        false: "",
      },
    },
    defaultVariants: {
      showShadow: true,
    },
  },
);

export const headingClass = cva(
  "text-fs-130 mb-100 font-semibold text-slate-900 text-ellipsis whitespace-nowrap overflow-hidden border-b-[0.5px] border-slate-200 pb-80",
);

export const sectionClass = cva("flex flex-col gap-60");

export const itemClass = cva(
  "flex items-center justify-between text-fs-130 font-normal text-slate-500 text-ellipsis whitespace-nowrap overflow-hidden",
);

export const labelClass = cva(
  "flex gap-60 text-fs-150 font-semibold text-slate-900 text-ellipsis whitespace-nowrap overflow-hidden",
);

export const separatorClass = cva(
  [commonBorderStyles["dashed-top"], "w-full h-0.5 mt-40 mb-100"].join(" "),
);

export const highlightRowClass = cva(
  "flex items-center gap-40 px-120 py-80 h-320 mt-auto overflow-hidden relative w-full rounded-b-2xl",
);
