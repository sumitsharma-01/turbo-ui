import { type VariantProps } from "class-variance-authority";
export declare const footerVariants: (props?: ({
    readonly theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const heroSectionVariants: (props?: ({
    readonly theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const heroContentVariants = "relative flex flex-col items-start justify-center gap-2 pl-3 pr-10 py-7";
export declare const heroTitleVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const heroSubtitleVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const footerContainerVariants = "flex flex-col w-full items-start gap-6 px-3 py-6 mx-auto";
export declare const linksContainerVariants = "w-full grid grid-cols-2 gap-x-4 gap-y-6";
export declare const linkSectionVariants = "flex flex-col items-start gap-4";
export declare const sectionTitleVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const linkListVariants: (props?: ({
    layout?: "list" | "grid" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const linkVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const dividerVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const textVariants: (props?: ({
    theme?: "light" | "dark" | null | undefined;
    variant?: "body" | "caption" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type FooterVariantProps = VariantProps<typeof footerVariants>;
export type LinkVariantProps = VariantProps<typeof linkVariants>;
//# sourceMappingURL=styles.d.ts.map