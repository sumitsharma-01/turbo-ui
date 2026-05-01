import { cva } from "class-variance-authority";

// Menu container
export const menuContainerVariants = cva(
  "bg-slate-50 flex flex-col w-1000 h-full",
);

// Menu item button - small=47px (2.9375rem), medium=63px (3.9375rem)
export const menuItemVariants = cva(
  "flex flex-col items-start justify-center px-120 py-80 w-full border-b-[0.5px] border-b-slate-200 border-r-[0.5px] border-r-slate-200 clickBlur",
  {
    variants: {
      active: {
        true: "bg-brand-blue-50 shadow-[inset_3px_0_0_0_theme(colors.brand-blue.300)]",
        false: "bg-slate-50",
      },
      size: {
        small: "min-h-[2.9375rem]",
        medium: "min-h-[3.9375rem] text-start",
      },
    },
    defaultVariants: {
      active: false,
      size: "small",
    },
  },
);

// Label text - small: line-clamp-1 + nowrap, medium: line-clamp-2 (no nowrap)
export const labelVariants = cva("font-medium text-fs-130", {
  variants: {
    active: {
      true: "text-brand-blue-300",
      false: "text-slate-500",
    },
    size: {
      small: "whitespace-nowrap line-clamp-1",
      medium: "line-clamp-2",
    },
  },
  defaultVariants: {
    active: false,
    size: "small",
  },
});

// Description text
export const descriptionVariants = cva(
  "font-normal text-fs-110 text-brand-blue-300 line-clamp-1",
);
