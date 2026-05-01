import { cva } from "class-variance-authority";

/**
 * Container for the entire range slider component
 */
export const containerVariants = cva("flex items-start relative", {
  variants: {
    disabled: {
      true: "opacity-50 pointer-events-none",
      false: "",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

/**
 * Container for the labels section (left side)
 * Width is set via inline style based on longest label to prevent layout shift
 */
export const labelsContainerVariants = cva(
  "flex flex-col items-end relative shrink-0 gap-20",
);

/**
 * Individual row item containing label and optional tick line
 */
export const rowItemVariants = cva(
  "flex gap-40 items-center justify-end pr-120 py-40 relative shrink-0 w-full",
  {
    variants: {
      active: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

/**
 * Active label container with brand background
 */
export const activeLabelVariants = cva(
  "flex h-220 isolate items-center relative shrink-0 w-full",
);

/**
 * Active label inner container with arrow pointer
 */
export const activeLabelContainerVariants = cva(
  "bg-brand-blue-300 flex flex-1 h-full items-center justify-center px-60 py-20 relative rounded-40 z-10 mr-120 cursor-grab active:cursor-grabbing select-none",
);

/**
 * Active label text
 * Uses fs-110 (11px) font size, medium weight, white color
 */
export const activeLabelTextVariants = cva(
  "text-fs-130 font-medium text-white-500 text-center whitespace-nowrap leading-[17px]",
);

/**
 * Inactive label text
 * Uses fs-110 font size, medium weight, slate-400 color
 */
export const inactiveLabelTextVariants = cva(
  "text-fs-110 font-medium text-brand-blue-300 whitespace-nowrap",
);

/**
 * Horizontal tick line for inactive labels - dashed line
 */
export const tickLineVariants = cva(
  "flex-1 h-0 max-w-[11.5px] border-t border-dashed border-slate-300",
);

/**
 * Slider track container (right side)
 */
export const trackContainerVariants = cva(
  "flex items-center relative self-stretch shrink-0",
);

/**
 * Slider track background
 */
export const trackBackgroundVariants = cva(
  "bg-slate-100 flex flex-col h-full items-center py-110 relative rounded-160 shrink-0 w-120",
);

/**
 * Track marker (horizontal line on track)
 */
export const trackMarkerVariants = cva("h-[1px] w-40 bg-slate-300");

/**
 * Active range overlay on track
 */
export const activeRangeOverlayVariants = cva(
  "absolute flex flex-col items-center w-120 rounded-320 overflow-hidden",
);

/**
 * Inner track with gradient
 */
export const innerTrackVariants = cva(
  "flex flex-1 flex-col items-center justify-center w-120 overflow-clip rounded-160",
);

/**
 * Slider handle/thumb - centered on its position via inline transform
 * Uses tokens: size-200 (1.25rem/20px), rounded-full, bg-white-500, border-2, border-brand-blue-300, shadow-md/lg/xl
 */
export const handleVariants = cva(
  "absolute left-1/2 size-200 rounded-full bg-white-500 border border-brand-blue-300 cursor-grab shadow-md z-10 transition-shadow duration-150 hover:shadow-lg active:cursor-grabbing active:shadow-xl flex items-center justify-center select-none",
  {
    variants: {
      dragging: {
        true: "cursor-grabbing shadow-xl",
        false: "",
      },
    },
    defaultVariants: {
      dragging: false,
    },
  },
);

/**
 * Arrow pointer for active label - pointy triangle
 */
export const arrowPointerVariants = cva("shrink-0");
