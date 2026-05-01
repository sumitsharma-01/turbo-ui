/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "relative flex flex-col gap-120 p-120 w-full box-border overflow-hidden",
  {
    variants: {
      inverse: {
        true: "bg-slate-900",
        false: "bg-white-500",
      },
    },
    defaultVariants: {
      inverse: false,
    },
  },
);

export const filterRowsContainerVariants = cva("flex flex-col gap-80 w-full");

export const filterRowVariants = cva("flex gap-80 h-360 items-center w-full");

export const rowLabelVariants = cva(
  "flex flex-col justify-center font-medium text-fs-130 text-nowrap w-900 h-full overflow-ellipsis overflow-hidden shrink-0",
  {
    variants: {
      inverse: {
        true: "text-white-500",
        false: "text-slate-900",
      },
    },
    defaultVariants: {
      inverse: false,
    },
  },
);

export const buttonContainerVariants = cva(
  "flex items-start w-full h-400 shrink-0",
);

// Styles for single facet type (vertical filter card) - following FilterChip patterns
export const filterCardVariants = cva(
  "flex flex-col items-center gap-40 pt-80 pb-60 px-80 rounded-120 border-hairline border-solid transition-colors cursor-pointer shrink-0 box-border focus:outline-none w-[5.75rem] max-w-[5.75rem] h-full",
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
    },
    compoundVariants: [
      // Not selected, not inverse - matches FilterChip non-selected state
      {
        selected: false,
        inverse: false,
        className:
          "bg-white-500 border-slate-300 hover:bg-slate-50 hover:border-slate-400 active:bg-slate-100 active:border-slate-500",
      },
      // Not selected, inverse - matches FilterChip non-selected inverse state
      {
        selected: false,
        inverse: true,
        className:
          "bg-white-500 border-brand-blue-200 hover:bg-brand-blue-25 hover:border-brand-blue-300 active:bg-brand-blue-50 active:border-brand-blue-400",
      },
      // Selected, not inverse - matches FilterChip selected state
      {
        selected: true,
        inverse: false,
        className:
          "bg-brand-blue-25 border-1 border-brand-blue-300 hover:bg-brand-blue-50 hover:border-brand-blue-400 active:bg-brand-blue-100 active:border-brand-blue-500",
      },
      // Selected, inverse - matches FilterChip selected inverse state
      {
        selected: true,
        inverse: true,
        className:
          "bg-white-alpha-10 border-hairline border-white-500 hover:bg-white-alpha-20 active:bg-white-alpha-30",
      },
    ],
    defaultVariants: {
      selected: false,
      inverse: false,
    },
  },
);

// Icon container - reuses FilterChip iconContainerVariants pattern
export const filterCardIconContainerVariants = cva(
  "rounded-full flex items-center justify-center transition-colors relative",
  {
    variants: {
      showIconBg: {
        true: "bg-brand-blue-300 text-white-500",
        false: "bg-transparent text-brand-blue-300",
      },
      size: {
        small: "w-240 h-240",
        large: "w-480 h-360 bg-transparent",
      },
    },
    defaultVariants: {
      showIconBg: true,
      size: "small",
    },
  },
);

// Label - reuses FilterChip labelVariants pattern
export const filterCardLabelVariants = cva(
  "text-fs-130 font-medium text-center overflow-hidden w-full transition-colors line-clamp-2",
  {
    variants: {
      inverse: {
        true: "",
        false: "",
      },
      selected: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { selected: false, inverse: false, className: "text-slate-900" },
      { selected: false, inverse: true, className: "text-slate-900" },
      { selected: true, inverse: false, className: "text-slate-900" },
      { selected: true, inverse: true, className: "text-white-500" },
    ],
    defaultVariants: {
      inverse: false,
      selected: false,
    },
  },
);

// Caption - reuses FilterChip captionVariants pattern
export const filterCardCaptionVariants = cva(
  "text-3xs font-medium text-center transition-colors line-clamp-1",
  {
    variants: {
      inverse: {
        true: "",
        false: "",
      },
      selected: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { selected: false, inverse: false, className: "text-slate-500" },
      { selected: false, inverse: true, className: "text-slate-500" },
      { selected: true, inverse: false, className: "text-slate-500" },
      { selected: true, inverse: true, className: "text-white-500" },
    ],
    defaultVariants: {
      inverse: false,
      selected: false,
    },
  },
);

export const filterCardContentContainerVariants = cva(
  "flex flex-col items-center justify-center gap-20 w-full",
);

export const sliderContainerVariants = cva("w-full");

export const filterCardShimmerVariants = cva(
  "w-[5.75rem] max-w-[5.75rem] min-h-[5.75rem] rounded-120 border-hairline border-solid border-slate-200 bg-slate-100 animate-pulse shrink-0",
);
