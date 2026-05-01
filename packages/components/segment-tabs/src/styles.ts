/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "relative flex items-center w-full transition-all",
  {
    variants: {
      variant: {
        light: "bg-slate-100",
        dark: "bg-slate-900",
        brand: "bg-slate-100",
      },
      size: {
        sm: "gap-0 p-1",
        md: "gap-0 p-1",
        lg: "gap-0 p-1.5",
      },
      rounded: {
        true: "rounded-full",
        false: "",
      },
    },
    compoundVariants: [
      {
        rounded: false,
        size: "sm",
        className: "rounded-xl",
      },
      {
        rounded: false,
        size: "md",
        className: "rounded-2xl",
      },
      {
        rounded: false,
        size: "lg",
        className: "rounded-2xl",
      },
    ],
    defaultVariants: {
      variant: "light",
      size: "md",
      rounded: false,
    },
  },
);

export const sliderVariants = cva(
  "absolute transition-transform duration-300 ease-out",
  {
    variants: {
      variant: {
        light: "bg-white-500 shadow-md border border-slate-300",
        dark: "bg-slate-800 shadow-md border border-slate-600",
        brand: "bg-brand-blue-300 shadow-md border-0",
      },
      size: {
        sm: "top-1 bottom-1 left-1",
        md: "top-1 bottom-1 left-1",
        lg: "top-1.5 bottom-1.5 left-1.5",
      },
      rounded: {
        true: "rounded-full",
        false: "",
      },
    },
    compoundVariants: [
      {
        rounded: false,
        size: "sm",
        className: "rounded-lg",
      },
      {
        rounded: false,
        size: "md",
        className: "rounded-xl",
      },
      {
        rounded: false,
        size: "lg",
        className: "rounded-xl",
      },
    ],
    defaultVariants: {
      variant: "light",
      size: "md",
      rounded: false,
    },
  },
);

export const tabVariants = cva(
  "relative z-10 inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer flex-1 min-w-0 overflow-hidden bg-transparent",
  {
    variants: {
      variant: {
        light: "",
        dark: "",
        brand: "",
      },
      size: {
        sm: "h-8 px-3 gap-1.5 text-xs",
        md: "h-9 px-4 gap-1.5 text-sm",
        lg: "h-10 px-5 gap-2 text-base",
      },
      rounded: {
        true: "rounded-full",
        false: "",
      },
      active: {
        true: "",
        false: "",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed pointer-events-none",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "light",
        active: true,
        className: "text-slate-900 font-semibold",
      },
      {
        variant: "light",
        active: false,
        className: "text-slate-500 hover:text-slate-700",
      },
      {
        variant: "dark",
        active: true,
        className: "text-white-500 font-semibold",
      },
      {
        variant: "dark",
        active: false,
        className: "text-slate-400 hover:text-slate-200",
      },
      {
        variant: "brand",
        active: true,
        className: "text-white-500 font-semibold",
      },
      {
        variant: "brand",
        active: false,
        className: "text-slate-900 hover:text-slate-700",
      },
      {
        rounded: false,
        size: "sm",
        className: "rounded-lg",
      },
      {
        rounded: false,
        size: "md",
        className: "rounded-xl",
      },
      {
        rounded: false,
        size: "lg",
        className: "rounded-xl",
      },
    ],
    defaultVariants: {
      variant: "light",
      size: "md",
      rounded: false,
      active: false,
      disabled: false,
    },
  },
);

export const labelVariants = cva(
  "font-medium transition-colors truncate overflow-hidden text-ellipsis whitespace-nowrap",
  {
    variants: {
      variant: {
        light: "",
        dark: "",
        brand: "",
      },
      size: {
        sm: "",
        md: "",
        lg: "",
      },
      active: {
        true: "",
        false: "",
      },
      disabled: {
        true: "text-slate-400",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "light",
        active: true,
        className: "text-slate-900",
      },
      {
        variant: "light",
        active: false,
        className: "text-slate-600",
      },
      {
        variant: "dark",
        active: true,
        className: "text-white-500",
      },
      {
        variant: "dark",
        active: false,
        className: "text-slate-400",
      },
      {
        variant: "brand",
        active: true,
        className: "text-white-500",
      },
      {
        variant: "brand",
        active: false,
        className: "text-slate-900",
      },
    ],
    defaultVariants: {
      size: "md",
      active: false,
      disabled: false,
    },
  },
);

export const iconVariants = cva(
  "flex items-center justify-center shrink-0 transition-colors",
  {
    variants: {
      variant: {
        light: "",
        dark: "",
        brand: "",
      },
      size: {
        sm: "w-3.5 h-3.5",
        md: "w-4 h-4",
        lg: "w-4 h-4",
      },
      active: {
        true: "",
        false: "",
      },
      disabled: {
        true: "text-slate-400",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "light",
        active: true,
        className: "text-slate-900",
      },
      {
        variant: "light",
        active: false,
        className: "text-slate-600",
      },
      {
        variant: "dark",
        active: true,
        className: "text-white-500",
      },
      {
        variant: "dark",
        active: false,
        className: "text-slate-400",
      },
      {
        variant: "brand",
        active: true,
        className: "text-white-500",
      },
      {
        variant: "brand",
        active: false,
        className: "text-slate-900",
      },
    ],
    defaultVariants: {
      size: "md",
      active: false,
      disabled: false,
    },
  },
);

// Empty State Variants (single size - md only)
export const emptyStateContainerVariants = cva(
  "flex flex-col items-center justify-center text-center w-full relative px-6 min-h-[calc(100vh-15.625rem)]", // 24px = 1.5rem, 250px = 15.625rem
);

export const emptyStateImageWrapperVariants = cva(
  "flex items-center justify-center mb-6", // 24px = 1.5rem
);

export const emptyStateImageVariants = cva(
  "object-contain w-[7.5rem] h-[7.5rem]", // 120px = 7.5rem
);

export const emptyStateTitleVariants = cva(
  "m-0 mb-2 font-semibold text-slate-700 leading-[1.4] text-lg", // 8px = 0.5rem, 18px
);

export const emptyStateDescriptionVariants = cva(
  "m-0 text-sm text-slate-500 leading-[1.5] max-w-[17.5rem]", // 14px, 280px = 17.5rem
);

// Loading container variant (single size)
export const loadingContainerVariants = cva(
  "flex items-center justify-center w-full min-h-[calc(100vh-15.625rem)]",
);

// Spinner variants
export const spinnerVariants = cva(
  "border-brand-blue-200 border-t-brand-blue-300 rounded-full animate-spin",
  {
    variants: {
      size: {
        sm: "w-[1.25rem] h-[1.25rem] border-[0.1875rem]", // 20px = 1.25rem, 3px = 0.1875rem
        md: "w-[1.5rem] h-[1.5rem] border-[0.1875rem]", // 24px = 1.5rem
        lg: "w-[2rem] h-[2rem] border-[0.25rem]", // 32px = 2rem, 4px = 0.25rem
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
