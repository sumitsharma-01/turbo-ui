import { cva } from "class-variance-authority";
import { commonBorderStyles } from "@cspl/theme";

export const containerClass = cva(
  "flex items-stretch w-full rounded-2xl bg-white border min-h-1400 [border-width:0.5px]",
  {
    variants: {
      shadow: {
        true: "[box-shadow:0_4px_12px_0_rgba(0,0,0,0.06)]",
      },
    },
    defaultVariants: {
      shadow: true,
    },
  },
);

export const leftSlotClass = cva(
  "flex items-center justify-center w-1000 relative",
);

export const contentAreaClass = cva("flex flex-col flex-1 min-w-0 relative");

export const topRowClass = cva("flex items-start gap-80 p-120");

export const textBlockClass = cva("flex flex-col gap-80 min-w-0 flex-1");

export const titleClass = cva(
  "text-slate-950 font-semibold text-fs-150  line-clamp-1",
);

export const subTitleClass = cva(
  "text-slate-900 font-semibold text-fs-130  line-clamp-1",
);

export const descriptionClass = cva(
  "text-slate-600 font-normal text-fs-110  line-clamp-3",
);

export const rightIconClass = cva(
  "flex items-center justify-center text-slate-900 flex-shrink-0 py-0.5",
);

export const highlightRowClass = cva(
  [
    commonBorderStyles["dashed-top"],
    "flex items-center gap-40 px-120 py-80 h-320 mt-auto overflow-hidden",
  ].join(" "),
  {
    variants: {
      hasLeftImage: {
        true: "rounded-br-2xl",
        false: "rounded-b-2xl",
      },
    },
    defaultVariants: {
      hasLeftImage: false,
    },
  },
);

export const statusCornerClass = cva("absolute top-120 left-0");

export const pointerListClass = cva("flex flex-col gap-60 w-full");
export const pointerRowClass = cva("flex items-center gap-80 w-full");
export const pointerIconClass = cva(
  "text-slate-600 text-fs-150 inline-flex items-center h-100 w-100",
);
export const pointerTextClass = cva(
  "text-slate-500 font-normal text-fs-110 line-clamp-1",
);

export const pointerOfferTextClass = cva(
  "text-slate-500 font-normal text-fs-130 line-clamp-1",
);

export const statusCornerBadgeClass = cva("absolute top-120 -left-2.5");

export const offerTagClass = cva(
  "text-white font-medium text-fs-110 px-2 py-0.5 rounded-full",
);
