import { cva } from "class-variance-authority";

export const menuTreeContainerVariants = cva(
  "flex flex-col gap-80 items-start w-full",
);

export const menuTreeHeaderVariants = cva(
  "flex gap-120 items-center w-full shrink-0",
);

export const iconContainerVariants = cva(
  "bg-white border border-solid border-slate-200 flex items-center overflow-hidden p-120 rounded-full shrink-0",
);

export const headerContentWrapperVariants = cva(
  "flex flex-1 gap-120 items-center min-h-480 min-w-px py-40",
);

export const headerTextWrapperVariants = cva(
  "flex flex-1 flex-col gap-20 items-start justify-center min-h-px min-w-px text-ellipsis whitespace-nowrap",
);

export const headingVariants = cva(
  "font-semibold text-fs-150 leading-130 text-slate-950 overflow-hidden shrink-0 w-full",
);

export const subheadingVariants = cva(
  "font-normal text-fs-130 leading-130 text-slate-500 overflow-hidden shrink-0 w-full",
);

export const chevronIconVariants = cva(
  "overflow-hidden shrink-0 size-160 flex items-center justify-center text-slate-500 transition-transform duration-200",
  {
    variants: {
      expanded: {
        true: "rotate-180",
        false: "rotate-0",
      },
    },
    defaultVariants: {
      expanded: false,
    },
  },
);

export const menuContentVariants = cva(
  "flex flex-col gap-160 items-start pl-600 shrink-0 w-full",
);

export const l2SectionVariants = cva(
  "flex flex-col gap-40 items-start shrink-0 w-full",
);

export const l2HeadingVariants = cva(
  "flex gap-80 items-center py-80 shrink-0 w-full",
);

export const l2LabelVariants = cva(
  "flex-1 font-semibold text-fs-130 leading-130 text-slate-950 min-h-px min-w-px overflow-hidden text-ellipsis whitespace-nowrap",
);

export const l3ListContainerVariants = cva(
  "flex flex-col gap-40 items-start shrink-0 w-full",
  {
    variants: {
      indented: {
        true: "pl-120",
        false: "",
      },
    },
    defaultVariants: {
      indented: true,
    },
  },
);

export const l3ListItemVariants = cva(
  "flex gap-80 items-center justify-center py-80 shrink-0 w-full",
);

export const l3ItemLabelVariants = cva(
  "flex-1 font-medium text-fs-130 leading-130 text-slate-500 h-full min-h-px min-w-px overflow-hidden text-ellipsis whitespace-nowrap",
);

export const redirectArrowVariants = cva(
  "overflow-hidden shrink-0 size-160 flex items-center justify-center text-brand-blue-300",
);

export const dividerVariants = cva(
  "h-px bg-slate-200 w-[calc(100%-36px)] self-end",
);

export const l3GridContainerVariants = cva(
  "flex flex-col gap-160 items-start pb-80 pt-120 shrink-0 w-full",
);

export const l3GridRowVariants = cva(
  "flex gap-80 items-start justify-center shrink-0 w-full",
);

export const l3GridItemVariants = cva(
  "flex flex-1 flex-col gap-40 items-center min-h-px min-w-px",
);

export const gridLogoContainerVariants = cva(
  "bg-slate-50 border border-solid border-slate-200 flex items-center justify-center overflow-hidden rounded-full shrink-0 size-640",
);

export const gridItemLabelVariants = cva(
  "font-medium text-fs-130 leading-130 text-slate-500 text-center overflow-hidden text-ellipsis whitespace-nowrap min-w-full w-min shrink-0",
);

export const listItemWithIconVariants = cva("flex gap-120 items-center w-full");

export const listItemContentVariants = cva(
  "flex flex-1 gap-120 items-center min-h-480 min-w-px py-40",
);

export const badgeContainerVariants = cva(
  "bg-slate-50 flex gap-20 h-200 items-center justify-center px-40 py-20 rounded-40 shrink-0",
);

export const badgeTextVariants = cva(
  "font-medium text-fs-110 text-slate-500 text-center whitespace-nowrap shrink-0",
);

export const chevronRightVariants = cva(
  "overflow-hidden shrink-0 size-160 flex items-center justify-center text-slate-500",
);
