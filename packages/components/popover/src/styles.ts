import { cva, type VariantProps } from "class-variance-authority";

/** Popover wrapper styles - positioned like activity panel */
export const popoverWrapperVariants = cva(
  "absolute top-full mt-2 z-50 animate-in slide-in-from-top-2 fade-in duration-200",
  {
    variants: {
      position: {
        left: "left-0",
        center: "left-1/2 -translate-x-1/2",
        right: "right-0",
      },
    },
    defaultVariants: {
      position: "right",
    },
  },
);

/** Popover container styles */
export const popoverContainerVariants = cva(
  "flex flex-col items-start overflow-hidden rounded-3xl shadow-lg bg-white-500",
  {
    variants: {
      visible: {
        true: "opacity-100",
        false: "opacity-0 pointer-events-none",
      },
    },
    defaultVariants: {
      visible: true,
    },
  },
);

/** Popover header styles */
export const popoverHeaderVariants = cva(
  "flex items-center justify-between w-full px-6 py-3 border-b border-slate-200 bg-brand-50",
  {
    variants: {
      hasSubtitle: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      hasSubtitle: false,
    },
  },
);

/** Popover header text container styles */
export const headerTextContainerVariants = cva("flex flex-col flex-1 min-w-0", {
  variants: {},
  defaultVariants: {},
});

/** Popover header title styles */
export const headerTitleVariants = cva(
  "text-fs-200 font-semibold text-slate-900 leading-6 truncate",
  {
    variants: {},
    defaultVariants: {},
  },
);

/** Popover header subtitle styles */
export const headerSubtitleVariants = cva(
  "text-xs font-medium text-slate-500 leading-[18px] truncate",
  {
    variants: {},
    defaultVariants: {},
  },
);

/** Popover content area styles - max-h-108 (~434px), min-height is props-driven */
export const popoverContentVariants = cva(
  "w-full overflow-y-auto bg-brand-100 max-h-108 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
  {
    variants: {},
    defaultVariants: {},
  },
);

/** Popover footer styles */
export const popoverFooterVariants = cva(
  "flex w-full px-6 py-3 gap-2 bg-brand-50 border-t border-slate-200",
  {
    variants: {
      buttonStack: {
        horizontal: "flex-row items-center",
        vertical: "flex-col",
      },
      singleButton: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      buttonStack: "horizontal",
      singleButton: false,
    },
  },
);

/** Popover anchor/arrow styles */
export const popoverAnchorVariants = cva(
  "absolute -top-2 w-4 h-4 bg-white-500 rotate-45 shadow-[-2px_-2px_4px_rgba(0,0,0,0.06)] z-10 rounded-tl-sm",
  {
    variants: {
      position: {
        left: "left-6",
        center: "left-1/2 -translate-x-1/2",
        right: "right-6",
      },
    },
    defaultVariants: {
      position: "center",
    },
  },
);

export type PopoverWrapperVariantsProps = VariantProps<
  typeof popoverWrapperVariants
>;
export type PopoverContainerVariantsProps = VariantProps<
  typeof popoverContainerVariants
>;
export type PopoverHeaderVariantsProps = VariantProps<
  typeof popoverHeaderVariants
>;
export type PopoverFooterVariantsProps = VariantProps<
  typeof popoverFooterVariants
>;
export type PopoverAnchorVariantsProps = VariantProps<
  typeof popoverAnchorVariants
>;
