/* istanbul ignore file */
import { Modes } from "@/utils/mode";
import { cva } from "class-variance-authority";
import { widgetContainerClass } from "@/utils/widget-common-styles";

// Re-export widgetContainerClass as rootClass for backward compatibility
export { widgetContainerClass as rootClass };

export const headerTitleClass = cva("text-lg font-semibold line-clamp-2", {
  variants: {
    textMode: {
      light: "text-slate-900",
      dark: "text-white",
    },
  },
});

export const headerDescriptionClass = cva("mt-40 text-sm", {
  variants: {
    textMode: {
      light: "text-slate-700",
      dark: "text-white/90",
    },
  },
});

export const rowClass = cva(
  "flex items-center pl-0 py-0 shadow-xs ring-1 ring-black/10",
  {
    variants: {
      itemMode: {
        light: "bg-white text-slate-900",
        dark: "bg-white-alpha-10 text-white",
      },
      size: {
        large: "gap-120 pr-160 h-840 md:h-30 rounded-lego-list-lg",
        small: "gap-120 pr-160 h-660 md:h-30 rounded-lego-list-sm",
      },
      showBorder: {
        true: "border-1 border-slate-200",
        false: "",
      },
    },
    defaultVariants: { itemMode: Modes.Light, size: "large" },
  },
);

export const rowTitleClass = cva("font-semibold break-words hyphens-auto", {
  variants: {
    textMode: {
      light: "text-slate-900",
      dark: "text-white",
    },
    size: {
      large: "line-clamp-1 text-fs-150 md:text-fs-200 md:line-clamp-2",
      small: "line-clamp-1 text-fs-150 md:text-fs-200 md:line-clamp-2",
    },
  },
});

export const rowSubtitleClass = cva(
  "text-fs-130 font-normal break-words hyphens-auto",
  {
    variants: {
      textMode: {
        light: "text-slate-500",
        dark: "text-white/80",
      },
      size: {
        large: "line-clamp-2 text-fs-130 md:text-sm",
        small: "line-clamp-1 text-fs-130 md:text-sm",
      },
    },
  },
);

export const contentColClass = cva("min-w-0 flex-1 flex flex-col items-start", {
  variants: {
    size: {
      large: "gap-40",
      small: "gap-20",
    },
  },
  defaultVariants: { size: "large" },
});

// 👇 New: aspect ratio handling for image
export const imageSizeClass = cva("h-full w-full", {
  variants: {
    aspectRatio: {
      "1/1": "aspect-square",
      "4/3": "aspect-[4/3]",
    },
  },
  defaultVariants: { aspectRatio: "1/1" },
});

export const iconButtonClass = cva(
  "grid place-items-center rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      tone: {
        light: "focus:ring-blue-500/40 focus:ring-offset-white",
        dark: "focus:ring-white/40 focus:ring-offset-slate-800",
      },
      size: {
        large: "p-60",
        small: "p-40",
      },
    },
    defaultVariants: { size: "large", tone: "light" },
  },
);
