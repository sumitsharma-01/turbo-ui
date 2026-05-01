/* istanbul ignore file */
import { cva } from "class-variance-authority";

/**
 * Container for the pagination component
 */
export const paginationContainerClass = cva("w-full flex flex-col", {
  variants: {},
  defaultVariants: {},
});

/**
 * Wrapper for individual items with fixed height to prevent CLS
 */
export const itemWrapperClass = cva("w-full", {
  variants: {},
  defaultVariants: {},
});
