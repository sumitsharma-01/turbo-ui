/* istanbul ignore file */
import { cva } from "class-variance-authority";

// Base chip container styles with all state combinations
export const filterChipVariants = cva(
  "relative inline-flex items-center justify-center pl-40 pr-80 py-40 rounded-200 transition-all duration-200 whitespace-nowrap focus:outline-none shrink-0 font-medium box-border shadow-choice-tile border border-[0.5px] ring-1 ring-inset",
  {
    variants: {
      state: {
        default: "",
        selected: "",
        disabled: "",
      },
      theme: {
        normal: "",
        inverse: "",
      },
    },
    compoundVariants: [
      // Default state
      {
        state: "default",
        theme: "normal",
        className:
          "bg-white-500 border-slate-400 ring-transparent cursor-pointer",
      },
      {
        state: "default",
        theme: "inverse",
        className:
          "bg-white-500 border-slate-400 ring-transparent cursor-pointer",
      },
      // Selected state
      {
        state: "selected",
        theme: "normal",
        className:
          "bg-brand-blue-25 border-transparent ring-brand-blue-300 rounded-240 cursor-pointer",
      },
      {
        state: "selected",
        theme: "inverse",
        className:
          "bg-white-alpha-10 border-transparent ring-white-500 rounded-240 cursor-pointer",
      },
      // Disabled state
      {
        state: "disabled",
        theme: "normal",
        className:
          "bg-slate-50 border-slate-200 border-dashed ring-transparent cursor-not-allowed shadow-none",
      },
      {
        state: "disabled",
        theme: "inverse",
        className:
          "bg-white-alpha-10 border-white-alpha-30 border-dashed ring-transparent cursor-not-allowed shadow-none",
      },
    ],
    defaultVariants: {
      state: "default",
      theme: "normal",
    },
  },
);

// Label text styles
export const labelVariants = cva(
  "text-fs-150 font-medium whitespace-nowrap transition-colors overflow-hidden text-ellipsis max-w-[12.75rem] clickBlur",
  {
    variants: {
      state: {
        default: "",
        selected: "",
        disabled: "",
      },
      theme: {
        normal: "",
        inverse: "",
      },
    },
    compoundVariants: [
      // Default state
      {
        state: "default",
        theme: "normal",
        className: "text-slate-900",
      },
      {
        state: "default",
        theme: "inverse",
        className: "text-slate-900",
      },
      // Selected state
      {
        state: "selected",
        theme: "normal",
        className: "text-slate-900",
      },
      {
        state: "selected",
        theme: "inverse",
        className: "text-white-500",
      },
      // Disabled state
      {
        state: "disabled",
        theme: "normal",
        className: "text-slate-300",
      },
      {
        state: "disabled",
        theme: "inverse",
        className: "text-white-alpha-20",
      },
    ],
    defaultVariants: {
      state: "default",
      theme: "normal",
    },
  },
);

// Caption text styles
export const captionVariants = cva(
  "text-fs-110 font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      state: {
        default: "",
        selected: "",
        disabled: "",
      },
      theme: {
        normal: "",
        inverse: "",
      },
    },
    compoundVariants: [
      // Default state
      {
        state: "default",
        theme: "normal",
        className: "text-slate-500",
      },
      {
        state: "default",
        theme: "inverse",
        className: "text-slate-500",
      },
      // Selected state
      {
        state: "selected",
        theme: "normal",
        className: "text-slate-500",
      },
      {
        state: "selected",
        theme: "inverse",
        className: "text-white-500",
      },
      // Disabled state
      {
        state: "disabled",
        theme: "normal",
        className: "text-slate-300",
      },
      {
        state: "disabled",
        theme: "inverse",
        className: "text-white-alpha-20",
      },
    ],
    defaultVariants: {
      state: "default",
      theme: "normal",
    },
  },
);

// Icon container styles
export const iconContainerVariants = cva(
  "w-240 h-240 rounded-200 flex items-center justify-center transition-colors relative",
  {
    variants: {
      state: {
        default: "",
        selected: "",
        disabled: "",
      },
      theme: {
        normal: "",
        inverse: "",
      },
      background: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // Default state with background
      {
        state: "default",
        theme: "normal",
        background: true,
        className: "bg-brand-blue-300 text-white-500",
      },
      {
        state: "default",
        theme: "inverse",
        background: true,
        className: "bg-brand-blue-300 text-white-500",
      },
      // Default state without background
      {
        state: "default",
        theme: "normal",
        background: false,
        className: "bg-transparent text-brand-blue-300",
      },
      {
        state: "default",
        theme: "inverse",
        background: false,
        className: "bg-transparent text-brand-blue-300",
      },
      // Selected state with background
      {
        state: "selected",
        theme: "normal",
        background: true,
        className: "bg-brand-blue-300 text-white-500",
      },
      {
        state: "selected",
        theme: "inverse",
        background: true,
        className: "bg-brand-blue-25 text-white-500",
      },
      // Selected state without background
      {
        state: "selected",
        theme: "normal",
        background: false,
        className: "bg-transparent text-brand-blue-300",
      },
      {
        state: "selected",
        theme: "inverse",
        background: false,
        className: "bg-white-500 text-brand-blue-300",
      },
      // Disabled state with background
      {
        state: "disabled",
        theme: "normal",
        background: true,
        className: "bg-slate-100 text-slate-300",
      },
      {
        state: "disabled",
        theme: "inverse",
        background: true,
        className: "bg-white-alpha-10 text-white-500",
      },
      // Disabled state without background
      {
        state: "disabled",
        theme: "normal",
        background: false,
        className: "bg-transparent text-slate-300",
      },
      {
        state: "disabled",
        theme: "inverse",
        background: false,
        className: "bg-white-500 text-slate-300",
      },
    ],
    defaultVariants: {
      state: "default",
      theme: "normal",
      background: true,
    },
  },
);
