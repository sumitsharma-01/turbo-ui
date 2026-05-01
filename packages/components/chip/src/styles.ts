/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const chipVariants = cva(
  "border border-solid inline-flex items-center gap-60 justify-center relative font-medium transition-colors whitespace-nowrap overflow-hidden focus:outline-none shrink-0",
  {
    variants: {
      active: {
        true: "bg-brand-blue-25 border-brand-blue-300 hover:bg-brand-blue-50 hover:border-brand-blue-400  active:bg-brand-blue-100 active:border-brand-blue-500",
        false:
          "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300  active:bg-slate-100 active:border-slate-400",
      },
      disabled: {
        true: "cursor-not-allowed bg-white border-slate-200 hover:bg-white hover:border-slate-200 focus:bg-white focus:border-slate-200 active:bg-white active:border-slate-200 hover:shadow-sm focus:shadow-sm active:shadow-sm",
        false: "cursor-pointer hover:shadow-sm active:shadow-sm",
      },
      size: {
        default: "px-80 py-60 rounded-80", // 8px border radius
        medium: "px-80 py-60 rounded-80", // keep same container sizing; only icon/text differ
        large: "px-100 py-80 rounded-110", // 11px border radius
      },
      variant: {
        default: "",
        inverse: "",
        translucent: "",
      },
      chipTheme: {
        Red: "",
        Yellow: "",
        Green: "",
        Neutral: "",
        Outline: "",
      },
    },
    compoundVariants: [
      {
        chipTheme: "Red",
        active: true,
        className:
          "bg-red-100 border-red-600 hover:bg-red-100 hover:border-red-600 active:bg-red-200 active:border-red-600",
      },
      {
        chipTheme: "Yellow",
        active: true,
        className:
          "bg-amber-50 border-amber-600 hover:bg-amber-100 hover:border-amber-600 active:bg-amber-100 active:border-amber-600",
      },
      {
        chipTheme: "Green",
        active: true,
        className:
          "bg-green-100 border-mint-green-800 hover:bg-green-100 hover:border-mint-green-900 active:bg-green-200 active:border-mint-green-900",
      },
      // Inverse variant: tuned for dark surfaces
      {
        variant: "inverse",
        disabled: false,
        active: false,
        className:
          "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300  active:bg-slate-100 active:border-slate-400 cursor-pointer hover:shadow-sm active:shadow-sm",
      },
      {
        variant: "inverse",
        disabled: false,
        active: true,
        className:
          "bg-slate-950 border-slate-300 hover:bg-slate-700 hover:border-slate-400 active:bg-slate-600 active:border-slate-300",
      },
      {
        variant: "inverse",
        disabled: true,
        className:
          "cursor-not-allowed bg-white border-slate-200 hover:bg-white hover:border-slate-200 focus:bg-white focus:border-slate-200 active:bg-white active:border-slate-200 hover:shadow-sm focus:shadow-sm active:shadow-sm",
      },

      // Translucent variant: for overlays / frosted surfaces
      {
        variant: "translucent",
        disabled: false,
        active: false,
        className:
          "bg-[rgba(255,255,255,0.20)] border-[rgba(255,255,255,0.30)] hover:bg-[rgba(255,255,255,0.20)] hover:border-[rgba(255,255,255,0.60)] active:bg-[rgba(255,255,255,0.20)] active:border-[rgba(255,255,255,0.90)]",
      },
      {
        variant: "translucent",
        disabled: false,
        active: true,
        className:
          "bg-white-500 border-slate-300 hover:bg-white-500 hover:border-slate-300 active:bg-white-500 active:border-slate-300",
      },
      {
        variant: "translucent",
        disabled: true,
        className:
          "cursor-not-allowed bg-[rgba(255,255,255,0.20)] border-[rgba(255,255,255,0.30)] hover:bg-[rgba(255,255,255,0.20)] hover:border-[rgba(255,255,255,0.30)] focus:bg-[rgba(255,255,255,0.20)] focus:border-[rgba(255,255,255,0.30)] active:bg-[rgba(255,255,255,0.20)] active:border-[rgba(255,255,255,0.30)]",
      },
    ],

    defaultVariants: {
      active: false,
      disabled: false,
      size: "default",
      variant: "default",
    },
  },
);

export const labelVariants = cva(
  "font-medium tracking-none whitespace-nowrap relative transition-colors",
  {
    variants: {
      active: {
        true: "text-brand-blue-300",
        false: "text-slate-900",
      },
      disabled: {
        true: "text-slate-400",
        false: "",
      },
      variant: {
        default: "",
        inverse: "",
        translucent: "",
      },
      size: {
        default: "text-fs-130 md:text-lg",
        medium: "text-fs-130 md:text-fs-150",
        large: "text-fs-150 md:text-fs-200",
      },
      chipTheme: {
        Red: "",
        Yellow: "",
        Green: "",
        Neutral: "",
        Outline: "",
      },
    },
    compoundVariants: [
      // When not active/disabled, inverse & translucent should read well on dark surfaces
      {
        variant: "inverse",
        disabled: false,
        active: false,
        className: "text-slate-900",
      },
      {
        variant: "inverse",
        disabled: false,
        active: true,
        className: "text-white",
      },
      {
        variant: "translucent",
        disabled: false,
        active: false,
        className: "text-white",
      },
      {
        variant: "translucent",
        disabled: false,
        active: true,
        className: "text-slate-900",
      },
      {
        variant: "translucent",
        disabled: true,
        className: "text-[rgba(255,255,255,0.4)]",
      },
      {
        chipTheme: "Red",
        active: true,
        className: "text-red-700",
      },
      {
        chipTheme: "Yellow",
        active: true,
        className: "text-amber-700",
      },
      {
        chipTheme: "Green",
        active: true,
        className: "text-green-700",
      },
    ],
    defaultVariants: {
      active: false,
      disabled: false,
      variant: "default",
      size: "default",
    },
  },
);

export const iconVariants = cva(
  "flex items-center justify-center shrink-0 transition-colors",
  {
    variants: {
      active: {
        true: "text-brand-blue-300",
        false: "text-slate-900",
      },
      disabled: {
        true: "text-slate-400",
        false: "",
      },
      variant: {
        default: "",
        inverse: "",
        translucent: "",
      },
      size: {
        default: "w-140 h-140", // 14px for default
        medium: "w-200 h-200", // 20px for medium
        large: "w-160 h-160", // 16px for large
      },
      chipTheme: {
        Red: "",
        Yellow: "",
        Green: "",
        Neutral: "",
        Outline: "",
      },
    },
    compoundVariants: [
      {
        variant: ["inverse", "translucent"],
        disabled: false,
        active: false,
        className: "text-slate-900",
      },
      {
        chipTheme: "Red",
        active: true,
        className: "text-red-700",
      },
      {
        chipTheme: "Yellow",
        active: true,
        className: "text-amber-700",
      },
      {
        chipTheme: "Green",
        active: true,
        className: "text-green-700",
      },
    ],
    defaultVariants: {
      active: false,
      disabled: false,
      variant: "default",
      size: "default",
    },
  },
);

export const descriptionVariants = cva(
  "font-normal tracking-none whitespace-nowrap relative transition-colors text-slate-700",
  {
    variants: {
      disabled: {
        true: "text-slate-400",
        false: "text-slate-700",
      },
      size: {
        default: "text-110", // 11px font size
        medium: "text-110",
        large: "text-110", // 11px font size for both
      },
    },
    defaultVariants: {
      disabled: false,
      size: "default",
    },
  },
);
