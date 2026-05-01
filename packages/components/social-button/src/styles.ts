import { cva } from "class-variance-authority";

export const socialButtonVariants = cva(
  "flex items-center justify-between relative self-stretch w-full bg-white-500 overflow-hidden border border-solid border-slate-300 cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-white-500 text-slate-900 border-slate-300 rounded-xl hover:bg-slate-50 focus:ring-slate-300",
        primary:
          "bg-brand-blue-300 text-white-500 border-brand-blue-300 hover:bg-brand-blue-400 focus:ring-brand-blue-300",
        secondary:
          "bg-brand-blue-100 text-slate-900 border-brand-blue-100 hover:bg-brand-blue-200 focus:ring-brand-blue-300",
      },
      size: {
        large: "py-3.5 px-4 rounded-xl text-base font-semibold",
        medium: "py-2.5 px-3.5 rounded-xl text-sm font-semibold",
        small: "h-8 px-3 rounded-lg text-xs font-semibold",
        xsmall: "py-1.5 px-3 rounded-lg text-xs font-semibold",
      },
      disabled: {
        true: "bg-slate-50 !text-slate-400 border-slate-300 border border-solid rounded-lg cursor-not-allowed pointer-events-none select-none",
        false: "active:border-1 active:border-white",
      },
      loading: {
        true: "pointer-events-none select-none cursor-wait",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "large",
      disabled: false,
      loading: false,
    },
  },
);
