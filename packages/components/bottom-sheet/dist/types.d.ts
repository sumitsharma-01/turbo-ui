export interface MediaProps {
    url: string;
    alt?: string;
}
export interface ButtonProps {
    text: string;
    type?: "PRIMARY" | "SECONDARY";
    redirection?: Record<string, unknown>;
    onClick?: () => void;
    disabled?: boolean;
}
export interface CtaFooterProps {
    align?: "horizontal" | "vertical";
    buttons?: ButtonProps[];
}
export interface BottomSheetProps {
    id?: string;
    isOpen?: boolean;
    onClose?: () => void;
    media?: MediaProps;
    title?: string;
    subTitle?: string;
    description?: string;
    ctaFooter?: CtaFooterProps;
    errorText?: string;
}
//# sourceMappingURL=types.d.ts.map