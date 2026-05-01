import { cva } from "class-variance-authority";

// Main card container styles
// lego/color/surface/light-rest (#ffffff) = white-500
// lego/color/border/tertiary/rest (#e2e8f0) = slate-200
// lego/color/border/secondary/rest (#cad5e2) = slate-300
// lego/color/surface/subtle/rest (#f8fafc) = slate-50
// Heights from Figma: small=79px (4.9375rem), medium=96px (6rem), large=115px (7.1875rem)
export const cardContainerVariants = cva(
  "flex items-start rounded-120 w-full cursor-pointer transition-all border border-hairline clickBlur relative",
  {
    variants: {
      selected: {
        true: "bg-brand-blue-25 border-transparent after:absolute after:inset-0 after:rounded-120 after:border after:border-brand-blue-300 after:pointer-events-none",
        false: "bg-white-500 border-slate-300",
      },
      disabled: {
        true: "cursor-not-allowed opacity-50",
        false: "",
      },
      size: {
        small: "h-[5.125rem]",
        medium: "h-[6.25rem]",
        large: "h-[7.625rem]",
      },
    },
    defaultVariants: {
      selected: false,
      disabled: false,
      size: "small",
    },
  },
);

// Left content container
export const contentContainerVariants = cva(
  "self-stretch flex-1 flex items-start justify-start py-80 min-h-px min-w-px overflow-clip",
);

// Inner content wrapper
export const contentWrapperVariants = cva(
  "flex-1 flex h-full flex-col gap-60 items-start px-80 min-h-px min-w-px",
);

// Badge container (right side of checkbox)
export const badgeContainerVariants = cva(
  "shrink-0 h-160 relative flex items-center justify-center",
);

// Label container (title + count)
export const labelContainerVariants = cva(
  "flex flex-1 flex-col gap-40 items-start pb-20 w-full min-h-px",
);

// Label line (title row with count)
export const labelLineVariants = cva("flex gap-40 items-end w-full");

// Title text styles - Mobile/Body2 - 13/medium from Figma
// black (#020618) = slate-950
export const titleVariants = cva("font-medium text-fs-150 text-slate-950", {
  variants: {
    lineClamp: {
      1: "line-clamp-1",
      2: "line-clamp-2",
      3: "line-clamp-3",
      4: "line-clamp-4",
    },
  },
  defaultVariants: {
    lineClamp: 1,
  },
});

// Caption text styles - Mobile/Caption - 9/regular from Figma
// lego/color/text/secondary/rest (#62748e) = slate-500
export const captionVariants = cva(
  "font-normal text-fs-110 text-slate-500 shrink-0 mt-auto self-start",
);

// Description container
export const descriptionContainerVariants = cva(
  "flex flex-col items-start w-full",
);

// Description text (single line) - Mobile/Body3 - 11/regular from Figma
// lego/color/text/secondary/rest (#62748e) = slate-500
export const descriptionVariants = cva(
  "font-normal text-fs-130 text-slate-500 w-full",
  {
    variants: {
      lineClamp: {
        1: "line-clamp-1",
        2: "line-clamp-2",
      },
    },
    defaultVariants: {
      lineClamp: 1,
    },
  },
);

// Item row (for bullet items)
export const itemRowVariants = cva("flex gap-40 items-start w-full");

// Bullet text - Mobile/Body3 - 11/regular from Figma
// lego/color/text/secondary/rest (#62748e) = slate-500
export const bulletTextVariants = cva("text-fs-130 text-slate-500 shrink-0");

// Item text styles - Mobile/Body3 - 11/regular from Figma
// lego/color/text/secondary/rest (#62748e) = slate-500
export const itemTextVariants = cva(
  "flex-1 font-normal text-fs-130 text-slate-500 min-h-px min-w-px",
  {
    variants: {
      lineClamp: {
        1: "line-clamp-1",
        2: "line-clamp-2",
        3: "line-clamp-3",
      },
    },
    defaultVariants: {
      lineClamp: 1,
    },
  },
);

// Media container (right side) - contains the media image element
// lego/color/border/tertiary/rest (#e2e8f0) = slate-200
// Width: 88px = 5.5rem = 880 in our scale
export const mediaContainerVariants = cva(
  "shrink-0 w-[5.5rem] self-stretch overflow-clip rounded-r-120 border-l-hairline border-slate-300 relative",
);
