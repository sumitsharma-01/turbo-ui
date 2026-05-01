/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const filterDropdownVariants = cva(
  "relative inline-flex items-center justify-center pl-40 pr-40 py-40 rounded-200 border transition-colors whitespace-nowrap overflow-hidden focus:outline-none shrink-0 font-medium shadow-choice-tile",
  {
    variants: {
      selected: {
        true: "",
        false: "",
      },
      inverse: {
        true: "",
        false: "",
      },
      disabled: {
        true: "cursor-not-allowed opacity-50",
        false: "cursor-pointer",
      },
    },
    compoundVariants: [
      // Not selected, not inverse
      {
        selected: false,
        inverse: false,
        className: "bg-white-500 border-slate-400 border-hairline",
      },
      // Not selected, inverse
      {
        selected: false,
        inverse: true,
        className: "bg-white-500 border-brand-blue-300 border",
      },
      // Selected, not inverse
      {
        selected: true,
        inverse: false,
        className: "bg-brand-blue-25 border-brand-blue-300 rounded-240",
      },
      // Selected, inverse
      {
        selected: true,
        inverse: true,
        className:
          "bg-white-alpha-10 border-white-500 rounded-240 border border-hairline",
      },
    ],
    defaultVariants: {
      selected: false,
      inverse: false,
      disabled: false,
    },
  },
);

export const labelVariants = cva(
  "text-fs-150 font-medium whitespace-nowrap transition-colors clickBlur",
  {
    variants: {
      selected: {
        true: "",
        false: "",
      },
      inverse: {
        true: "text-white-500",
        false: "text-slate-900",
      },
    },
    compoundVariants: [
      {
        selected: true,
        inverse: false,
        className: "text-slate-900",
      },
      {
        selected: true,
        inverse: true,
        className: "text-white-500",
      },
    ],
    defaultVariants: {
      selected: false,
      inverse: false,
    },
  },
);

export const captionVariants = cva(
  "text-fs-110 font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      inverse: {
        true: "text-white-500",
        false: "text-slate-600",
      },
    },
    defaultVariants: {
      inverse: false,
    },
  },
);

export const iconContainerVariants = cva(
  "w-240 h-240 rounded-200 flex items-center justify-center transition-colors",
  {
    variants: {
      showIconBg: {
        true: "",
        false: "",
      },
      selected: {
        true: "",
        false: "",
      },
      inverse: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // Icon with background, not selected
      {
        showIconBg: true,
        selected: false,
        inverse: false,
        className: "bg-brand-blue-300 text-white-500",
      },
      // Icon without background, not selected
      {
        showIconBg: false,
        selected: false,
        inverse: false,
        className: "bg-transparent text-brand-blue-300",
      },
      // Icon with background, selected, not inverse
      {
        showIconBg: true,
        selected: true,
        inverse: false,
        className: "bg-brand-blue-300 text-white-500",
      },
      // Icon without background, selected, not inverse
      {
        showIconBg: false,
        selected: true,
        inverse: false,
        className: "bg-transparent text-brand-blue-300",
      },
      // Icon with background, selected, inverse
      {
        showIconBg: true,
        selected: true,
        inverse: true,
        className: "bg-brand-blue-300 text-white-500",
      },
      // Icon without background, selected, inverse
      {
        showIconBg: false,
        selected: true,
        inverse: true,
        className: "bg-white-500 text-brand-blue-300",
      },
      // Icon with background, not selected, inverse
      {
        showIconBg: true,
        selected: false,
        inverse: true,
        className: "bg-brand-blue-300 text-white-500",
      },
      // Icon without background, not selected, inverse
      {
        showIconBg: false,
        selected: false,
        inverse: true,
        className: "bg-white-500 text-brand-blue-300",
      },
    ],
    defaultVariants: {
      showIconBg: true,
      selected: false,
      inverse: false,
    },
  },
);

export const chevronVariants = cva("transition-colors", {
  variants: {
    inverse: {
      true: "text-white-500",
      false: "text-slate-900",
    },
  },
  defaultVariants: {
    inverse: false,
  },
});
