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
export declare const containerVariants: (props?: ({
    expanded?: boolean | null | undefined;
    selected?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Row item variants (header and nested items)
 */
export declare const rowItemVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Content wrapper variants
 */
export declare const contentWrapperVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Icon container variants
 */
export declare const iconContainerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Label variants
 */
export declare const labelVariants: (props?: ({
    shortLabel?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * SubText variants (displayed to the right of label)
 */
export declare const subTextVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Description variants
 */
export declare const descriptionVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Caption variants
 */
export declare const captionVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Nested description variants (styled like caption, positioned below label)
 */
export declare const nestedDescriptionVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Label wrapper variants (for stacking label and nested description)
 */
export declare const labelWrapperVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Toggle button variants (expand/collapse)
 */
export declare const toggleButtonVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Chevron icon variants
 */
export declare const chevronIconVariants: (props?: ({
    expanded?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Divider variants
 */
export declare const dividerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Nested items container variants
 */
export declare const nestedContainerVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
/**
 * Animated expand wrapper - uses CSS grid for smooth height animation
 */
export declare const expandWrapperVariants: (props?: ({
    expanded?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/**
 * Inner content wrapper for animation (needs overflow-hidden)
 */
export declare const expandContentVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
//# sourceMappingURL=styles.d.ts.map