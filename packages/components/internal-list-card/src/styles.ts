import { cva } from "class-variance-authority";

// Card container styles
export const cardContainerClass = cva(
  "relative flex items-start rounded-160 shadow-md",
  {
    variants: {
      interactive: {
        true: "cursor-pointer hover:shadow-lg transition-shadow",
        false: "",
      },
    },
    defaultVariants: {
      interactive: false,
    },
  },
);

// Main card wrapper
export const cardWrapperClass = cva(
  "flex-1 flex items-start bg-white-500 border-hairline border-slate-200 rounded-160 overflow-clip h-full min-h-0 min-w-0",
);

// Left media slot
export const mediaSlotClass = cva(
  "shrink-0 h-full flex items-center justify-center",
  {
    variants: {
      hasContent: {
        true: "",
        false: "bg-drive-pink-50 border border-dashed border-drive-pink-400",
      },
    },
    defaultVariants: {
      hasContent: false,
    },
  },
);

// Right container
export const rightContainerClass = cva(
  "flex-1 flex flex-col h-full border-l-hairline border-slate-200 overflow-clip min-h-0 min-w-0",
);

// Title and content container
export const titleContainerClass = cva(
  "flex-1 flex gap-80 items-start p-160 min-h-0 min-w-0",
);

// Body container with title and pointers
export const bodyContainerClass = cva(
  "flex-1 flex flex-col gap-80 items-start min-h-0 min-w-0",
);

// Title styles
export const titleClass = cva(
  "font-semibold text-h5 leading-h5 text-slate-900 overflow-hidden text-ellipsis line-clamp-1",
);

// Pointers container
export const pointersContainerClass = cva(
  "flex flex-col gap-40 items-start w-full",
);

// Single pointer row
export const pointerRowClass = cva("flex gap-60 items-center w-full h-200");

// Pointer icon
export const pointerIconClass = cva("size-160 shrink-0 text-green-600");

// Pointer text
export const pointerTextClass = cva(
  "text-b3 leading-b3 text-slate-500 overflow-hidden text-ellipsis whitespace-nowrap",
);

// Chevron icon
export const chevronClass = cva("size-200 shrink-0 text-slate-900");

// Bottom bar container
export const bottomBarClass = cva(
  "flex items-center justify-between p-160 border-t-hairline border-dashed border-slate-200 bg-gradient-to-r from-brand-blue-25 to-white",
);

// Bottom bar info section
export const bottomBarInfoClass = cva(
  "flex items-center gap-40 text-brand-blue-400",
);

// Info icon
export const infoIconClass = cva("size-120");

// Info text
export const infoTextClass = cva(
  "text-b3 leading-b3 font-medium text-brand-blue-400 overflow-hidden text-ellipsis whitespace-nowrap",
);

// Link button in bottom bar
export const linkButtonClass = cva("flex gap-40 items-center cursor-pointer");

// Link button text
export const linkButtonTextClass = cva(
  "font-semibold text-fs-150 leading-180 text-brand-blue-400",
);

// Link button icon
export const linkButtonIconClass = cva("size-160 text-brand-blue-400");

// Action button in bottom bar
export const actionButtonClass = cva(
  "size-200 rounded-full flex items-center justify-center text-slate-900 cursor-pointer",
  {
    variants: {
      variant: {
        brand:
          "bg-brand-blue-400 [background-image:linear-gradient(0deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.2)_100%)]",
        default: "bg-slate-100",
      },
    },
    defaultVariants: {
      variant: "brand",
    },
  },
);

// Action button icon
export const actionButtonIconClass = cva("size-100");

// Corner badge container - positioned slightly outside the card
export const cornerTagContainerClass = cva(
  "absolute flex flex-col items-start top-120 -ml-2",
);

// Corner badge
export const cornerTagClass = cva(
  "flex -ml-2 items-center justify-center px-80 py-40 rounded-20 shadow-sm",
  {
    variants: {
      variant: {
        primary: "bg-brand-blue-50 text-slate-900",
        secondary: "bg-slate-100 text-slate-900",
        "drive-pink": "bg-drive-pink-50 text-slate-900",
      },
    },
    defaultVariants: {
      variant: "drive-pink",
    },
  },
);

// Corner badge text (color inherited from parent)
export const cornerTagTextClass = cva(
  "font-medium text-b2 leading-b2 text-center whitespace-nowrap",
);

// Corner badge tail (kept for backwards compatibility)
export const cornerTagTailClass = cva("", {
  variants: {
    variant: {
      primary: "",
      secondary: "",
      "drive-pink": "",
    },
  },
  defaultVariants: {
    variant: "drive-pink",
  },
});

// Widget container
export const widgetContainerClass = cva(
  "flex flex-col gap-180 items-center p-240 bg-white",
);

// Cards grid container
export const cardsGridClass = cva(
  "flex flex-wrap gap-240 items-start w-full max-w-315",
  {
    variants: {
      columns: {
        2: "[&>*]:w-154.5",
        3: "[&>*]:w-101",
      },
    },
    defaultVariants: {
      columns: 2,
    },
  },
);

// Pointer badge
export const pointerBadgeClass = cva(
  "flex gap-20 items-center justify-center h-200 px-60 py-0 rounded-full",
  {
    variants: {
      variant: {
        success: "bg-green-50 text-green-600",
        warning: "bg-yellow-50 text-yellow-600",
        error: "bg-red-50 text-red-600",
        information: "bg-blue-50 text-blue-600",
        neutral: "bg-slate-100 text-slate-600",
      },
    },
    defaultVariants: {
      variant: "success",
    },
  },
);

// Pointer badge text
export const pointerBadgeTextClass = cva(
  "font-medium text-fs-110 leading-170 text-center whitespace-nowrap",
);
