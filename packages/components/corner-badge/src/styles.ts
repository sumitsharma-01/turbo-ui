/* istanbul ignore file */
import { cva } from "class-variance-authority";

export type CornerBadgeVariant =
  | "primary"
  | "success"
  | "warning"
  | "neutral"
  | "error"
  | "pink"
  | "bright-blue"
  | "orange"
  | "violet";

export type CornerBadgeSize = "small" | "large";

export const cornerBadgeClass = cva(
  "flex items-center justify-center font-semibold whitespace-nowrap overflow-hidden bg-slate-900",
  {
    variants: {
      variant: {
        primary: "!bg-brand-blue-400 text-white-500",
        success: "!bg-green-600 text-white-500",
        warning: "!bg-amber-300 text-slate-900",
        neutral: "!bg-slate-500 text-white-500",
        error: "!bg-red-700 text-white-500",
        pink: "!bg-pink-500 text-white-500",
        "bright-blue": "!bg-bright-blue-500 text-white-500",
        orange: "!bg-amber-600 text-white-500",
        violet: "!bg-violet-600 text-white-500",
      },
      size: {
        small: "h-180 pl-120 gap-40 text-3xs",
        large: "h-200 pl-120 gap-40 text-fs-110",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "large",
    },
  },
);

export const cornerBadgeIconClass = cva("", {
  variants: {
    size: {
      small: "text-4xs",
      large: "text-xs",
    },
  },
  defaultVariants: {
    size: "large",
  },
});

export const cornerBadgeTailClass = cva("flex-none -translate-x-1/100", {
  variants: {
    variant: {
      primary: "text-brand-blue-400",
      success: "text-green-600",
      warning: "text-amber-300",
      neutral: "text-slate-500",
      error: "text-red-700",
      pink: "text-pink-500",
      "bright-blue": "text-bright-blue-500",
      orange: "text-amber-600",
      violet: "text-violet-600",
    },
    size: {
      small: "h-180",
      large: "h-200",
    },
  },
  defaultVariants: {
    size: "large",
  },
});
