/* istanbul ignore file */
import { cva } from "class-variance-authority";
import { Modes } from "@/utils/mode";

export const containerVariants = cva(
  "flex flex-col items-start gap-120 w-full max-w-90 p-120",
  {
    variants: {
      theme: {
        [Modes.Light]: "bg-transparent",
        [Modes.Dark]: "bg-transparent",
      },
      addExtraPadding: {
        true: "p-120",
        false: "p-120",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
      addExtraPadding: false,
    },
  },
);

export const chipContainerVariants = cva("flex flex-col items-start gap-80");

export const uploadButtonVariants = cva(
  "flex flex-col gap-40 items-center justify-center relative rounded-120 border-solid cursor-pointer transition-colors",
  {
    variants: {
      theme: {
        [Modes.Light]:
          "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300",
        [Modes.Dark]:
          "bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-600",
      },
      disabled: {
        true: "cursor-not-allowed opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
      disabled: false,
    },
  },
);

export const uploadButtonContentVariants = cva(
  "flex flex-col gap-40 items-center justify-center h-780 w-1040 p-80",
);

export const plusIconContainerVariants = cva(
  "flex items-center justify-center shrink-0 rounded-200 overflow-clip relative bg-brand-blue-25",
  {
    variants: {
      size: {
        default: "w-240 h-240",
        large: "w-280 h-280",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const plusIconVariants = cva(
  "flex items-center justify-center shrink-0",
  {
    variants: {
      theme: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-white-500",
      },
      size: {
        default: "w-160 h-160",
        large: "w-180 h-180",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
      size: "default",
    },
  },
);

export const chipLabelVariants = cva(
  "font-medium leading-180 text-center text-ellipsis w-full whitespace-nowrap",
  {
    variants: {
      theme: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-white-500",
      },
      size: {
        default: "text-fs-130",
        large: "text-fs-150",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
      size: "default",
    },
  },
);

export const helperTextVariants = cva("text-fs-110 font-normal", {
  variants: {
    theme: {
      [Modes.Light]: "text-slate-500",
      [Modes.Dark]: "text-white-alpha-70",
    },
  },
  defaultVariants: {
    theme: Modes.Light,
  },
});

export const fileChipContainerVariants = cva(
  "flex flex-wrap gap-80 items-start",
);

export const fileChipVariants = cva(
  "border border-dashed inline-flex items-center gap-60 justify-center relative font-medium transition-colors whitespace-nowrap overflow-hidden focus:outline-none shrink-0 rounded-80 px-80 py-60",
  {
    variants: {
      theme: {
        [Modes.Light]: "border border-dashed border-drive-pink-300",
        [Modes.Dark]: "bg-slate-800 border border-slate-700 border-dashed",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
    },
  },
);

export const fileChipPlaceholderVariants = cva(
  "flex items-center justify-center overflow-clip rounded-80 w-full h-full",
);

export const fileChipPlaceholderTextVariants = cva(
  "font-medium leading-140 relative shrink-0 text-fs-100 text-center",
  {
    variants: {
      theme: {
        [Modes.Light]: "text-brand-blue-700",
        [Modes.Dark]: "text-brand-blue-200",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
    },
  },
);

export const fileChipRemoveButtonVariants = cva(
  "absolute right-1 top-1 overflow-clip rounded-full bg-slate-900 flex items-center justify-center cursor-pointer transition-opacity hover:opacity-70 z-10",
  {
    variants: {
      size: {
        default: "w-4 h-4",
        large: "w-180 h-180",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const fileChipRemoveIconVariants = cva("text-white-500", {
  variants: {
    size: {
      default: "w-120 h-120",
      large: "w-140 h-140",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const videoDurationOverlayVariants = cva(
  "absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent flex items-end p-40 rounded-b-80",
);

export const videoDurationTextVariants = cva("text-white text-xs font-medium");

export const pdfPreviewContainerVariants = cva(
  "flex flex-col items-center justify-center gap-40 w-full h-full p-40 bg-brand-blue-25 rounded-80",
);

export const pdfIconVariants = cva(
  "flex items-center justify-center shrink-0 text-red-600 w-240 h-240",
);

export const pdfFileNameVariants = cva(
  "text-slate-900 text-xs font-medium text-center break-all px-40",
);
