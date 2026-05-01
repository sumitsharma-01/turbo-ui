/**
 * InlineBanner Styles
 * Using cva (class-variance-authority) for variant-based styling
 */
import { cva } from "class-variance-authority";

/**
 * Main container styles
 * Base: flex container with rounded corners, shadow, and proper spacing
 */
export const inlineBannerContainerVariants = cva(
  // Base styles
  "relative flex items-center gap-60 overflow-hidden rounded-140 pl-140 pr-60 w-full",
  {
    variants: {
      state: {
        warning: "",
        success: "",
        error: "",
        info: "",
        brand: "",
      },
      theme: {
        light: "",
        dark: "",
      },
    },
    compoundVariants: [
      // Light theme backgrounds
      { state: "warning", theme: "light", className: "bg-amber-50" },
      { state: "success", theme: "light", className: "bg-mint-green-50" },
      { state: "error", theme: "light", className: "bg-red-50" },
      { state: "info", theme: "light", className: "bg-brand-blue-50" },
      {
        state: "brand",
        theme: "light",
        className: "bg-lego-color-surface-brand-subtle-rest",
      },
      // Dark theme backgrounds
      { state: "warning", theme: "dark", className: "bg-amber-500" },
      { state: "success", theme: "dark", className: "bg-green-600" },
      { state: "error", theme: "dark", className: "bg-red-700" },
      { state: "info", theme: "dark", className: "bg-brand-blue-300" },
      {
        state: "brand",
        theme: "dark",
        className: "bg-lego-color-surface-brand-primary-rest",
      },
    ],
    defaultVariants: {
      state: "warning",
      theme: "light",
    },
  },
);

/**
 * Icon container styles
 * 24x24 icon size with proper alignment
 */
export const inlineBannerIconVariants = cva(
  "flex-shrink-0 flex items-center justify-center w-240 h-240",
  {
    variants: {
      state: {
        warning: "",
        success: "",
        error: "",
        info: "",
        brand: "",
      },
      theme: {
        light: "",
        dark: "",
      },
    },
    compoundVariants: [
      // Light theme icon colors - all use slate-900 (#0f172b)
      { state: "warning", theme: "light", className: "text-slate-900" },
      { state: "success", theme: "light", className: "text-slate-900" },
      { state: "error", theme: "light", className: "text-slate-900" },
      { state: "info", theme: "light", className: "text-slate-900" },
      {
        state: "brand",
        theme: "light",
        className: "text-lego-color-icon-brand-primary-rest",
      },
      // Dark theme icon colors (white)
      { state: "warning", theme: "dark", className: "text-white-500" },
      { state: "success", theme: "dark", className: "text-white-500" },
      { state: "error", theme: "dark", className: "text-white-500" },
      { state: "info", theme: "dark", className: "text-white-500" },
      { state: "brand", theme: "dark", className: "text-white-500" },
    ],
    defaultVariants: {
      state: "warning",
      theme: "light",
    },
  },
);

/**
 * Content container styles
 * Contains title and description with proper spacing
 */
export const inlineBannerContentVariants = cva(
  "flex flex-1 flex-col gap-20 items-start justify-center px-80 py-140 min-w-0",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white-500",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

/**
 * Title text styles
 * 17px medium font
 */
export const inlineBannerTitleStyles =
  "text-fs-170 font-medium leading-[1.18] w-full";

/**
 * Description text styles
 * 15px regular font
 */
export const inlineBannerDescriptionStyles =
  "text-fs-150 font-normal leading-[1.33] w-full";

/**
 * Pill button (text action) styles
 * Semi-transparent background with rounded full
 */
export const inlineBannerPillButtonVariants = cva(
  "flex items-center justify-center h-360 px-120 py-80 rounded-full shrink-0 cursor-pointer transition-opacity hover:opacity-90",
  {
    variants: {
      state: {
        warning: "",
        success: "",
        error: "",
        info: "",
        brand: "",
      },
      theme: {
        light: "",
        dark: "",
      },
    },
    compoundVariants: [
      {
        state: "warning",
        theme: "light",
        className: "bg-white-alpha-20 text-slate-900",
      },
      {
        state: "success",
        theme: "light",
        className: "bg-white-alpha-20 text-slate-900",
      },
      {
        state: "error",
        theme: "light",
        className: "bg-white-alpha-20 text-slate-900",
      },
      {
        state: "info",
        theme: "light",
        className: "bg-white-alpha-20 text-slate-900",
      },
      { state: "brand", theme: "light", className: "bg-white text-slate-900" },
      {
        state: "warning",
        theme: "dark",
        className: "bg-white-alpha-20 text-white-500",
      },
      {
        state: "success",
        theme: "dark",
        className: "bg-white-alpha-20 text-white-500",
      },
      {
        state: "error",
        theme: "dark",
        className: "bg-white-alpha-20 text-white-500",
      },
      {
        state: "info",
        theme: "dark",
        className: "bg-white-alpha-20 text-white-500",
      },
      { state: "brand", theme: "dark", className: "bg-white text-slate-900" },
    ],
    defaultVariants: {
      state: "warning",
      theme: "light",
    },
  },
);

/**
 * Pill button text styles
 */
export const inlineBannerPillButtonTextStyles =
  "text-fs-150 font-semibold leading-[1.2]";

/**
 * Icon button (close) container styles
 */
export const inlineBannerIconButtonVariants = cva(
  "flex items-center justify-center w-400 h-400 rounded-110 shrink-0 cursor-pointer transition-opacity hover:opacity-80",
  {
    variants: {
      theme: {
        light: "",
        dark: "",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

/**
 * Close icon styles within icon button
 */
export const inlineBannerCloseIconVariants = cva(
  "flex items-center justify-center text-xl",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white-500",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

/**
 * Inner shadow overlay styles
 * Provides subtle inner border effect
 */
export const inlineBannerOverlayStyles =
  "absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_1px_rgba(0,0,0,0.08)]";

/**
 * Banner shadow styles
 * Applied to the main container for depth
 */
export const inlineBannerShadowStyles =
  "shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]";
