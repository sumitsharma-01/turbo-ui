import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "flex flex-col items-center justify-center gap-80 py-80 px-160 bg-gradient-to-b from-white/0 to-white fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ease-out will-change-transform",
  {
    variants: {
      visible: {
        true: "translate-y-0",
        false: "translate-y-full",
      },
    },
    defaultVariants: {
      visible: true,
    },
  },
);

export const tabBarVariants = cva(
  "bg-lego-color-surface-brand-primary-rest flex items-center justify-center pl-40 pr-120 py-40 rounded-full w-full",
);

export const navItemVariants = cva(
  "flex flex-col flex-[1_0_0] items-center justify-center gap-40 -mr-80 px-80 py-80 rounded-full cursor-pointer border-none overflow-hidden min-h-px min-w-px",
  {
    variants: {
      active: {
        true: "bg-lego-color-surface-light-rest",
        false: "bg-transparent",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

export const navIconVariants = cva("", {
  variants: {
    active: {
      true: "text-lego-color-icon-brand-primary-rest",
      false: "text-white",
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const navLabelVariants = cva(
  "text-fs-110 font-semibold text-center whitespace-nowrap",
  {
    variants: {
      active: {
        true: "text-lego-color-text-brand-primary-rest",
        false: "text-white",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

export const homeIndicatorContainerVariants = cva(
  "flex flex-col items-center pb-120 pt-80 w-full",
);

export const homeIndicatorVariants = cva(
  "bg-lego-color-surface-dark-rest h-40 w-[134px] rounded-full",
);
