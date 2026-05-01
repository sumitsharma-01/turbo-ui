/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const closeButtonVariants = cva(
  "absolute right-4 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white",
  {
    variants: {
      showDragHandle: {
        true: "top-[1.875rem]",
        false: "top-4",
      },
    },
    defaultVariants: {
      showDragHandle: false,
    },
  },
);

export const dragHandleVariants =
  "w-12 h-1 bg-slate-300 rounded-full mx-auto mb-2 flex-shrink-0";

export const mediaVariants = cva(
  "aspect-[16/9] w-full overflow-hidden flex-shrink-0",
  {
    variants: {
      hasTextAbove: {
        true: "",
        false: "rounded-t-3xl",
      },
    },
    defaultVariants: {
      hasTextAbove: true,
    },
  },
);

export const imageVariants = "w-full h-full object-cover";

export const headerVariants = "px-3 pt-5 flex-shrink-0";

export const titleVariants =
  "text-base font-semibold leading-tight text-slate-900";

export const descriptionVariants =
  "px-3 pb-3 text-slate-500 text-xs leading-relaxed flex-shrink-0";

export const buttonContainerVariants = cva(
  "w-full px-3 py-4 bg-white transform-gpu translate-z-0 flex-shrink-0",
  {
    variants: {
      align: {
        horizontal: "flex gap-2",
        vertical: "space-y-2",
      },
    },
    defaultVariants: {
      align: "horizontal",
    },
  },
);

export const errorTextVariants =
  "px-3 pb-1 text-center text-race-flame-700 text-sm leading-relaxed flex-shrink-0";

export const iconVariants = "icon-xl text-slate-900";

export const contentSlotWrapperVariants =
  "flex-1 min-h-0 overflow-y-auto transform-gpu backface-visibility-hidden";
