import { cva } from "class-variance-authority";

export const outerWrapperClass = cva(
  "relative flex flex-col max-w-[500px] w-full rounded-120 overflow-hidden",
  {
    variants: {
      isActive: {
        true: "",
        false: "border border-dashed border-[#CAD5E2]",
      },
      selected: {
        true: "shadow-[0_0_0_2px_#392bcb]",
        false: "shadow-[0_0_0_1px_#CAD5E2]",
      },
    },
    compoundVariants: [
      {
        isActive: false,
        selected: false,
        class: "shadow-none",
      },
      {
        isActive: false,
        selected: true,
        class: "shadow-none",
      },
    ],
    defaultVariants: {
      isActive: true,
      selected: false,
    },
  },
);

export const cardBodyClass = cva("flex flex-col bg-white-500 rounded-b-120");

export const topBarClass = cva(
  "flex items-start w-full p-120 border-b border-dashed border-slate-200",
);

export const topBarHeaderContainerClass = cva("flex flex-col gap-[2px]");

export const topBarHeaderClass = cva("flex items-center gap-40");

export const topBarLabelClass = cva(
  "text-fs-110 font-normal leading-[14px] text-[#62748E]",
);

export const topBarValueClass = cva(
  "text-fs-110 font-normal leading-[14px] text-[#45556C]",
);

export const topBarIconClass = cva(
  "shrink-0 text-xs leading-none cursor-pointer",
);

export const topBarSubtitleClass = cva(
  "text-fs-110 font-normal leading-[14px] text-[#62748E] line-clamp-1",
);

export const topBarCheckboxClass = cva("ml-auto shrink-0");

export const contentAreaClass = cva(
  "flex flex-col w-full px-120 pt-80 bg-white-500",
);

export const titleMediaRowClass = cva("flex items-start gap-160 w-full");

export const titleBlockClass = cva("flex flex-col gap-80 flex-1 min-w-0");

export const titleClass = cva(
  "text-fs-150 font-semibold leading-[18px] text-slate-900 line-clamp-2",
);

export const subTitleClass = cva(
  "text-fs-110 font-semibold leading-[16px] text-slate-500 line-clamp-2",
);

export const mediaCarouselClass = cva(
  "shrink-0 w-600 h-600 rounded-80 overflow-hidden",
);

export const mediaImageClass = cva("w-full h-full object-cover");

export const topDashedDividerClass = cva(
  "border-t border-dashed border-slate-200 mt-80",
  {
    variants: {
      isPadded: {
        true: "mx-120",
        false: "",
      },
    },
    defaultVariants: {
      isPadded: false,
    },
  },
);

export const descriptionSectionClass = cva(
  "flex items-center gap-120 w-full px-120 py-80 justify-between",
);

export const descriptionClass = cva(
  "text-fs-110 font-normal !leading-[17px] text-slate-500 line-clamp-2 flex-1 min-w-0",
);

export const priceBlockClass = cva("flex flex-col items-end shrink-0");

export const priceClass = cva(
  "text-fs-190 font-bold leading-[24px] text-slate-900",
);

export const helperTextClass = cva(
  "text-3xs font-normal leading-[14px] text-slate-500",
);

export const bottomDashedDividerClass = cva(
  "w-full border-t border-dashed border-slate-200",
);

export const actionRowClass = cva(
  "flex items-center justify-between w-full px-120 pt-80 pb-120",
);

export const paidViaSectionClass = cva("flex items-center gap-[4px] shrink-0");

export const paidViaLabelClass = cva(
  "text-[9px] font-normal leading-[14px] text-[#90A1B9]",
);

export const paidViaImageClass = cva("h-[10px] w-auto");

export const infoStripClass = cva(
  "flex items-center gap-60 px-120 pt-120 pb-80 w-full",
);

export const infoStripIconClass = cva("shrink-0 text-base leading-none");

export const infoStripTextClass = cva("text-fs-110 font-medium leading-[16px]");
