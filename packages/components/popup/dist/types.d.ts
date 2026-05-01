import type { ReactNode } from "react";
export interface CtaButtonConfig {
    text: string;
    variant?: "primary" | "secondary";
    onClick?: () => void;
    disabled?: boolean;
}
export interface CtaFooterConfig {
    align?: "horizontal" | "vertical";
    buttons?: CtaButtonConfig[];
}
export interface PopupProps {
    id?: string;
    isOpen?: boolean;
    onClose?: () => void;
    orientation?: "vertical" | "horizontal" | "image-outside";
    size?: "sm" | "md" | "lg" | "xl";
    header?: boolean;
    showScrollBar?: boolean;
    title?: string;
    subTitle?: string;
    image?: ReactNode;
    content?: ReactNode;
    ctaFooter?: CtaFooterConfig;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map