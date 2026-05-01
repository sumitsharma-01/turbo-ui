/**
 * Re-exports common widgetContainerClass as wrapperClass for backward compatibility
 * Note: Original had gap-120 in base classes, now handled separately in component
 */
declare const wrapperClass: (props?: ({
    theme?: "light" | "dark" | null | undefined;
    addExtraPadding?: boolean | null | undefined;
    padding?: "default" | "no" | "custom" | "xOnly" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export { wrapperClass };
//# sourceMappingURL=styles.d.ts.map