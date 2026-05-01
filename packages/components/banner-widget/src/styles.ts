import { Modes } from "@/utils/mode";
import { cva } from "class-variance-authority";

export const bannerWidgetContainerStyles = cva("w-full", {
  variants: {
    theme: {
      [Modes.Light]: "bg-white",
      [Modes.Dark]: "bg-slate-900 py-120",
    },
  },
  defaultVariants: {
    theme: Modes.Light,
  },
});

export const bannerWidgetContentStyles = cva(
  "flex flex-col items-center gap-120 overflow-clip p-120",
  {
    variants: {
      theme: {
        [Modes.Light]: "",
        [Modes.Dark]: "",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
    },
  },
);

export const headerTitleStyles = cva("font-semibold text-fs-170 line-clamp-2", {
  variants: {
    theme: {
      [Modes.Light]: "text-slate-900",
      [Modes.Dark]: "text-white",
    },
  },
  defaultVariants: {
    theme: Modes.Light,
  },
});

export const headerSubTitleStyles = cva(
  "font-semibold text-fs-170 line-clamp-2",
  {
    variants: {
      theme: {
        [Modes.Light]: "text-slate-900",
        [Modes.Dark]: "text-white",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
    },
  },
);

export const headerDescriptionStyles = cva(
  "font-normal text-fs-150 line-clamp-1",
  {
    variants: {
      theme: {
        [Modes.Light]: "text-slate-500",
        [Modes.Dark]: "text-white-alpha-70",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
    },
  },
);
