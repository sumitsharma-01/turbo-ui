/* istanbul ignore file */
import { cva } from "class-variance-authority";

/**
 * Common widget container class
 * Provides consistent spacing, theme colors, and extra padding support
 * 
 * @example
 * ```tsx
 * <section className={widgetContainerClass({ 
 *   theme: "light", 
 *   addExtraPadding: true,
 *   padding: "default"
 * })}>
 * ```
 */
export const widgetContainerClass = cva("w-full", {
  variants: {
    theme: {
      light: "text-slate-900",
      dark: "text-white",
    },
    addExtraPadding: {
      true: "mt-120 mb-120 md:mt-240 md:mb-240",
      false: "",
    },
    padding: {
      default: "px-120 py-120 sm:px-400 lg:px-880 md:py-240",
      custom: "md:px-880 md:py-240", // Allows custom padding via className
      xOnly: "px-120 sm:px-400 lg:px-880",
      no: ""
    },
  },
  defaultVariants: {
    theme: "light",
    addExtraPadding: false,
    padding: "default",
  },
});

/**
 * Common LineTitle wrapper class
 * Provides consistent spacing below widget headers
 * 
 * @example
 * ```tsx
 * <div className={lineTitleWrapperClass({ spacing: "normal" })}>
 *   <LineTitle widgetHeader={widgetHeader} />
 * </div>
 * ```
 */
export const lineTitleWrapperClass = cva("", {
  variants: {
    spacing: {
      normal: "mb-100 md:mb-180",    // 10px - Default spacing (most widgets)
      relaxed: "mb-120 md:mb-200",   // 12px - For layouts needing more breathing room
    },
    withPadding: {
      true: "px-120",
      false: "",
    },
  },
  defaultVariants: {
    spacing: "normal",
    withPadding: false,
  },
});

/**
 * Common button wrapper class
 * Provides consistent spacing for CTA buttons at widget bottom
 * 
 * @example
 * ```tsx
 * <div className={buttonWrapperClass({ 
 *   spacing: "top",
 *   fullWidth: true,
 *   withPadding: true 
 * })}>
 *   <Button />
 * </div>
 * ```
 */
export const buttonWrapperClass = cva("", {
  variants: {
    spacing: {
      top: "pt-120",       // 12px top padding (preferred over margin)
      none: "",
    },
    fullWidth: {
      true: "w-full",
      false: "",
    },
    withPadding: {
      true: "px-120",
      false: "",
    },
  },
  defaultVariants: {
    spacing: "top",
    fullWidth: false,
    withPadding: false,
  },
});

