import { cva } from "class-variance-authority";

export const mobileInputVariants = cva(
  "px-160 py-100 border-1 shadow-input outline-none text-base font-normal rounded-lego-input-sm",
  {
    variants: {
      disabled: {
        true: "bg-lego-color-surface-tertiary-disabled text-lego-color-text-primary-disabled border-lego-color-border-secondary-disabled cursor-not-allowed",
        false: "bg-white text-slate-900",
      },
      error: {
        true: "border-race-flame-700",
        false: "",
      },
      success: {
        true: "border-green-600",
        false: "",
      },
      focused: {
        true: "border-lego-color-border-brand-primary-rest",
        false:
          "border-slate-300 focus:border-lego-color-border-brand-primary-rest",
      },
    },
    compoundVariants: [
      {
        disabled: false,
        error: false,
        success: false,
        focused: false,
        class:
          "border-slate-300 focus:border-lego-color-border-brand-primary-rest",
      },
    ],
    defaultVariants: {
      disabled: false,
      error: false,
      success: false,
      focused: false,
    },
  },
);

export const flagBoxVariants = cva(
  "px-100 py-100 flex items-center gap-40 border-1 rounded-lego-input-sm shadow-input transition-colors",
  {
    variants: {
      disabled: {
        true: "bg-lego-color-surface-tertiary-disabled border-lego-color-border-secondary-disabled cursor-not-allowed",
        false: "bg-white",
      },
      error: {
        true: "border-race-flame-700",
        false: "",
      },
      success: {
        true: "border-green-600",
        false: "",
      },
      focused: {
        true: "border-lego-color-border-brand-primary-rest",
        false: "border-slate-300",
      },
    },
    compoundVariants: [
      {
        disabled: false,
        error: false,
        success: false,
        focused: false,
        class: "border-slate-300",
      },
    ],
    defaultVariants: {
      disabled: false,
      error: false,
      success: false,
      focused: false,
    },
  },
);

export const layoutContainerVariants = cva(
  "relative self-stretch w-full flex-[0_0_auto]",
  {
    variants: {
      showCountryCode: {
        true: "flex items-start gap-80",
        false: "block",
      },
    },
    defaultVariants: {
      showCountryCode: true,
    },
  },
);

export const countryCodeTextVariants = cva(
  "w-fit text-base font-normal whitespace-nowrap relative",
  {
    variants: {
      disabled: {
        true: "text-lego-color-text-primary-disabled",
        false: "text-slate-900",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);

export const inputWidthVariants = cva("", {
  variants: {
    showCountryCode: {
      true: "flex-1",
      false: "w-full",
    },
  },
  defaultVariants: {
    showCountryCode: true,
  },
});
