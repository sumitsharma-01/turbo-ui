import { cva } from "class-variance-authority";

/**
 * AccordionMenu Styles using CVA (Class Variance Authority)
 * Uses design tokens from @cspl/theme
 *
 * Colors from color-tokens:
 * - brand-blue-25: #f6f5ff (expanded/selected background)
 * - brand-blue-300: #4736fe (selected border, checkbox fill)
 * - slate-200: #e2e8f0 (checkbox border)
 * - slate-300: #cad5e2 (default border)
 * - slate-500: #62748e (secondary text)
 * - slate-900: #0f172b (primary text)
 * - white-500: #ffffff (white background)
 *
 * Spacing from design-tokens:
 * - 80: 8px (padding, gap)
 * - 40: 4px (small gap)
 * - 60: 6px (checkbox radius, icon button padding)
 *
 * Border radius from design-tokens:
 * - 120: 12px (container)
 * - 60: 6px (checkbox)
 * - full: 9999px (icon button)
 */

/**
 * Main container variants
 */
export const containerVariants = cva(
  "flex flex-col overflow-hidden rounded-120 w-full transition-colors border border-hairline ring-1 ring-inset",
  {
    variants: {
      expanded: {
        true: "",
        false: "",
      },
      selected: {
        true: "bg-brand-blue-25 border-transparent ring-brand-blue-300",
        false: "ring-transparent",
      },
    },
    compoundVariants: [
      {
        expanded: false,
        selected: false,
        className: "bg-white-500 border-slate-300",
      },
      {
        expanded: true,
        selected: false,
        className: "bg-brand-blue-25 border-slate-300",
      },
    ],
    defaultVariants: {
      expanded: false,
      selected: false,
    },
  },
);

/**
 * Row item variants (header and nested items)
 */
export const rowItemVariants = cva("flex gap-80 items-center p-80 w-full");

/**
 * Content wrapper variants
 */
export const contentWrapperVariants = cva("flex flex-1 gap-40 items-center");

/**
 * Icon container variants
 */
export const iconContainerVariants = cva(
  "overflow-hidden shrink-0 size-240 flex items-center justify-center text-fs-240 leading-none",
);

/**
 * Label variants
 */
export const labelVariants = cva(
  "font-medium text-fs-150 text-slate-900 line-clamp-2 text-ellipsis",
  {
    variants: {
      shortLabel: {
        true: "shrink-0",
        false: "",
      },
    },
    defaultVariants: {
      shortLabel: false,
    },
  },
);

/**
 * SubText variants (displayed to the right of label)
 */
export const subTextVariants = cva(
  "font-normal text-fs-150 text-slate-500 line-clamp-1",
);

/**
 * Description variants
 */
export const descriptionVariants = cva(
  "font-normal overflow-hidden text-fs-130 text-slate-500 line-clamp-1",
);

/**
 * Caption variants
 */
export const captionVariants = cva(
  "font-normal shrink-0 text-fs-110 text-slate-500 line-clamp-1",
);

/**
 * Nested description variants (styled like caption, positioned below label)
 */
export const nestedDescriptionVariants = cva(
  "font-normal text-fs-130 text-slate-500 line-clamp-1",
);

/**
 * Label wrapper variants (for stacking label and nested description)
 */
export const labelWrapperVariants = cva("flex flex-col gap-20");

/**
 * Toggle button variants (expand/collapse)
 */
export const toggleButtonVariants = cva(
  "flex items-center justify-center p-60 rounded-full shrink-0 size-280 cursor-pointer transition-transform bg-brand-blue-100",
);

/**
 * Chevron icon variants
 */
export const chevronIconVariants = cva("transition-transform duration-200", {
  variants: {
    expanded: {
      true: "rotate-180",
      false: "rotate-0",
    },
  },
  defaultVariants: {
    expanded: false,
  },
});

/**
 * Divider variants
 */
export const dividerVariants = cva(
  "w-full border-t border-dashed border-slate-300",
);

/**
 * Nested items container variants
 */
export const nestedContainerVariants = cva("flex flex-col w-full py-80");

/**
 * Animated expand wrapper - uses CSS grid for smooth height animation
 */
export const expandWrapperVariants = cva(
  "grid transition-[grid-template-rows] duration-200 ease-out",
  {
    variants: {
      expanded: {
        true: "grid-rows-[1fr]",
        false: "grid-rows-[0fr]",
      },
    },
    defaultVariants: {
      expanded: false,
    },
  },
);

/**
 * Inner content wrapper for animation (needs overflow-hidden)
 */
export const expandContentVariants = cva("overflow-hidden");
