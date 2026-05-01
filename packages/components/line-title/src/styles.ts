import { Modes } from "@/utils/mode";
import { cva } from "class-variance-authority";

export const headerTitleClass = cva("font-semibold line-clamp-2", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-900",
      [Modes.Dark]: "text-white-500",
    },
    variant: {
      large: "text-fs-170 md:text-3xl",
      small: "text-fs-170 md:text-3xl",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
    variant: "large",
  },
});

export const headerSubTitleClass = cva("font-normal line-clamp-2", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-900",
      [Modes.Dark]: "text-white-500",
    },
    variant: {
      large: "text-fs-150 md:text-3xl",
      small: "text-fs-130 md:text-fs-200",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
    variant: "large",
  },
});

export const headerDescriptionClass = cva("font-normal line-clamp-2", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-500",
      [Modes.Dark]: "text-white-alpha-70",
    },
    variant: {
      large: "text-fs-130 md:text-base",
      small: "text-fs-110 md:text-sm",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
    variant: "large",
  },
});

export const iconClass = cva("shrink-0 aspect-square", {
  variants: {
    mode: {
      [Modes.Light]: "text-slate-900",
      [Modes.Dark]: "text-white-500",
    },
  },
  defaultVariants: {
    mode: Modes.Light,
  },
});
