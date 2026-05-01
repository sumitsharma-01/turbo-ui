import { cva } from "class-variance-authority";
import type { TextAlignment } from "./types";

export const bannerContainerVariants = cva("relative w-full overflow-hidden");

export const bannerImageVariants = cva(
  "w-full h-full object-cover object-top block",
);

export const textOverlayVariants = cva(
  "absolute inset-0 z-10 pointer-events-none flex flex-col justify-start px-120 pt-120",
  {
    variants: {
      textAlignment: {
        left: "items-start",
        center: "items-center",
        right: "items-end",
      } satisfies Record<TextAlignment, string>,
    },
    defaultVariants: {
      textAlignment: "center",
    },
  },
);

export const headingVariants = cva(
  "max-w-[220px] text-[17px] font-bold leading-[20px] tracking-[0px] text-white [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden",
  {
    variants: {
      textAlignment: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      } satisfies Record<TextAlignment, string>,
    },
    defaultVariants: {
      textAlignment: "center",
    },
  },
);

export const subtitleWrapperVariants = cva("mt-20 max-w-[220px]");

export const subtitleVariants = cva(
  "text-[13px] font-medium leading-[18px] text-white [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] overflow-hidden",
  {
    variants: {
      textAlignment: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      } satisfies Record<TextAlignment, string>,
    },
    defaultVariants: {
      textAlignment: "center",
    },
  },
);
