/* istanbul ignore file */
import { cva } from "class-variance-authority";

/**
 * Container variants for the car hero display card
 * Width: 336px (21rem), Height: 177px (11.0625rem)
 */
export const containerVariants = cva(
  "relative w-336 h-[11.0625rem] rounded-160 overflow-hidden",
  {
    variants: {
      theme: {
        light: "bg-slate-50",
        dark: "bg-neutral-800",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

/**
 * Content container (logo, title, link button area)
 * Top: 16px, Left: 16px, Width: 304px (19rem)
 */
export const contentContainerVariants = cva(
  "absolute top-160 left-160 flex flex-col gap-40 w-[19rem]",
);

/**
 * Top row containing logo and link button
 */
export const topRowVariants = cva("flex items-start justify-between w-full");

/**
 * Logo slot container
 * Height: 32px (2rem), Width: 96px (6rem)
 */
export const logoSlotVariants = cva(
  "flex items-center justify-center h-320 w-[6rem] shrink-0",
);

/**
 * Link button container
 */
export const linkButtonContainerVariants = cva(
  "flex flex-col items-end flex-1 min-w-0",
);

/**
 * Title text variants
 */
export const titleVariants = cva(
  "w-full font-semibold text-fs-150 line-clamp-1",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

/**
 * Reg plate container positioning
 * Left: 16px, Top: 141px (8.8125rem)
 */
export const regPlateContainerVariants = cva(
  "absolute left-160 top-[8.8125rem] flex items-center",
);

/**
 * Image slot container
 * Width: 180px (11.25rem), Height: 90px (5.625rem)
 */
export const imageSlotVariants = cva(
  "absolute bottom-0 right-0 w-[11.25rem] h-[5.625rem] flex items-center justify-center",
);
