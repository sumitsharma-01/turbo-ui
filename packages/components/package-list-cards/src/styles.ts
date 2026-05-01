import { cva } from "class-variance-authority";

export const contentContainerClass = cva(
  "flex flex-col gap-160 items-start relative w-336",
);

export const sectionHeaderClass = cva(
  "flex flex-col gap-80 items-start justify-center relative w-full",
);

export const headerRowClass = cva(
  "flex items-center justify-between relative w-full",
);

export const contentWrapperClass = cva(
  "flex flex-col gap-40 items-start flex-1 min-h-px min-w-px relative",
);

export const titleWrapperClass = cva(
  "flex flex-col items-start relative w-full",
);

export const titleRowClass = cva("flex gap-80 items-center relative w-full");

export const title1Class = cva(
  "font-semibold leading-[20px] overflow-hidden text-fs-170 text-slate-900 text-ellipsis whitespace-nowrap shrink-0",
);

export const title2Class = cva(
  "font-semibold leading-[20px] overflow-hidden text-fs-170 text-slate-900 text-ellipsis whitespace-nowrap flex-1 min-h-px min-w-px",
);

export const descriptionClass = cva(
  "font-normal leading-[20px] overflow-hidden text-fs-150 text-slate-500 text-ellipsis w-full",
);

export const tagClass = cva(
  "bg-red-500 flex flex-col h-160 items-center justify-center px-60 relative rounded-full shrink-0",
);

export const tagTextClass = cva(
  "font-medium leading-[14px] text-white-500 text-3xs text-center whitespace-nowrap",
);

export const viewAllButtonClass = cva(
  "flex flex-col h-full items-end justify-center relative shrink-0",
);

export const viewAllTextClass = cva(
  "font-semibold leading-[17px] text-brand-blue-300 text-fs-110 whitespace-nowrap",
);

export const cardsContainerClass = cva(
  "flex flex-col gap-120 items-start relative w-full",
);

export const cardClass = cva(
  "bg-lego-color-surface-light-rest border-lego-color-border-tertiary-rest border-solid flex items-start overflow-clip relative rounded-160 w-full border",
);

export const cardImageSlotClass = cva(
  "relative shrink-0 w-800 bg-slate-100 flex items-center justify-center overflow-hidden self-stretch",
);

export const cardMainContainerClass = cva(
  "border-lego-color-border-tertiary-rest border-l border-solid flex flex-col flex-1 items-start min-h-px min-w-px overflow-clip relative",
);

export const cardTitleStatusContainerClass = cva(
  "flex items-start p-120 relative shrink-0 w-full",
);

export const cardContentWrapperClass = cva(
  "flex flex-col flex-1 gap-80 items-start min-h-px min-w-px relative",
);

export const cardBadgeClass = cva(
  "bg-slate-100 flex h-200 items-center justify-center px-80 relative rounded-40",
);

export const cardBadgeTextClass = cva(
  "font-medium text-slate-500 text-3xs text-center whitespace-nowrap",
);

export const cardContentTextWrapperClass = cva(
  "flex flex-col flex-1 gap-40 items-start min-h-px min-w-px relative w-full",
);

export const cardTitleClass = cva(
  "font-semibold leading-[18px] overflow-hidden text-fs-150 text-lego-color-text-primary-rest w-full whitespace-nowrap",
);

export const cardDescriptionClass = cva(
  "font-normal leading-[18px] overflow-hidden text-fs-130 text-lego-color-text-secondary-rest w-full",
);

export const cardBottomBarClass = cva(
  "bg-gradient-to-r from-brand-blue-25 to-white border-lego-color-border-tertiary-rest border-dashed border-t flex items-center justify-between overflow-clip pl-120 pr-80 py-80 relative shrink-0 w-full",
);

export const cardLinkButtonClass = cva(
  "flex gap-20 h-160 items-center justify-center overflow-clip relative shrink-0",
);

export const cardLinkTextClass = cva(
  "font-semibold text-lego-color-text-brand-primary-rest text-fs-110 whitespace-nowrap",
);

export const cardIconButtonClass = cva(
  "flex gap-0 items-center justify-center p-60 relative rounded-full shrink-0 w-200 h-200 bg-brand-blue-300",
);

export const cardArrowIconClass = cva("shrink-0 text-white-500");

export const buttonClusterClass = cva(
  "flex items-center justify-center relative w-full",
);
