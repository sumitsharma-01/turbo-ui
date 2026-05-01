import { cva } from "class-variance-authority";

// ============================================================================
// Container Styles
// ============================================================================

export const containerVariants = cva(
  "relative w-full overflow-hidden cursor-pointer",
);

// ============================================================================
// Thumbnail & Video Styles
// ============================================================================

export const thumbnailVariants = cva("w-full h-full object-cover", {
  variants: {
    hidden: {
      true: "hidden",
      false: "",
    },
  },
  defaultVariants: {
    hidden: false,
  },
});

export const videoPlayerVariants = cva("!object-cover", {
  variants: {
    hidden: {
      true: "hidden",
      false: "",
    },
  },
  defaultVariants: {
    hidden: false,
  },
});

// ============================================================================
// Overlay Styles
// ============================================================================

export const overlayVariants = cva(
  "absolute inset-0 bg-slate-900 pointer-events-none transition-opacity duration-200",
  {
    variants: {
      visible: {
        true: "opacity-40",
        false: "opacity-0",
      },
    },
    defaultVariants: {
      visible: true,
    },
  },
);

// ============================================================================
// Play/Pause Button Styles
// ============================================================================

export const playPauseButtonVariants = cva(
  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center size-400 rounded-full bg-white-alpha-90 shadow-lg transition-all duration-200",
  {
    variants: {
      visible: {
        true: "opacity-100 scale-100",
        false: "opacity-0 scale-75 pointer-events-none",
      },
    },
    defaultVariants: {
      visible: true,
    },
  },
);

export const iconVariants = cva("text-slate-900", {
  variants: {
    size: {
      sm: "text-lg",
      md: "text-xl",
      lg: "text-2xl",
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

// ============================================================================
// Controls Bar Styles
// ============================================================================

export const controlsBarVariants = cva(
  "absolute bottom-0 left-0 right-0 w-full pointer-events-none",
);

export const controlsGradientVariants = cva(
  "h-[80px] bg-gradient-to-b from-transparent to-black flex items-end p-160",
);

export const controlsContainerVariants = cva(
  "flex items-center justify-between gap-120 w-full pointer-events-auto",
);

// ============================================================================
// Time Display Styles
// ============================================================================

export const timeDisplayVariants = cva(
  "bg-white-alpha-10 backdrop-blur-sm rounded-80 px-60 py-40 h-280 flex items-center justify-center",
);

export const timeTextVariants = cva(
  "text-white-500 text-fs-130 font-medium tabular-nums",
);

// ============================================================================
// Mute Button Styles
// ============================================================================

export const muteButtonVariants = cva(
  "bg-white-alpha-20 hover:bg-white-alpha-30 backdrop-blur-sm rounded-110 size-400 flex items-center justify-center transition-all duration-200 shrink-0",
);

// ============================================================================
// Loader Styles
// ============================================================================

export const loaderContainerVariants = cva(
  "absolute inset-0 flex items-center justify-center bg-slate-900/50 transition-opacity duration-300",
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

export const loaderSpinnerVariants = cva(
  "size-480 border-4 border-white-alpha-30 border-t-white-500 rounded-full animate-spin",
);
