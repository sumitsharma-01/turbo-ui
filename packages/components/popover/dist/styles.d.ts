import { type VariantProps } from "class-variance-authority";
/** Popover wrapper styles - positioned like activity panel */
export declare const popoverWrapperVariants: (props?: ({
    position?: "left" | "right" | "center" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover container styles */
export declare const popoverContainerVariants: (props?: ({
    visible?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover header styles */
export declare const popoverHeaderVariants: (props?: ({
    hasSubtitle?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover header text container styles */
export declare const headerTextContainerVariants: (props?: ({} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover header title styles */
export declare const headerTitleVariants: (props?: ({} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover header subtitle styles */
export declare const headerSubtitleVariants: (props?: ({} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover content area styles - max-h-108 (~434px), min-height is props-driven */
export declare const popoverContentVariants: (props?: ({} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover footer styles */
export declare const popoverFooterVariants: (props?: ({
    buttonStack?: "horizontal" | "vertical" | null | undefined;
    singleButton?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Popover anchor/arrow styles */
export declare const popoverAnchorVariants: (props?: ({
    position?: "left" | "right" | "center" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type PopoverWrapperVariantsProps = VariantProps<typeof popoverWrapperVariants>;
export type PopoverContainerVariantsProps = VariantProps<typeof popoverContainerVariants>;
export type PopoverHeaderVariantsProps = VariantProps<typeof popoverHeaderVariants>;
export type PopoverFooterVariantsProps = VariantProps<typeof popoverFooterVariants>;
export type PopoverAnchorVariantsProps = VariantProps<typeof popoverAnchorVariants>;
//# sourceMappingURL=styles.d.ts.map