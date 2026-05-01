import { cva } from "class-variance-authority";

export const overlayVariants = cva(
  "fixed inset-0 z-9999 flex justify-center items-center",
  {
    variants: {
      isOpen: {
        true: "animate-fade-in",
        false: "animate-fade-out opacity-0",
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const backdropVariants = "absolute inset-0 bg-neutral-950 opacity-60";

export const cardVariants = cva("bg-white relative overflow-clip shadow-lg", {
  variants: {
    isOpen: {
      true: "animate-scale-in",
      false: "animate-fade-out",
    },
    orientation: {
      Vertical: "flex flex-col rounded-200",
      Horizontal: "flex flex-col rounded-200",
      "Image outside": "flex flex-row rounded-200",
    },
    size: {
      XL: "w-4xl",
      L: "w-2xl",
      M: "w-112",
      S: "w-96",
    },
  },
  compoundVariants: [
    {
      orientation: "Vertical",
      className: "max-h-125 min-h-1000 pb-880",
    },
    {
      orientation: "Horizontal",
      className: "h-125 pb-880",
    },
    {
      orientation: "Image outside",
      className: "h-[600px]",
    },
  ],
  defaultVariants: {
    isOpen: false,
    orientation: "Vertical",
    size: "XL",
  },
});

export const containerVariants = cva("relative w-full", {
  variants: {
    orientation: {
      Vertical: "flex flex-col shrink-0",
      Horizontal: "flex flex-row flex-1 min-h-0",
      "Image outside": "flex flex-row flex-1 min-h-0",
    },
  },
  defaultVariants: {
    orientation: "Vertical",
  },
});

export const imageContainerVariants = cva("", {
  variants: {
    orientation: {
      Vertical: "w-full h-[190px] shrink-0",
      Horizontal: "flex-1 min-w-0 h-full",
      "Image outside": "flex-1 min-w-0 h-full",
    },
  },
  defaultVariants: {
    orientation: "Vertical",
  },
});

export const contentAreaVariants = cva("flex flex-col", {
  variants: {
    orientation: {
      Vertical: "w-full shrink-0 py-120",
      Horizontal: "flex-1 min-w-0 h-full",
      "Image outside": "flex-1 min-w-0 h-full",
    },
  },
  defaultVariants: {
    orientation: "Vertical",
  },
});

export const scrollContentVariants = cva("flex-1 min-h-0", {
  variants: {
    showScrollBar: {
      true: "overflow-y-auto",
      false:
        "overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
    },
  },
  defaultVariants: {
    showScrollBar: false,
  },
});

export const headerVariants =
  "border-b border-[#cad5e2] flex items-center pl-200 pr-540 py-200 w-full shrink-0";

export const titleVariants =
  "font-geist font-semibold text-fs-200 leading-[24px] text-[#020618] w-full";

export const subTitleVariants =
  "font-geist font-normal text-xs leading-4.5 text-[#62748e] w-full";

export const closeButtonVariants =
  "absolute right-200 top-160 z-10 flex items-center justify-center size-320 rounded-full bg-[#f6f5ff] cursor-pointer border-0 p-0";

export const iconVariants = "size-200 text-[#4736fe]";

export const ctaFooterVariants = cva("bg-white w-full shrink-0", {
  variants: {
    position: {
      absolute: "absolute bottom-0 left-0 right-0 p-200",
      flow: "p-200",
    },
  },
  defaultVariants: {
    position: "absolute",
  },
});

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
