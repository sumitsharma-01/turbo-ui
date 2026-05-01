/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const locationHeaderContainerVariants = cva("w-full", {
  variants: {
    theme: {
      dark: "bg-brand-blue-400",
      light: "bg-slate-100",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const locationHeaderVariants = cva(
  "w-full max-w-[90rem] mx-auto px-120 sm:px-400 lg:px-880 h-8 flex items-center justify-between gap-2",
  {
    variants: {
      theme: {
        dark: "",
        light: "",
      },
    },
    defaultVariants: {
      theme: "dark",
    },
  },
);

export const cityTextVariants = cva("text-sm font-medium", {
  variants: {
    theme: {
      dark: "text-white-500",
      light: "text-slate-900",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const areaTextVariants = cva("text-sm font-normal", {
  variants: {
    theme: {
      dark: "text-white-500 opacity-60",
      light: "text-slate-500",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const iconVariants = cva("chevron-right-outline rotate-90 text-xs", {
  variants: {
    theme: {
      dark: "text-white-500",
      light: "text-slate-900",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const phoneTextVariants = cva("text-fs-150 font-semibold", {
  variants: {
    theme: {
      dark: "text-white-500",
      light: "text-slate-500",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const phoneIconVariants = cva("text-base", {
  variants: {
    theme: {
      dark: "text-white-500",
      light: "text-slate-500",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});
