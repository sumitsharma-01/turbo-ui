/**
 * ListFilter Styles
 * CVA variants for ListFilter component
 */

import { cva } from "class-variance-authority";

/**
 * Container variants - main wrapper
 * Uses design tokens: bg-brand-blue-25, border-brand-blue-300, bg-white-500, border-slate-300
 */
export const containerVariants = cva(
  "flex gap-80 items-center overflow-clip p-80 relative rounded-120 cursor-pointer transition-colors border border-hairline ring-1 ring-inset",
  {
    variants: {
      selected: {
        true: "bg-brand-blue-25 border-transparent ring-brand-blue-300",
        false: "bg-white-500 border-slate-300 ring-transparent",
      },
      disabled: {
        true: "cursor-not-allowed opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      selected: false,
      disabled: false,
    },
  },
);

/**
 * Content wrapper variants
 */
export const contentWrapperVariants = cva(
  "flex flex-1 flex-col gap-20 items-start min-h-px min-w-px relative",
);

/**
 * Label container variants - wraps label, rating, icon, caption
 */
export const labelContainerVariants = cva(
  "flex gap-40 items-end relative shrink-0 w-full flex-wrap",
);

/**
 * Label text variants
 * Uses tokens: text-fs-130 (13px), text-slate-900
 */
export const labelVariants = cva(
  "font-medium relative shrink-0 text-fs-150 text-slate-900",
);

/**
 * SubText variants - displayed after the label
 * Uses tokens: text-fs-130 (13px), text-slate-500, regular weight
 */
export const subTextVariants = cva(
  "font-normal relative text-fs-150 text-slate-500 overflow-hidden line-clamp-1",
);

/**
 * Rating container variants
 */
export const ratingContainerVariants = cva(
  "flex gap-none h-full items-start relative shrink-0",
);

/**
 * Star icon variants
 * Uses tokens: size-200 (1.25rem / 20px)
 */
export const starVariants = cva("relative shrink-0 text-lg");

/**
 * Media image variants
 * Small image displayed inline with the label
 */
export const mediaImageVariants = cva(
  "relative shrink-0 size-160 object-cover rounded-40",
);

/**
 * Caption text variants
 * Uses tokens: text-3xs (9px), text-slate-500
 */
export const captionVariants = cva(
  "font-normal relative shrink-0 text-fs-110 text-slate-500 mb-20",
);

/**
 * Description text variants
 * Uses tokens: text-fs-110 (11px), text-slate-500
 */
export const descriptionVariants = cva(
  "font-normal relative shrink-0 text-fs-130 text-slate-500 w-full",
);

/**
 * Item row variants for bullet point rows
 */
export const itemRowVariants = cva("flex items-start w-full");

/**
 * Item text variants for bullet point rows
 */
export const itemTextVariants = cva(
  "font-normal relative shrink-0 text-fs-130 text-slate-500 w-full",
);
