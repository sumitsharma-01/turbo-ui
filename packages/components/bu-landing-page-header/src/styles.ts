import { cva } from "class-variance-authority";

export const containerClass = cva("w-full relative");

export const imageWrapperClass = cva("absolute inset-0 z-0");

export const imageClass = cva("w-full h-full object-cover block");

export const overlayContainerClass = cva(
  "absolute left-0 z-10 flex flex-col break-words whitespace-normal",
  {
    variants: {
      textAlignment: {
        left: "top-[28%] w-[65%] p-120 gap-120",
        center: "top-[56px] w-full items-center px-120 gap-80",
      },
    },
    defaultVariants: { textAlignment: "left" },
  },
);

export const titleWrapperClass = cva("overflow-hidden", {
  variants: {
    hasPointers: {
      true: "",
      false: "",
    },
    textAlignment: {
      left: "",
      center: "",
    },
  },
  compoundVariants: [
    {
      hasPointers: false,
      textAlignment: "left",
      class: "min-h-780",
    },
  ],
  defaultVariants: {
    hasPointers: false,
    textAlignment: "left",
  },
});

export const titleClass = cva("text-xl font-semibold", {
  variants: {
    theme: {
      light: "text-slate-900",
      dark: "text-white-500",
    },
    hasPointers: {
      true: "line-clamp-2",
      false: "line-clamp-3",
    },
    textAlignment: {
      left: "",
      center: "text-center",
    },
  },
  defaultVariants: {
    theme: "light",
    hasPointers: false,
    textAlignment: "left",
  },
});

export const pointerClass = cva("flex items-center gap-40", {
  variants: {
    textAlignment: {
      left: "",
      center: "justify-center",
    },
  },
  defaultVariants: { textAlignment: "left" },
});

export const pointerIconClass = cva("flex-shrink-0 text-sm");

export const pointerTextClass = cva("text-fs-130 font-medium line-clamp-1");

export const trustRowClass = cva("flex items-center gap-60 h-280");

export const trustIconClass = cva("flex-shrink-0 text-sm");

export const trustTextClass = cva("text-fs-130 font-semibold line-clamp-1");
