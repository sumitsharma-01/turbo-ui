/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const linkButtonVariants = cva(
  "inline-flex items-center gap-40 font-semibold transition-colors bg-transparent select-none whitespace-nowrap text-ellipsis overflow-hidden  focus:outline-none clickBlur",
  {
    variants: {
      tone: {
        brand:
          "text-lego-color-text-brand-primary-rest active:text-lego-color-text-brand-primary-hover",
        neutral: "text-slate-900 active:text-slate-800",
        inverse: "text-white active:text-white",
        error: "text-red-700 active:text-red-600",
        grey: "text-slate-500 active:text-slate-600",
      },
      size: {
        xs: "text-fs-110 md:text-xs md:font-medium", // TODO: need to verify this
        sm: "text-fs-130 md:text-fs-150",
        md: "text-fs-150 md:text-fs-170",
        lg: "text-base md:text-fs-190",
      },
      disabled: {
        true: "cursor-not-allowed text-slate-300 pointer-events-none",
        false: "cursor-pointer",
      },
      textWrapAllowed: {
        true: "whitespace-normal",
        false: "whitespace-nowrap",
      },
      underline: {
        true: "border-b border-dashed border-b-[1px]",
        false: "",
      },
      linkType: {
        default: "",
        pill: "rounded-full border border-solid border-current py-60 px-120 shrink-0",
      },
    },
    defaultVariants: {
      tone: "brand",
      size: "md",
      disabled: false,
      linkType: "default",
    },
  },
);

export const iconClass = cva("flex items-center justify-center shrink-0", {
  variants: {
    size: {
      xs: "w-120 h-120",
      sm: "w-160 h-160",
      md: "w-160 h-160",
      lg: "w-180 h-180",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
