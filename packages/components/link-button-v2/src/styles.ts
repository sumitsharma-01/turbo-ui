/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const linkButtonVariants = cva(
  "inline-flex items-center gap-4 transition-colors bg-transparent select-none whitespace-nowrap text-ellipsis overflow-hidden focus:outline-none clickBlur",
  {
    variants: {
      tone: {
        brand:
          "text-brand-base-alt hover:text-brand-base-alt-hover active:text-brand-base-alt-hover",
        neutral: "text-primary hover:text-primary active:text-primary",
        inverse:
          "text-primary-inverse hover:text-primary-inverse active:text-primary-inverse",
        error:
          "text-danger-bold hover:text-danger-base active:text-danger-base",
        grey: "text-secondary hover:text-primary active:text-primary",
      },
      size: {
        xs: "text-label-4-semibold",
        sm: "text-label-3-semibold",
        md: "text-label-2-semibold",
        lg: "text-label-1-semibold",
      },
      disabled: {
        true: "cursor-not-allowed !text-disabled pointer-events-none",
        false: "cursor-pointer",
      },
      textWrapAllowed: {
        true: "whitespace-normal",
        false: "whitespace-nowrap",
      },
      underline: {
        true: "border-b border-dashed",
        false: "",
      },
      linkType: {
        default: "",
        pill: "rounded-full border border-solid border-current py-6 px-12 shrink-0",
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
      xs: "w-12 h-12",
      sm: "w-16 h-16",
      md: "w-18 h-18",
      lg: "w-20 h-20",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
