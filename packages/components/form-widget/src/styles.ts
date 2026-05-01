/* istanbul ignore file */
import { cva } from "class-variance-authority";

// ============================================================================
// BARLOW CONDENSED FONT - Load with preload for instant visibility
// ============================================================================

// Preload the font to ensure it's available on first render
/* istanbul ignore next -- SSR guard cannot be tested in jsdom */
if (typeof document !== "undefined") {
  const fontUrl =
    "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700&display=swap";

  // Check if font link already exists
  const existingLink = document.querySelector(`link[href="${fontUrl}"]`);
  if (!existingLink) {
    // Add preload link for faster font loading
    const preloadLink = document.createElement("link");
    preloadLink.rel = "preload";
    preloadLink.as = "style";
    preloadLink.href = fontUrl;
    document.head.appendChild(preloadLink);

    // Add the actual stylesheet
    const styleLink = document.createElement("link");
    styleLink.href = fontUrl;
    styleLink.rel = "stylesheet";
    document.head.appendChild(styleLink);
  }
}

// Font class for Barlow Condensed - export for use in components
export const barlowCondensedFont = "font-[Barlow_Condensed,sans-serif]";

// ============================================================================
// CONTAINER & LAYOUT STYLES
// ============================================================================

export const containerVariants = cva(
  "flex flex-col bg-white overflow-hidden w-full",
  {
    variants: {
      theme: {
        light: "bg-white",
        dark: "bg-slate-900",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const titleVariants = cva(
  "font-semibold text-center text-slate-900 leading-240",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// ============================================================================
// CHIP & GRID STYLES
// ============================================================================

export const chipContainerVariants = cva("flex gap-80 w-full flex-wrap", {
  variants: {},
  defaultVariants: {},
});

export const stateGridVariants = cva("grid grid-cols-4 gap-80 w-full", {
  variants: {},
  defaultVariants: {},
});

export const brandGridVariants = cva(
  "grid grid-flow-col auto-cols-[calc((100%-2.5*var(--spacing-80))/3.5)] gap-80 w-full overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden",
  {
    variants: {},
    defaultVariants: {},
  },
);

export const brandSearchGridVariants = cva("grid grid-cols-3 gap-80 w-full", {
  variants: {},
  defaultVariants: {},
});

// ============================================================================
// DIVIDER STYLES
// ============================================================================

export const dividerVariants = cva("flex items-center gap-80 w-full", {
  variants: {},
  defaultVariants: {},
});

export const dividerTextVariants = cva("text-sm text-slate-900", {
  variants: {},
  defaultVariants: {},
});

// ============================================================================
// SECTION STYLES
// ============================================================================

export const sectionTitleVariants = cva(
  "flex items-center justify-between w-full mb-80",
  {
    variants: {},
    defaultVariants: {},
  },
);

export const sectionTitleTextVariants = cva(
  "text-fs-150 font-semibold text-slate-900",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const viewAllLinkVariants = cva(
  "text-fs-150 font-semibold text-brand-blue-300 cursor-pointer",
  {
    variants: {},
    defaultVariants: {},
  },
);

// ============================================================================
// TRUST BADGE STYLES
// ============================================================================

export const trustBadgeContainerVariants = cva(
  "flex flex-col items-center justify-center w-full p-160 bg-white rounded-120",
  {
    variants: {},
    defaultVariants: {},
  },
);

export const trustBadgeAmountVariants = cva(
  "text-fs-200 font-bold text-center mb-40",
);

export const trustBadgeDescriptionVariants = cva(
  "text-sm font-medium text-slate-900 text-center",
);
