/* istanbul ignore file */
import { cva } from "class-variance-authority";

// Header container variants
export const headerVariants = cva("header-layout-container grid items-center", {
  variants: {
    gap: {
      4: "gap-1", // 4px
      8: "gap-2", // 8px
      12: "gap-3", // 12px
      16: "gap-4", // 16px
      20: "gap-5", // 20px
      24: "gap-6", // 24px
    },
  },
  defaultVariants: {
    gap: 8,
  },
});

// Left section variants
export const leftSectionVariants = cva("flex items-center shrink-0", {
  variants: {},
  defaultVariants: {},
});

// Center section variants
export const centerSectionVariants = cva(
  "flex items-center justify-center min-w-0 overflow-hidden text-ellipsis whitespace-nowrap",
  {
    variants: {},
    defaultVariants: {},
  },
);

// Right section variants
export const rightSectionVariants = cva("flex items-center shrink-0", {
  variants: {
    gap: {
      4: "gap-1", // 4px
      8: "gap-2", // 8px
      12: "gap-3", // 12px
      16: "gap-4", // 16px
      20: "gap-5", // 20px
      24: "gap-6", // 24px
    },
  },
  defaultVariants: {
    gap: 8,
  },
});

// Action item variants
export const actionItemVariants = cva("shrink-0 flex items-center", {
  variants: {},
  defaultVariants: {},
});
