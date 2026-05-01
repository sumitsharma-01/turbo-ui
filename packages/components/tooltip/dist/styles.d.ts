import { type VariantProps } from "class-variance-authority";
export declare const tooltipVariants: (props?: ({
    variant?: "light" | "dark" | null | undefined;
    visible?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const arrowVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
    direction?: "top" | "bottom" | "left" | "right" | null | undefined;
    alignment?: "top" | "bottom" | "left" | "right" | "center" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type TooltipVariantsProps = VariantProps<typeof tooltipVariants>;
export type ArrowVariantsProps = VariantProps<typeof arrowVariants>;
//# sourceMappingURL=styles.d.ts.map