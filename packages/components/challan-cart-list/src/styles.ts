import { cva } from "class-variance-authority";

export const wrapperClass = cva(
  "relative isolate flex flex-col w-full rounded-120 border border-slate-200 overflow-hidden shadow-md",
);

export const itemsContainerClass = cva("relative z-20 bg-white-500", {
  variants: {
    hasInfoStrip: {
      true: "rounded-b-120 -mb-120",
      false: "",
    },
  },
  defaultVariants: { hasInfoStrip: false },
});

export const itemDividerClass = cva("w-full h-px bg-slate-200");

export const infoStripClass = cva(
  "relative z-10 bg-brand-blue-25 pt-200 pb-80 px-120",
);

export const infoStripTextClass = cva(
  "text-fs-110 font-normal text-brand-blue-300",
);

export const itemClass = cva("flex flex-col gap-80 px-120 py-160");

export const headerRowClass = cva("flex items-center justify-between");

export const challanRefClass = cva("flex items-center gap-40");

export const challanLabelClass = cva(
  "text-fs-130 font-medium leading-[17px] text-slate-500",
);

export const challanNumberClass = cva(
  "text-fs-130 leading-[17px] text-slate-950",
);

export const bodyClass = cva("flex items-start justify-between gap-160");

export const titleWrapperClass = cva("flex-1 min-w-0");

export const titleClass = cva(
  "text-fs-150 font-medium leading-[18px]! text-slate-900 line-clamp-2",
);

export const totalAmountClass = cva(
  "text-fs-150 font-medium leading-[20px]! text-slate-950 shrink-0",
);

export const feeRowClass = cva("flex items-center flex-wrap gap-40");

export const feeLabelClass = cva("text-fs-130 leading-[18px] text-slate-500");

export const feeAmountClass = cva("text-fs-130 leading-[18px] text-slate-500");

export const separatorDotClass = cva(
  "w-40 h-40 rounded-full bg-slate-400 shrink-0 self-center",
);

export const feeItemClass = cva("inline-flex items-center gap-40");

export const infoIconClass = cva(
  "shrink-0 leading-none text-slate-500 cursor-pointer",
);

// Skeleton
export const skeletonBaseClass = cva(
  "bg-slate-200 animate-pulse rounded-120 shrink-0 h-160",
);
