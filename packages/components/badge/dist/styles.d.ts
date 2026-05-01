import type { BadgeAppearance, BadgeVariant } from "./types";
export declare const badgeClass: (props?: ({
    size?: "2xs" | "xs" | "md" | null | undefined;
    iconGap?: "2xs" | "xs" | "md" | null | undefined;
    borderRadius?: "none" | "curve" | "full" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const getToneAppearanceClasses: (tone: BadgeVariant, appearance: BadgeAppearance) => string;
export declare const iconClass: (props?: ({
    size?: "2xs" | "xs" | "md" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const iconUrlClass: (props?: ({
    size?: "2xs" | "xs" | "md" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const textClass: (props?: ({
    size?: "2xs" | "xs" | "md" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
//# sourceMappingURL=styles.d.ts.map