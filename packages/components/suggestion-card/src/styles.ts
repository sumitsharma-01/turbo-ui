import { cva } from "class-variance-authority";

export const contentWrapperClass = cva("px-120 md:px-160", {
  variants: {
    selected: {
      true: "bg-lego-color-surface-brand-subtle-rest",
      false: "bg-white-500",
    },
  },
});

export const innerContentClass = cva(
  "flex items-center justify-between gap-80 overflow-hidden min-h-560 max-h-680 md:max-h-none",
  {
    variants: {
      selected: {
        true: "bg-lego-color-surface-brand-subtle-rest",
        false: "bg-white-500",
      },
      showBorder: {
        true: "border-b border-slate-200",
        false: "",
      },
    },
    defaultVariants: {
      showBorder: true,
    },
  },
);

export const mainContentClass = cva(
  "flex items-center gap-80 md:gap-160 flex-1",
);

export const leadingIconContainer = cva(
  "flex items-center justify-center shrink-0",
);

export const borderWrapperClass = cva(
  "w-full flex justify-between h-full items-center py-80 gap-40",
);

export const imageContainer = cva(
  "w-360 h-360 md:w-400 md:h-400 flex items-center justify-center overflow-hidden md:rounded-80",
);

export const textContentClass = cva(
  "flex flex-col justify-center flex-1 gap-20 md:gap-40",
);

export const titleRowClass = cva(
  "flex items-center gap-80 md:gap-40 justify-between",
);

export const titleClass = cva(
  "text-fs-150 md:text-fs-140 font-medium text-slate-900 overflow-hidden text-ellipsis leading-5",
  {
    variants: {
      multiLine: {
        true: "line-clamp-2",
        false: "line-clamp-1",
      },
    },
    defaultVariants: {
      multiLine: false,
    },
  },
);

export const supportingTextClass = cva(
  "text-fs-110 font-medium md:text-xs md:font-normal text-slate-500 w-full whitespace-pre-wrap",
);

export const chevronWrapperClass = cva(
  "flex items-center shrink-0 w-160 h-160 md:w-auto md:h-auto md:px-80 justify-center",
);

export const chevronClass = cva("w-160 h-160 md:w-240 md:h-240 text-slate-500");
