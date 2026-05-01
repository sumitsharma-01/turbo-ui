import { cva } from "class-variance-authority";

export const cardContainerVariants = cva(
  "bg-white border-solid flex flex-col gap-160 items-start overflow-hidden rounded-160 w-full",
  {
    variants: {
      selected: {
        true: "border-brand-blue-300 border-[1.5px]",
        false: "border-slate-300 border",
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

export const headerBannerClass = cva(
  "bg-brand-blue-25 h-[109px] overflow-hidden relative shrink-0 w-full",
);

export const headerContentClass = cva(
  "absolute flex items-start justify-between left-120 top-[32px] w-[255px]",
);

export const headerTextContainerClass = cva(
  "flex flex-col items-start relative shrink-0 w-[225px]",
);

export const headerTextWrapperClass = cva(
  "flex flex-col gap-40 items-start justify-center relative shrink-0 w-full whitespace-nowrap",
);

export const headerTitleClass = cva(
  "font-semibold leading-[23px] text-brand-blue-300 text-fs-190 shrink-0",
);

export const headerSubtitleClass = cva(
  "font-medium leading-[18px] text-slate-950 text-fs-130 shrink-0",
);

export const headerImageContainerClass = cva(
  "absolute flex items-center justify-center right-0 top-[-13px] w-[190px] h-[187px]",
);

export const headerImageClass = cva("w-[157px] h-[152px] object-contain");

export const imageSlotClass = cva(
  "relative shrink-0 w-full h-[109px] overflow-hidden",
);

export const pointersContainerClass = cva(
  "flex flex-col gap-120 items-start justify-center px-120 relative w-full",
);

export const offeringRowClass = cva("flex gap-80 items-center relative w-full");

export const offeringIconClass = cva("shrink-0 w-160 h-160 text-slate-900");

export const offeringTextClass = cva(
  "font-medium leading-[18px] text-slate-900 text-fs-130 shrink-0 whitespace-nowrap",
);

export const priceCtaSectionClass = cva(
  "bg-white border-t border-solid border-slate-300 flex items-center justify-between px-120 py-160 relative rounded-bl-160 rounded-br-160 shrink-0 w-full",
);

export const priceContainerClass = cva(
  "flex flex-col gap-80 items-start justify-center relative shrink-0",
);

export const priceRowClass = cva(
  "flex gap-40 items-center relative shrink-0 text-slate-900 whitespace-nowrap",
);

export const currentPriceClass = cva(
  "font-bold leading-[23px] text-fs-190 text-right",
);

export const slashedPriceClass = cva(
  "font-normal leading-[18px] line-through text-slate-500 text-fs-130",
);

export const discountTagClass = cva(
  "bg-lego-color-surface-dark-rest flex flex-col h-160 items-center justify-center px-60 relative rounded-full shrink-0",
);

export const discountTagTextClass = cva(
  "font-medium text-lego-color-text-inverse-rest leading-[1.3] text-2xs text-center whitespace-nowrap",
);

export const ctaContainerClass = cva(
  "flex flex-col items-start relative shrink-0 w-[112px]",
);

export const linkButtonRowClass = cva(
  "flex gap-80 items-center relative w-full ",
);

export const selectionContainerClass = cva(
  "absolute flex items-center p-80 right-80 top-80",
);
