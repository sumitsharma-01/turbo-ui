export interface LoaderProps {
    /** Size of the loader */
    size?: "sm" | "md" | "lg" | "xl";
    /** Color of the loader */
    color?: "primary" | "white" | "dark";
    /** Custom className for additional styling */
    className?: string;
    /** Whether to show loader in overlay mode */
    overlay?: boolean;
    /** Overlay background color (only when overlay is true) */
    overlayBg?: string;
    /** Overlay positioning: 'fixed' for fullscreen, 'absolute' for relative to parent container */
    overlayPosition?: "fixed" | "absolute";
}
//# sourceMappingURL=types.d.ts.map