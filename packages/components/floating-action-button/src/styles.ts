/* istanbul ignore file */
import { cva } from "class-variance-authority";

// Legacy position variants (deprecated, kept for backward compatibility)
export const fabContainerVariants = cva(
  "fixed flex flex-col items-end gap-80 z-50 shadow-fab",
  {
    variants: {
      position: {
        "bottom-right": "bottom-320 right-160",
        "bottom-left": "bottom-320 left-160",
        "top-right": "top-320 right-160",
        "top-left": "top-320 left-160",
      },
    },
    defaultVariants: {
      position: "bottom-right",
    },
  },
);

// Dimmer overlay - uses opacity-40 token
export const dimmerVariants = cva(
  "fixed inset-0 bg-slate-950 transition-opacity duration-150 z-1000",
  {
    variants: {
      visible: {
        true: "opacity-40 pointer-events-auto",
        false: "opacity-0 pointer-events-none",
      },
    },
    defaultVariants: {
      visible: false,
    },
  },
);

// Menu container - uses rounded-120, shadow-lg, duration-150 tokens
export const menuContainerVariants = cva(
  "bg-slate-900 rounded-120 overflow-hidden shadow-lg transition-all duration-150 min-w-[10rem]",
  {
    variants: {
      visible: {
        true: "opacity-100 scale-100 pointer-events-auto",
        false: "opacity-0 scale-95 pointer-events-none",
      },
    },
    defaultVariants: {
      visible: false,
    },
  },
);

// Menu item - uses gap-80, h-480, px-120, duration-150 tokens
export const menuItemVariants = cva(
  "flex items-center gap-80 h-480 px-120 transition-colors duration-150 cursor-pointer active:bg-white-alpha-30 whitespace-nowrap",
  {
    variants: {
      disabled: {
        true: "opacity-50 cursor-not-allowed active:bg-transparent",
        false: "hover:bg-white-alpha-20",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);

// Menu item icon container - uses size-280 token
export const menuItemIconContainerVariants = cva(
  "bg-white-alpha-20 rounded-full flex items-center justify-center size-280 shrink-0",
);

// Menu item label - uses text-fs-130 token
export const menuItemLabelVariants = cva(
  "text-fs-130 font-medium text-white-500 flex-1",
);

// Menu item chevron - uses size-160 token
export const menuItemChevronVariants = cva("text-white-500 shrink-0");

// Note: FAB button styles are now inline with colorConfig support
// Keeping these exports for backward compatibility but they're not used
