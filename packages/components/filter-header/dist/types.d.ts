import type { TextConfig } from "@/utils/content-types";
export interface FilterHeaderProps {
    /** Title configuration */
    title: TextConfig;
    /** Optional subtitle configuration */
    subTitle?: TextConfig;
    /** Optional CTA link button configuration */
    cta?: {
        text: string;
        onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
        url?: string;
        target?: string;
        leadingIcon?: string;
        trailingIcon?: string;
        size?: "xs" | "sm" | "md" | "lg";
        tone?: "brand" | "neutral" | "inverse" | "error" | "grey";
        disabled?: boolean;
        underline?: boolean;
    };
    /** Additional CSS classes */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map