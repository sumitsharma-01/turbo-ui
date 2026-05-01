import { cva } from "class-variance-authority";

export const rootContainerClass = cva(
  "flex flex-col items-start w-full gap-240 bg-white-500 border border-slate-300 rounded-200 overflow-hidden",
);

export const headerRegionClass = cva("w-full min-w-0 flex flex-col");

export const stepperContainerClass = cva("flex flex-col w-full p-160");

export const stepRowClass = cva("flex items-start w-full");

export const stepRowButtonClass = cva(
  "flex items-start w-full appearance-none bg-transparent border-none p-0 text-left cursor-pointer",
);

export const indicatorColumnClass = cva(
  "flex flex-col gap-20 items-center px-100 self-stretch shrink-0 w-360",
);

export const dotContainerClass = cva(
  "flex items-center justify-center shrink-0 w-200 h-200",
);

export const activeDotRingClass = cva(
  "w-160 h-160 rounded-full border-4 border-brand-blue-300 bg-white-500 flex items-center justify-center",
);

export const activeDotCenterClass = cva("w-80 h-80 rounded-full bg-white");

export const inactiveDotClass = cva(
  "w-120 h-120 rounded-full bg-brand-blue-200",
);

export const connectorClass = cva("w-20 flex-1 min-h-px rounded-full", {
  variants: {
    status: {
      active: "bg-brand-blue-300",
      inactive: "bg-brand-blue-200",
    },
  },
  defaultVariants: {
    status: "inactive",
  },
});

export const stepContentClass = cva(
  "flex flex-col gap-20 flex-1 min-w-px pb-200",
);

export const stepTitleClass = cva("text-fs-170 font-medium", {
  variants: {
    status: {
      active: "text-slate-900",
      inactive: "text-slate-400",
    },
  },
  defaultVariants: {
    status: "inactive",
  },
});

export const stepDescriptionClass = cva("text-fs-130", {
  variants: {
    status: {
      active: "text-slate-500",
      inactive: "text-slate-300",
    },
  },
  defaultVariants: {
    status: "inactive",
  },
});
