/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const mainNavigationContainerVariants = cva("w-full", {
  variants: {
    theme: {
      dark: "bg-brand-blue-300",
      light: "bg-slate-100",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const mainNavigationVariants = cva(
  "w-full max-w-[90rem] mx-auto px-120 sm:px-400 lg:px-880 h-18 flex gap-6 items-center",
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

export const accountButtonVariants = cva(
  "flex gap-2 p-1 rounded-full cursor-pointer items-center",
  {
    variants: {
      theme: {
        dark: "border border-brand-blue-50",
        light: "border border-brand-blue-50",
      },
    },
    defaultVariants: {
      theme: "dark",
    },
  },
);

export const accountAvatarVariants = cva(
  "text-base rounded-full w-8 h-8 flex items-center justify-center font-semibold",
  {
    variants: {
      theme: {
        dark: "text-brand-blue-300 bg-brand-blue-50",
        light: "text-white-500 bg-brand-blue-300",
      },
    },
    defaultVariants: {
      theme: "dark",
    },
  },
);

export const accountIconVariants = cva("bars-three-filled mr-2", {
  variants: {
    theme: {
      dark: "text-brand-blue-50",
      light: "text-brand-slate-900",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

export const callButtonVariants = cva(
  "flex items-center gap-2 cursor-pointer px-3 py-2 rounded-full",
  {
    variants: {
      theme: {
        dark: "text-white-500 bg-white-500/20",
        light: "text-slate-900",
      },
    },
    defaultVariants: {
      theme: "dark",
    },
  },
);
