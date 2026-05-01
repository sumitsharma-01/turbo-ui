import { cva } from "class-variance-authority";
import { widgetContainerClass } from "@/utils/widget-common-styles";

/**
 * Wrapper styles for the entire showroom listing component
 * Re-exports common widgetContainerClass as wrapperClass for backward compatibility
 */
const wrapperClass = widgetContainerClass;

/**
 * Header title styles
 * Uses design system font sizes and theme-based colors
 */
const headerTitleClass = cva("text-lg font-semibold", {
  variants: {
    theme: {
      light: "text-slate-900",
      dark: "text-white",
    },
  },
});

/**
 * Header subtitle styles
 * Uses design system font sizes and theme-based colors
 */
const headerSubTitleClass = cva("text-lg font-medium", {
  variants: {
    theme: {
      light: "text-slate-900",
      dark: "text-white",
    },
  },
});

/**
 * Header description styles
 * Uses smaller font size and theme-based muted colors
 */
const headerDescriptionClass = cva("text-sm", {
  variants: {
    theme: {
      light: "text-slate-700",
      dark: "text-slate-300",
    },
  },
});

/**
 * Listing container styles for vertical card layout
 * Uses design system spacing tokens for consistent gaps
 * Constrains width for better readability and centers content
 */
const listingContainerClass = cva(
  "w-full max-w-4xl mx-auto flex flex-col gap-160",
);

export {
  headerDescriptionClass,
  headerSubTitleClass,
  headerTitleClass,
  listingContainerClass,
  wrapperClass,
};
