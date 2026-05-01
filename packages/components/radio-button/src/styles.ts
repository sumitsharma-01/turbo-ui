import { cva } from "class-variance-authority";

export const radioVariants = cva(
  "relative inline-flex items-center justify-center rounded-full border-1 border-solid cursor-pointer transition-colors duration-200 flex-shrink-0 bg-white",
  {
    variants: {
      state: {
        unchecked: "bg-white border-slate-300",
        checked: "bg-brand-blue-300 border-brand-blue-300",
      },
      disabled: {
        true: "opacity-90 cursor-not-allowed",
        false: "hover:opacity-90",
      },
      size: {
        sm: "w-160 h-160",
        md: "w-200 h-200",
        lg: "w-240 h-240",
      },
    },
    compoundVariants: [
      {
        state: "checked",
        disabled: true,
        class: "bg-brand-blue-50 border-brand-blue-50",
      },
      {
        state: "unchecked",
        disabled: true,
        class: "bg-slate-50 border-slate-300",
      },
    ],
    defaultVariants: {
      state: "unchecked",
      disabled: false,
      size: "md",
    },
  },
);

export const labelVariants = cva(
  "text-slate-900 font-regular cursor-pointer select-none",
  {
    variants: {
      size: {
        sm: "text-fs-110 leading-140",
        md: "text-fs-130 leading-180",
        lg: "text-fs-150 leading-200",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  },
);

export const requiredAsteriskVariants = cva("font-medium", {
  variants: {
    size: {
      sm: "text-140",
      md: "text-160",
      lg: "text-180",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const dotIconVariants = cva(
  "text-white transition-all duration-200 absolute",
  {
    variants: {
      state: {
        checked: "opacity-100",
        unchecked: "opacity-0",
      },
      size: {
        sm: "w-80 h-80",
        md: "w-120 h-120",
        lg: "w-160 h-160",
      },
    },
    defaultVariants: {
      state: "unchecked",
      size: "md",
    },
  },
);
