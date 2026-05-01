import { cva } from "class-variance-authority";

export const overlayVariants = cva(
  "fixed inset-0 z-9999 flex justify-center items-center",
);

export const backdropVariants = "absolute inset-0 bg-neutral-950 opacity-60";

export const cardVariants = cva(
  "bg-white relative overflow-clip shadow-lg rounded-200 flex flex-col",
  {
    variants: {
      orientation: {
        vertical: "",
        horizontal: "",
        "image-outside": "flex-row",
      },
      size: {
        xl: "w-4xl",
        lg: "w-2xl",
        md: "w-112",
        sm: "w-96",
      },
    },
    compoundVariants: [
      {
        orientation: "horizontal",
        className: "h-125",
      },
      {
        orientation: "image-outside",
        className: "h-full",
      },
    ],
    defaultVariants: {
      orientation: "vertical",
      size: "xl",
    },
  },
);

export const containerVariants = cva("relative w-full", {
  variants: {
    orientation: {
      vertical: "flex flex-col flex-1 min-h-0",
      horizontal: "flex flex-row flex-1 min-h-0",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export const imageContainerVariants = cva("flex items-center justify-center", {
  variants: {
    orientation: {
      vertical: "w-full shrink-0",
      horizontal: "flex-1 min-w-0 h-full",
      "image-outside": "flex-1 min-w-0 h-full",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export const contentAreaVariants = cva("flex flex-col", {
  variants: {
    orientation: {
      vertical: "flex-1 min-h-0 w-full",
      horizontal: "flex-1 min-w-0 h-full",
      "image-outside": "flex-1 min-w-0 min-h-0 h-full",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export const scrollContentVariants = cva("flex-1 min-h-0 overflow-y-auto", {
  variants: {
    orientation: {
      vertical: "py-100",
      horizontal: "",
      "image-outside": "",
    },
    showScrollBar: {
      true: "",
      false:
        "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
    },
  },
  defaultVariants: {
    orientation: "vertical",
    showScrollBar: false,
  },
});

export const headerVariants =
  "border-b border-slate-300 flex items-center pl-200 pr-540 py-200 w-full shrink-0";

export const titleVariants =
  "font-semibold text-fs-200 leading-240 text-slate-950 w-full";

export const subTitleVariants = "text-xs leading-180 text-slate-500 w-full";

export const closeButtonWrapperVariants = "absolute right-200 top-160 z-10";

export const ctaFooterVariants = "bg-white w-full shrink-0 p-200";

export const ctaInnerVariants = cva("flex gap-80 items-center w-full", {
  variants: {
    align: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
  },
  defaultVariants: {
    align: "horizontal",
  },
});
