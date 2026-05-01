/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "w-full min-w-[300px] border border-lego-color-border-tertiary-rest rounded-2xl bg-lego-color-surface-light-rest overflow-hidden",
);

export const headerButtonVariants = cva(
  "w-full flex items-center justify-between gap-120 px-120 py-80 bg-lego-color-surface-tertiary-rest clickBlur",
  {
    variants: {
      expandable: {
        true: "cursor-pointer",
        false: "cursor-default",
      },
    },
    defaultVariants: {
      expandable: false,
    },
  },
);

export const headerTitleVariants = cva(
  "text-fs-150 font-semibold text-lego-color-text-primary-active font-geist",
);

export const chevronIconVariants = cva(
  "icon transition-transform duration-200 ease-in-out text-brand-blue-300",
  {
    variants: {
      expanded: {
        true: "rotate-180",
        false: "",
      },
    },
    defaultVariants: {
      expanded: true,
    },
  },
);

export const contentVariants = cva("overflow-hidden", {
  variants: {
    open: {
      true: "h-fit opacity-100",
      false: "max-h-0 opacity-0",
    },
  },
  defaultVariants: {
    open: true,
  },
});

export const itemRowVariants = cva(
  "px-120 py-80 border-t border-lego-color-border-tertiary-rest",
);

export const itemTitleVariants = cva(
  "text-fs-110 font-medium text-lego-color-text-secondary-rest font-geist",
);

export const itemSubtitleVariants = cva(
  "text-fs-130 font-medium text-lego-color-text-primary-active font-geist",
);
