import { cva } from "class-variance-authority";

export const loanCalculatorContainerClass = cva(
  "flex flex-col gap-120 items-start relative w-full md:gap-240 md:border md:border-slate-200 md:rounded-240 md:shadow-lg",
  {
    variants: {
      country: {
        india: "",
        australia: "",
        uae: "",
      },
    },
    defaultVariants: {
      country: "india",
    },
  },
);

export const headerSectionClass = cva(
  "flex gap-240 items-center w-full md:mb-240",
);

export const dividerClass = cva("h-0 w-full relative md:hidden");

export const desktopContentWrapperClass = cva(
  "flex flex-col w-full md:flex-row",
);

export const desktopLeftColumnClass = cva(
  "flex flex-col gap-120 w-full md:flex-1 md:pr-240 md:border-r md:border-slate-200",
);

export const desktopRightColumnClass = cva(
  "flex flex-col gap-120 w-full md:flex-1 md:pl-240",
);

export const estimatedAmountSectionClass = cva(
  "flex flex-col gap-20 items-start px-0 py-120 w-full md:py-0",
);

export const estimatedAmountLabelClass = cva(
  "flex flex-col font-medium justify-center leading-none text-fs-150 text-slate-900 whitespace-nowrap md:text-fs-200",
);

export const estimatedAmountValueClass = cva("flex items-start w-full");

export const currencyIconClass = cva(
  "flex items-end justify-center pb-120 pt-0 px-0 self-stretch md:pb-180",
);

export const amountTextClass = cva(
  "flex flex-col font-semibold justify-center leading-none text-slate-900 tracking-tight-1 whitespace-nowrap",
);

export const interestRateTextClass = cva(
  "flex flex-col font-medium justify-center leading-none text-fs-130 text-slate-900 whitespace-nowrap md:text-base",
);

export const breakdownSectionClass = cva(
  "bg-white border border-slate-300 border-solid flex flex-col gap-120 items-start p-120 rounded-140 w-full",
);

export const breakdownItemClass = cva(
  "flex font-medium h-200 items-center justify-between leading-none text-fs-150 text-center w-full whitespace-nowrap md:text-base",
  {
    variants: {
      isTotal: {
        true: "font-semibold text-slate-900",
        false: "text-slate-500",
      },
    },
    defaultVariants: {
      isTotal: false,
    },
  },
);

export const calculatorSectionClass = cva(
  "bg-white border border-slate-300 border-solid flex flex-col gap-120 items-start overflow-clip p-120 rounded-140 w-full md:border-none md:bg-transparent md:overflow-visible md:px-0 md:py-0 md:rounded-none",
);

export const buttonClass = cva(
  "flex gap-60 h-440 items-center justify-center overflow-clip px-160 py-140 rounded-140 w-full",
  {
    variants: {
      variant: {
        primary: "bg-brand-blue-300 text-white shadow-button-primary-inset",
        secondary:
          "border-1 border-brand-blue-300 border-solid text-brand-blue-300",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export const buttonTextClass = cva("font-semibold leading-200 text-fs-170", {
  variants: {
    variant: {
      primary: "text-white",
      secondary: "text-brand-blue-300",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export const disclaimerClass = cva(
  "flex flex-col font-normal h-680 justify-center leading-none text-fs-110 text-slate-500 w-full md:h-auto md:text-xs",
);

export const complianceLogoClass = cva(
  "flex items-center justify-end px-120 py-0 w-full",
  {
    variants: {
      position: {
        mobile: "md:hidden",
        desktop: "hidden md:flex md:px-0 md:py-0 md:w-full md:justify-end",
      },
    },
    defaultVariants: {
      position: "mobile",
    },
  },
);

export const desktopFooterClass = cva(
  "hidden md:flex md:items-center md:justify-between md:gap-240 md:w-full",
);

export const backgroundPatternClass = cva(
  "absolute aspect-[1440/1016] left-0 right-0 top-0",
);
