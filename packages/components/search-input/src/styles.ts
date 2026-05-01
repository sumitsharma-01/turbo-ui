import { cva } from "class-variance-authority";

export const iconVariants = cva("flex items-center justify-center shrink-0", {
  variants: {
    size: {
      small: "size-200", // 20x20px for Mobile
      large: "size-240", // 24x24px for Desktop
    },
    theme: {
      light: "text-slate-500", // #62748e - Solid White theme
      dark: "text-white", // #ffffff - Inverse theme
    },
  },
  defaultVariants: {
    size: "small",
    theme: "light",
  },
});
